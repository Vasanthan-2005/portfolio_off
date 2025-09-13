const express = require('express');
const { submitContact, getAllContacts } = require('../controllers/contactController');

const router = express.Router();

// POST /api/contact - Submit contact form
router.post('/', submitContact);

// GET /api/contact - Get all contact submissions (for admin purposes)
router.get('/', getAllContacts);

module.exports = router; 