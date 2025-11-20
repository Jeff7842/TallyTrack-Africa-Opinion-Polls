const express = require('express');
const router = express.Router();
const PollController = require('../controllers/pollController');
const authMiddleware = require('../middlewares/auth');

router.post('/', authMiddleware, PollController.createPoll);
router.get('/', PollController.getPolls);
router.get('/:id', PollController.getPoll);

module.exports = router;