const Member = require('../models/Member');

exports.createMember = async (req, res) => {
  try {
    const {
      name,
      address,
      email,
      phoneNumber,
      membershipStartDate,
      membershipDurationMonths,
      membershipType,
    } = req.body;

    const member = await Member.create({
      name,
      address,
      email,
      phoneNumber,
      membershipStartDate,
      membershipDurationMonths,
      membershipType,
    });

    res.status(201).json(member);
  } catch (error) {
    console.error('Error creating member:', error);
    res.status(500).json({ error: 'Failed to create member' });
  }
};

exports.getMembers = async (req, res) => {
  try {
    const members = await Member.findAll();
    res.json(members);
  } catch (error) {
    console.error('Error fetching members:', error);
    res.status(500).json({ error: 'Failed to fetch members' });
  }
};


exports.searchMembers = async (req, res) => {
  try {
    const { name, membershipType, phoneNumber, membershipStartDate } = req.query;
    const where = {};

    if (name) where.name = name;
    if (membershipType) where.membershipType = membershipType;
    if (phoneNumber) where.phoneNumber = phoneNumber;
    if (membershipStartDate) where.membershipStartDate = membershipStartDate;

    const members = await Member.findAll({ where });
    res.json(members);
  } catch (error) {
    console.error('Error searching members:', error);
    res.status(500).json({ error: 'Failed to search members' });
  }
};

