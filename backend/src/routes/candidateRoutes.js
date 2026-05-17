const express = require('express');
const router = express.Router();
const candidateController = require('../controllers/candidateController');

router.post('/candidates', candidateController.addCandidate);
router.get('/candidates', candidateController.getAllCandidates);
router.put('/candidates/:id', candidateController.updateCandidate);
router.delete('/candidates/:id', candidateController.deleteCandidate);

router.post('/save/:id', candidateController.toggleSaveCandidate);
router.get('/saved', candidateController.getSavedCandidates);

router.post('/match', candidateController.matchCandidates);

module.exports = router;
