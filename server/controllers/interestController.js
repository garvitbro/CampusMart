const { Interest, Listing, Image, User } = require('../models');
const { successResponse, errorResponse } = require('../utils/response');
const { sendInterestNotification, sendBuyerConfirmation } = require('../utils/email');

/**
 * POST /api/interests/:listingId — Express interest in a listing
 */
const expressInterest = async (req, res, next) => {
  try {
    const listing = await Listing.findByPk(req.params.listingId, {
      include: [{ model: User, as: 'seller' }],
    });

    if (!listing) {
      return errorResponse(res, 'Listing not found.', 404);
    }

    if (listing.is_sold) {
      return errorResponse(res, 'This item has already been sold.', 400);
    }

    if (listing.seller_id === req.user.id) {
      return errorResponse(res, 'You cannot express interest in your own listing.', 400);
    }

    // Check if already interested
    const existing = await Interest.findOne({
      where: { buyer_id: req.user.id, listing_id: listing.id },
    });

    if (existing) {
      return errorResponse(res, 'You have already expressed interest.', 409);
    }

    await Interest.create({
      buyer_id: req.user.id,
      listing_id: listing.id,
    });

    // Get seller with phone for response
    const sellerWithPhone = await User.scope('withPassword').findByPk(listing.seller_id, {
      attributes: ['id', 'name', 'phone', 'hostel', 'email', 'batch_year'],
    });

    // Send emails (non-blocking)
    const buyer = req.user;
    sendInterestNotification(sellerWithPhone, buyer, listing).catch(() => {});
    sendBuyerConfirmation(buyer, sellerWithPhone, listing).catch(() => {});

    return successResponse(
      res,
      {
        seller: {
          name: sellerWithPhone.name,
          phone: sellerWithPhone.phone,
          hostel: sellerWithPhone.hostel,
          batch_year: sellerWithPhone.batch_year,
        },
      },
      'Interest expressed! Seller contact details revealed.',
      201
    );
  } catch (err) {
    next(err);
  }
};

/**
 * DELETE /api/interests/:listingId — Remove interest
 */
const removeInterest = async (req, res, next) => {
  try {
    const interest = await Interest.findOne({
      where: { buyer_id: req.user.id, listing_id: req.params.listingId },
    });

    if (!interest) {
      return errorResponse(res, 'Interest not found.', 404);
    }

    await interest.destroy();

    return successResponse(res, {}, 'Interest removed.');
  } catch (err) {
    next(err);
  }
};

/**
 * GET /api/interests/my — Get all listings user has shown interest in
 */
const getMyInterests = async (req, res, next) => {
  try {
    const interests = await Interest.findAll({
      where: { buyer_id: req.user.id },
      include: [
        {
          model: Listing,
          as: 'listing',
          include: [
            { model: Image, as: 'images', attributes: ['id', 'image_url'], limit: 1 },
            {
              model: User,
              as: 'seller',
              attributes: ['id', 'name', 'phone', 'hostel', 'batch_year'],
            },
          ],
        },
      ],
      order: [['created_at', 'DESC']],
    });

    return successResponse(res, { interests }, 'Your interests.');
  } catch (err) {
    next(err);
  }
};

/**
 * GET /api/interests/:listingId — Get interest count (seller only)
 */
const getListingInterests = async (req, res, next) => {
  try {
    const listing = await Listing.findByPk(req.params.listingId);
    if (!listing) {
      return errorResponse(res, 'Listing not found.', 404);
    }

    if (listing.seller_id !== req.user.id) {
      return errorResponse(res, 'Not authorized. Only the seller can view interest details.', 403);
    }

    const interests = await Interest.findAll({
      where: { listing_id: listing.id },
      include: [
        {
          model: User,
          as: 'buyer',
          attributes: ['id', 'name', 'batch_year', 'branch'],
        },
      ],
      order: [['created_at', 'DESC']],
    });

    return successResponse(res, {
      count: interests.length,
      interests,
    }, 'Listing interests.');
  } catch (err) {
    next(err);
  }
};

module.exports = {
  expressInterest,
  removeInterest,
  getMyInterests,
  getListingInterests,
};
