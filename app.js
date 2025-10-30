var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var mainController = require('./controllers/main');
var authRouter = require('./routes/auth');
var tasksRouter = require('./routes/tasks');
var db = require('./lib/db');
require('dotenv').config()
var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');

var app = express();

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'jade');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
// Use signed cookies for simple auth
app.use(cookieParser(process.env.COOKIE_SECRET || 'super-secret-key'));
app.use(express.static(path.join(__dirname, 'public')));

// Expose current user to templates for navbar controls
app.use(function(req, res, next) {
  res.locals.currentUser = (req.signedCookies && req.signedCookies.user) || null;
  next();
});

// connect to MongoDB
db.connect().then(() => {
  console.log('MongoDB connected');
}).catch(err => {
  console.error('MongoDB connection error:', err.message);
});

app.use('/', indexRouter);
app.use('/', authRouter);
app.use('/tasks', tasksRouter);
app.use('/users', usersRouter);

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(mainController.errorPage);

module.exports = app;
