const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Interest = sequelize.define(
  'Interest',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    buyer_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id',
      },
    },
    listing_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'listings',
        key: 'id',
      },
    },
  },
  {
    tableName: 'interests',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: false,
    indexes: [
      {
        unique: true,
        fields: ['buyer_id', 'listing_id'],
      },
    ],
  }
);

module.exports = Interest;
