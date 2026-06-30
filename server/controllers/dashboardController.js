const { Listing, Interest, Image, sequelize } = require('../models');
const { successResponse } = require('../utils/response');

/**
 * GET /api/dashboard/listings — My listings with interest counts
 */
const getMyListings = async (req, res, next) => {
  try {
    const listings = await Listing.findAll({
      where: { seller_id: req.user.id },
      include: [
        { model: Image, as: 'images', attributes: ['id', 'image_url'], limit: 1 },
      ],
      order: [['created_at', 'DESC']],
    });

    // Get interest counts for each listing
    const listingsWithCounts = await Promise.all(
      listings.map(async (listing) => {
        const interestCount = await Interest.count({
          where: { listing_id: listing.id },
        });
        const data = listing.toJSON();
        data.interest_count = interestCount;
        return data;
      })
    );

    return successResponse(res, { listings: listingsWithCounts }, 'Your listings.');
  } catch (err) {
    next(err);
  }
};

/**
 * GET /api/dashboard/stats — Aggregate stats
 */
const getStats = async (req, res, next) => {
  try {
    const totalListings = await Listing.count({
      where: { seller_id: req.user.id },
    });

    const totalSold = await Listing.count({
      where: { seller_id: req.user.id, is_sold: true },
    });

    const totalActive = await Listing.count({
      where: { seller_id: req.user.id, is_sold: false },
    });

    // Total unique interested buyers across all my listings
    const myListingIds = await Listing.findAll({
      where: { seller_id: req.user.id },
      attributes: ['id'],
      raw: true,
    });

    let totalInterestedBuyers = 0;
    if (myListingIds.length > 0) {
      totalInterestedBuyers = await Interest.count({
        where: {
          listing_id: myListingIds.map((l) => l.id),
        },
        distinct: true,
        col: 'buyer_id',
      });
    }

    return successResponse(res, {
      stats: {
        total_listings: totalListings,
        total_active: totalActive,
        total_sold: totalSold,
        total_interested_buyers: totalInterestedBuyers,
      },
    }, 'Dashboard stats.');
  } catch (err) {
    next(err);
  }
};

module.exports = { getMyListings, getStats };
