const express = require('express');
const router = express.Router();
const VoteController = require('../controllers/voteController');
const authMiddleware = require('../middlewares/auth');

router.post('/', authMiddleware, VoteController.castVote);
router.get('/:id/results', VoteController.getResults);

module.exports = router;