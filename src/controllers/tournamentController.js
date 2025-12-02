const { Tournament } = require('../models/Tournament');
const Member = require('../models/Member');

exports.createTournament = async (req, res) => {
  try {
    const { startDate, endDate, location, entryFee, cashPrize } = req.body;

    const tournament = await Tournament.create({
      startDate,
      endDate,
      location,
      entryFee,
      cashPrize,
    });

    res.status(201).json(tournament);
  } catch (error) {
    console.error('Error creating tournament:', error);
    res
      .status(500)
      .json({ error: 'Failed to create tournament', details: error.message });
  }
};

exports.getTournaments = async (req, res) => {
  try {
    const tournaments = await Tournament.findAll();
    res.json(tournaments);
  } catch (error) {
    console.error('Error fetching tournaments:', error);
    res.status(500).json({ error: 'Failed to fetch tournaments' });
  }
};

exports.getTournamentById = async (req, res) => {
  try {
    const { id } = req.params;
    const tournament = await Tournament.findByPk(id);

    if (!tournament) {
      return res.status(404).json({ error: 'Tournament not found' });
    }

    res.json(tournament);
  } catch (error) {
    console.error('Error fetching tournament by id:', error);
    res.status(500).json({ error: 'Failed to fetch tournament' });
  }
};

exports.searchTournaments = async (req, res) => {
  try {
    const { startDate, location } = req.query;
    const where = {};

    if (startDate) where.startDate = startDate;
    if (location) where.location = location;

    const tournaments = await Tournament.findAll({ where });
    res.json(tournaments);
  } catch (error) {
    console.error('Error searching tournaments:', error);
    res.status(500).json({ error: 'Failed to search tournaments' });
  }
};

exports.addMemberToTournament = async (req, res) => {
  try {
    const { tournamentId, memberId } = req.params;

    const tournament = await Tournament.findByPk(tournamentId);
    if (!tournament) {
      return res.status(404).json({ error: 'Tournament not found' });
    }

    const member = await Member.findByPk(memberId);
    if (!member) {
      return res.status(404).json({ error: 'Member not found' });
    }

    await tournament.addMember(member);

    res.json({ message: 'Member added to tournament' });
  } catch (error) {
    console.error('Error adding member to tournament:', error);
    res
      .status(500)
      .json({ error: 'Failed to add member to tournament', details: error.message });
  }
};


exports.getTournamentMembers = async (req, res) => {
  try {
    const { tournamentId } = req.params;

    const tournament = await Tournament.findByPk(tournamentId);
    if (!tournament) {
      return res.status(404).json({ error: 'Tournament not found' });
    }

    const members = await tournament.getMembers();
    res.json(members);
  } catch (error) {
    console.error('Error fetching tournament members:', error);
    res
      .status(500)
      .json({ error: 'Failed to fetch tournament members', details: error.message });
  }
};
