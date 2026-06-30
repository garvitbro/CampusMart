const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Listing = sequelize.define(
  'Listing',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    seller_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id',
      },
    },
    title: {
      type: DataTypes.STRING(200),
      allowNull: false,
      validate: {
        notEmpty: { msg: 'Title is required' },
      },
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    price: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      validate: {
        min: { args: [0], msg: 'Price must be positive' },
      },
    },
    condition: {
      type: DataTypes.ENUM('New', 'Like New', 'Good', 'Fair'),
      allowNull: false,
    },
    category: {
      type: DataTypes.ENUM(
        'Books',
        'Electronics',
        'Furniture',
        'Cycles',
        'Clothing',
        'Stationery',
        'Other'
      ),
      allowNull: false,
    },
    is_sold: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
  },
  {
    tableName: 'listings',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
  }
);

module.exports = Listing;
