const express = require('express');
const router = express.Router();
const { signup, login, me } = require('../controller/authController');
const { authenticate } = require('../lib/middleware/auth');
const { validate, signupSchema, loginSchema } = require('../lib/validation');

router.post('/signup', validate(signupSchema), signup);
router.post('/login', validate(loginSchema), login);
router.get('/me', authenticate, me);

module.exports = router;

