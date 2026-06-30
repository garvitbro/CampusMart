const { Image, Listing } = require('../models');
const { successResponse, errorResponse } = require('../utils/response');
const cloudinary = require('../config/cloudinary');
const streamifier = require('streamifier');

/**
 * Upload buffer to Cloudinary via stream.
 */
const uploadToCloudinary = (buffer) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: 'campusmart',
        transformation: [{ width: 800, crop: 'limit', quality: 'auto' }],
      },
      (error, result) => {
        if (error) reject(error);
        else resolve(result);
      }
    );
    streamifier.createReadStream(buffer).pipe(stream);
  });
};

/**
 * POST /api/listings/:id/images — Upload up to 4 images
 */
const uploadImages = async (req, res, next) => {
  try {
    const listing = await Listing.findByPk(req.params.id);
    if (!listing) {
      return errorResponse(res, 'Listing not found.', 404);
    }

    if (listing.seller_id !== req.user.id) {
      return errorResponse(res, 'Not authorized.', 403);
    }

    // Check existing image count
    const existingCount = await Image.count({ where: { listing_id: listing.id } });
    if (existingCount >= 4) {
      return errorResponse(res, 'Maximum 4 images per listing.', 400);
    }

    if (!req.files || req.files.length === 0) {
      return errorResponse(res, 'No images provided.', 400);
    }

    const allowedCount = 4 - existingCount;
    const filesToUpload = req.files.slice(0, allowedCount);

    const uploadedImages = [];
    for (const file of filesToUpload) {
      try {
        const result = await uploadToCloudinary(file.buffer);
        const image = await Image.create({
          listing_id: listing.id,
          image_url: result.secure_url,
          public_id: result.public_id,
        });
        uploadedImages.push(image);
      } catch (err) {
        console.error('[Cloudinary] Upload failed:', err.message);
      }
    }

    return successResponse(
      res,
      { images: uploadedImages },
      `${uploadedImages.length} image(s) uploaded.`,
      201
    );
  } catch (err) {
    next(err);
  }
};

/**
 * DELETE /api/listings/:id/images/:imageId — Delete a specific image
 */
const deleteImage = async (req, res, next) => {
  try {
    const listing = await Listing.findByPk(req.params.id);
    if (!listing) {
      return errorResponse(res, 'Listing not found.', 404);
    }

    if (listing.seller_id !== req.user.id) {
      return errorResponse(res, 'Not authorized.', 403);
    }

    const image = await Image.findOne({
      where: { id: req.params.imageId, listing_id: listing.id },
    });

    if (!image) {
      return errorResponse(res, 'Image not found.', 404);
    }

    // Delete from Cloudinary
    if (image.public_id) {
      await cloudinary.uploader.destroy(image.public_id).catch(() => {});
    }

    await image.destroy();

    return successResponse(res, {}, 'Image deleted.');
  } catch (err) {
    next(err);
  }
};

module.exports = { uploadImages, deleteImage };
