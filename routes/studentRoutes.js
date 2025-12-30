const express = require('express');
const router = express.Router();
const { getStudents } = require('../controller/classController');
const { authenticate, requireTeacher } = require('../lib/middleware/auth');

router.get('/', authenticate, requireTeacher, getStudents);

module.exports = router;

