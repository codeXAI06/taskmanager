var express = require('express');
var router = express.Router();
const auth = require('../controllers/auth');

// Default root -> login or tasks if authenticated
router.get('/', (req, res) => {
  if (req.signedCookies && req.signedCookies.user) return res.redirect('/tasks');
  res.redirect('/login');
});

router.get('/login', auth.showLogin);
router.post('/login', auth.login);
router.get('/register', auth.showRegister);
router.post('/register', auth.register);
router.post('/logout', auth.logout);

module.exports = router;