const express = require('express');
const router = express.Router();
const memberController = require('../controllers/memberController');

router.get('/', memberController.getMembers);
router.get('/search', memberController.searchMembers);
router.post('/', memberController.createMember);

module.exports = router;
