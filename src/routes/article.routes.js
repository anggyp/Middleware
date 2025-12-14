const express = require('express');
const controller = require('../controllers/article.controller');
const { authenticate, authorizeArticle } = require('../middleware/auth.middleware');

const router = express.Router();

// PUBLIC
router.get('/', controller.getAll);

// PROTECTED
router.post('/', authenticate, controller.create);
router.delete('/:id', authenticate, authorizeArticle, controller.delete);

module.exports = router;