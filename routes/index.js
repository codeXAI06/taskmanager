var express = require('express');
var router = express.Router();
const { requireAuth } = require('../controllers/auth');
const tasks = require('../controllers/tasks');
const mainController = require('../controllers/main');

// Root: send to /login if not authed, else to /tasks
router.get('/', (req, res) => {
	if (req.signedCookies && req.signedCookies.user) return res.redirect('/tasks');
	return res.redirect('/login');
});

// Keep error route
router.get('/error', mainController.errorPage);

// Optional: direct access to tasks list via /view-tasks legacy -> redirect
router.get('/view-tasks', requireAuth, (req, res) => res.redirect('/tasks'));

module.exports = router;
