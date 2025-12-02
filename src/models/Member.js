const { DataTypes } = require('sequelize');
const sequelize = require('./index');

const Member = sequelize.define(
  'Member',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    address: {
      type: DataTypes.STRING,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        isEmail: true,
      },
    },
    phoneNumber: {
      type: DataTypes.STRING,
    },
    membershipStartDate: {
      type: DataTypes.DATEONLY,
    },
    membershipDurationMonths: {
      type: DataTypes.INTEGER,
    },
    membershipType: {
      type: DataTypes.STRING, 
    },
  },
  {
    tableName: 'members',
    timestamps: false,
  }
);

module.exports = Member;
