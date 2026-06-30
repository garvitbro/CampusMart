const { Op } = require('sequelize');
const { validationResult } = require('express-validator');
const { Listing, Image, User, Interest, sequelize } = require('../models');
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
 * GET /api/listings
 * Supports: search, category, condition, minPrice, maxPrice, sortBy, page, limit
 */
const getListings = async (req, res, next) => {
  try {
    const {
      search,
      category,
      condition,
      minPrice,
      maxPrice,
      sortBy = 'newest',
      page = 1,
      limit = 12,
    } = req.query;

    const where = { is_sold: false };

    // Search by title or description
    if (search) {
      where[Op.or] = [
        { title: { [Op.like]: `%${search}%` } },
        { description: { [Op.like]: `%${search}%` } },
      ];
    }

    // Filter by category
    if (category) {
      where.category = category;
    }

    // Filter by condition
    if (condition) {
      where.condition = condition;
    }

    // Filter by price range
    if (minPrice || maxPrice) {
      where.price = {};
      if (minPrice) where.price[Op.gte] = parseFloat(minPrice);
      if (maxPrice) where.price[Op.lte] = parseFloat(maxPrice);
    }

    // Sort order
    let order;
    switch (sortBy) {
      case 'price_asc':
        order = [['price', 'ASC']];
        break;
      case 'price_desc':
        order = [['price', 'DESC']];
        break;
      case 'newest':
      default:
        order = [['created_at', 'DESC']];
        break;
    }

    const offset = (parseInt(page, 10) - 1) * parseInt(limit, 10);

    const { rows: listings, count: total } = await Listing.findAndCountAll({
      where,
      include: [
        {
          model: User,
          as: 'seller',
          attributes: ['id', 'name', 'batch_year', 'branch', 'hostel'],
        },
        {
          model: Image,
          as: 'images',
          attributes: ['id', 'image_url'],
          limit: 1, // Only first image for grid view
        },
      ],
      order,
      limit: parseInt(limit, 10),
      offset,
      distinct: true,
    });

    return successResponse(res, {
      listings,
      pagination: {
        page: parseInt(page, 10),
        limit: parseInt(limit, 10),
        total,
        pages: Math.ceil(total / parseInt(limit, 10)),
      },
    }, 'Listings fetched.');
  } catch (err) {
    next(err);
  }
};

/**
 * GET /api/listings/:id — Single listing with all images + seller info
 */
const getListing = async (req, res, next) => {
  try {
    const listing = await Listing.findByPk(req.params.id, {
      include: [
        {
          model: User,
          as: 'seller',
          attributes: ['id', 'name', 'batch_year', 'branch', 'hostel'],
        },
        {
          model: Image,
          as: 'images',
          attributes: ['id', 'image_url'],
        },
      ],
    });

    if (!listing) {
      return errorResponse(res, 'Listing not found.', 404);
    }

    // Get interest count
    const interestCount = await Interest.count({
      where: { listing_id: listing.id },
    });

    // Check if current user has expressed interest
    let hasInterest = false;
    if (req.user) {
      const interest = await Interest.findOne({
        where: { buyer_id: req.user.id, listing_id: listing.id },
      });
      hasInterest = !!interest;
    }

    const listingData = listing.toJSON();
    listingData.interest_count = interestCount;
    listingData.has_interest = hasInterest;

    return successResponse(res, { listing: listingData }, 'Listing details.');
  } catch (err) {
    next(err);
  }
};

/**
 * POST /api/listings — Create new listing with optional images
 */
const createListing = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return errorResponse(res, errors.array().map((e) => e.msg).join(', '), 400);
    }

    const { title, description, price, condition, category } = req.body;

    const listing = await Listing.create({
      seller_id: req.user.id,
      title,
      description,
      price,
      condition,
      category,
    });

    // Upload images if present
    if (req.files && req.files.length > 0) {
      const imagePromises = req.files.slice(0, 4).map(async (file) => {
        try {
          const result = await uploadToCloudinary(file.buffer);
          return Image.create({
            listing_id: listing.id,
            image_url: result.secure_url,
            public_id: result.public_id,
          });
        } catch {
          console.error('[Cloudinary] Upload failed for a file');
          return null;
        }
      });

      await Promise.all(imagePromises);
    }

    // Fetch listing with images
    const fullListing = await Listing.findByPk(listing.id, {
      include: [
        { model: Image, as: 'images', attributes: ['id', 'image_url'] },
        { model: User, as: 'seller', attributes: ['id', 'name', 'batch_year'] },
      ],
    });

    return successResponse(res, { listing: fullListing }, 'Listing created!', 201);
  } catch (err) {
    next(err);
  }
};

/**
 * PUT /api/listings/:id — Edit listing (seller only)
 */
const updateListing = async (req, res, next) => {
  try {
    const listing = await Listing.findByPk(req.params.id);
    if (!listing) {
      return errorResponse(res, 'Listing not found.', 404);
    }

    if (listing.seller_id !== req.user.id) {
      return errorResponse(res, 'Not authorized to edit this listing.', 403);
    }

    const { title, description, price, condition, category } = req.body;

    if (title !== undefined) listing.title = title;
    if (description !== undefined) listing.description = description;
    if (price !== undefined) listing.price = price;
    if (condition !== undefined) listing.condition = condition;
    if (category !== undefined) listing.category = category;

    await listing.save();

    const fullListing = await Listing.findByPk(listing.id, {
      include: [
        { model: Image, as: 'images', attributes: ['id', 'image_url'] },
        { model: User, as: 'seller', attributes: ['id', 'name', 'batch_year'] },
      ],
    });

    return successResponse(res, { listing: fullListing }, 'Listing updated.');
  } catch (err) {
    next(err);
  }
};

/**
 * DELETE /api/listings/:id — Delete listing + images from Cloudinary (seller only)
 */
const deleteListing = async (req, res, next) => {
  try {
    const listing = await Listing.findByPk(req.params.id, {
      include: [{ model: Image, as: 'images' }],
    });

    if (!listing) {
      return errorResponse(res, 'Listing not found.', 404);
    }

    if (listing.seller_id !== req.user.id) {
      return errorResponse(res, 'Not authorized to delete this listing.', 403);
    }

    // Delete images from Cloudinary
    if (listing.images && listing.images.length > 0) {
      const deletePromises = listing.images
        .filter((img) => img.public_id)
        .map((img) => cloudinary.uploader.destroy(img.public_id).catch(() => {}));
      await Promise.all(deletePromises);
    }

    // Cascade: delete images, interests, then listing
    await Image.destroy({ where: { listing_id: listing.id } });
    await Interest.destroy({ where: { listing_id: listing.id } });
    await listing.destroy();

    return successResponse(res, {}, 'Listing deleted.');
  } catch (err) {
    next(err);
  }
};

/**
 * PATCH /api/listings/:id/sold — Mark as sold (seller only)
 */
const markSold = async (req, res, next) => {
  try {
    const listing = await Listing.findByPk(req.params.id);
    if (!listing) {
      return errorResponse(res, 'Listing not found.', 404);
    }

    if (listing.seller_id !== req.user.id) {
      return errorResponse(res, 'Not authorized.', 403);
    }

    listing.is_sold = !listing.is_sold;
    await listing.save();

    return successResponse(
      res,
      { listing },
      listing.is_sold ? 'Listing marked as sold.' : 'Listing marked as available.'
    );
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getListings,
  getListing,
  createListing,
  updateListing,
  deleteListing,
  markSold,
};
