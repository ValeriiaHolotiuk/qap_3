const { DataTypes } = require('sequelize');
const sequelize = require('./index');
const Member = require('./Member');

const Tournament = sequelize.define(
  'Tournament',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    startDate: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    endDate: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    location: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    entryFee: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    cashPrize: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
  },
  {
    tableName: 'tournaments',
    timestamps: false,
  }
);

const MemberTournament = sequelize.define(
  'MemberTournament',
  {
    memberId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    tournamentId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    tableName: 'member_tournaments',
    timestamps: false,
  }
);


Tournament.belongsToMany(Member, {
  through: MemberTournament,
  foreignKey: 'tournamentId',
});
Member.belongsToMany(Tournament, {
  through: MemberTournament,
  foreignKey: 'memberId',
});

module.exports = { Tournament, MemberTournament };
