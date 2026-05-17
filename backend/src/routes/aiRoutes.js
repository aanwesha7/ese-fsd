const express = require('express');
const router = express.Router();
const aiController = require('../controllers/aiController');

router.post('/ai/shortlist', aiController.shortlistCandidates);
router.post('/ai/questions', aiController.generateQuestions);

module.exports = router;
