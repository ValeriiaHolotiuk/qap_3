const express = require('express');
const router = express.Router();
const tournamentController = require('../controllers/tournamentController');

router.post('/', tournamentController.createTournament);
router.get('/', tournamentController.getTournaments);
router.get('/search', tournamentController.searchTournaments);
router.get('/:id', tournamentController.getTournamentById);

router.post('/:tournamentId/members/:memberId', tournamentController.addMemberToTournament);
router.get('/:tournamentId/members', tournamentController.getTournamentMembers);

module.exports = router;
