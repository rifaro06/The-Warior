const express = require('express');
const router = express.Router();

const cartController = require('../controllers/cartController');

// ❗ JANGAN PAKAI ()
router.get('/', cartController.getCart);

module.exports = router;