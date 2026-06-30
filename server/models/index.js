const sequelize = require('../config/database');
const User = require('./User');
const Listing = require('./Listing');
const Image = require('./Image');
const Interest = require('./Interest');

// ─── Associations ───

// User has many Listings (as seller)
User.hasMany(Listing, { foreignKey: 'seller_id', as: 'listings' });
Listing.belongsTo(User, { foreignKey: 'seller_id', as: 'seller' });

// Listing has many Images
Listing.hasMany(Image, { foreignKey: 'listing_id', as: 'images', onDelete: 'CASCADE' });
Image.belongsTo(Listing, { foreignKey: 'listing_id', as: 'listing' });

// Listing has many Interests
Listing.hasMany(Interest, { foreignKey: 'listing_id', as: 'interests', onDelete: 'CASCADE' });
Interest.belongsTo(Listing, { foreignKey: 'listing_id', as: 'listing' });

// User has many Interests (as buyer)
User.hasMany(Interest, { foreignKey: 'buyer_id', as: 'interests' });
Interest.belongsTo(User, { foreignKey: 'buyer_id', as: 'buyer' });

module.exports = {
  sequelize,
  User,
  Listing,
  Image,
  Interest,
};
