// Simple cookie-based auth using JSON file (plaintext passwords for demo only)
const User = require('../models/User');

exports.showLogin = (req, res) => {
  if (req.signedCookies && req.signedCookies.user) {
    return res.redirect('/tasks');
  }
  res.render('login', {
    title: 'Login',
    message: 'Please sign in to continue',
    bodyClass: 'login-bg'
  });
};

exports.showRegister = (req, res) => {
  if (req.signedCookies && req.signedCookies.user) {
    return res.redirect('/tasks');
  }
  res.render('register', {
    title: 'Register',
    message: 'Create your account',
    bodyClass: 'register-bg'
  });
};

exports.register = async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).render('register', { title: 'Register', message: 'Username and password are required', bodyClass: 'register-bg' });
  }
  const exists = await User.findOne({ username }).lean();
  if (exists) {
    return res.status(400).render('register', { title: 'Register', message: 'Username already exists', bodyClass: 'register-bg' });
  }
  await User.create({ username, password });
  res.redirect('/login');
};

exports.login = async (req, res) => {
  const { username, password } = req.body;
  const user = await User.findOne({ username, password }).lean();
  if (!user) {
    return res.status(401).render('login', { title: 'Login', message: 'Invalid credentials', bodyClass: 'login-bg' });
  }
  // Set signed cookie
  res.cookie('user', username, { signed: true, httpOnly: true });
  res.redirect('/tasks');
};

exports.logout = (req, res) => {
  res.clearCookie('user');
  res.redirect('/login');
};

exports.requireAuth = (req, res, next) => {
  if (req.signedCookies && req.signedCookies.user) return next();
  res.redirect('/login');
};

// No user store export needed
