const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Image = sequelize.define(
  'Image',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    listing_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'listings',
        key: 'id',
      },
    },
    image_url: {
      type: DataTypes.STRING(500),
      allowNull: false,
    },
    public_id: {
      type: DataTypes.STRING(255),
      allowNull: true,
      comment: 'Cloudinary public_id for deletion',
    },
  },
  {
    tableName: 'images',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: false,
  }
);

module.exports = Image;
