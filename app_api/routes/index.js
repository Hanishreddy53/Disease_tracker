// app_api/routes/index.js
const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const ctrlDiseaseCases = require('../controllers/diseaseCases');

// Authentication routes (public)
router.use('/auth', require('./auth'));

// Disease cases routes

// Public routes (read-only)
router.get('/cases', ctrlDiseaseCases.casesList);
router.get('/cases/stats', ctrlDiseaseCases.casesStats);
router.get('/cases/by-disease', ctrlDiseaseCases.casesByDisease);
router.get('/cases/trends', ctrlDiseaseCases.casesTrends);
router.get('/cases/nearby', ctrlDiseaseCases.casesNearby);
router.get('/cases/:caseid', ctrlDiseaseCases.casesReadOne);

// Protected routes (require authentication)
router.post('/cases', auth, ctrlDiseaseCases.casesCreate);
router.put('/cases/:caseid', auth, ctrlDiseaseCases.casesUpdateOne);
router.delete('/cases/:caseid', auth, ctrlDiseaseCases.casesDeleteOne);

module.exports = router;
