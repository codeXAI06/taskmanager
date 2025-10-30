const Task = require('../models/Task');
const User = require('../models/User');

exports.list = async (req, res) => {
  const username = req.signedCookies.user;
  const user = await User.findOne({ username }).lean();
  if (!user) return res.redirect('/login');
  const tasks = await Task.find({ user: user._id }).sort({ createdAt: -1 }).lean();
  res.render('tasks-list', {
    title: 'Your Tasks',
    message: 'Manage your tasks',
    bodyClass: 'view-tasks-bg',
    tasks
  });
};

exports.showAdd = (req, res) => {
  res.render('tasks-add', {
    title: 'Add Task',
    message: 'Create a new task',
    bodyClass: 'add-task-bg'
  });
};

exports.add = async (req, res) => {
  const username = req.signedCookies.user;
  const { title, description } = req.body;
  if (!title) {
    return res.status(400).render('tasks-add', { title: 'Add Task', message: 'Title is required', bodyClass: 'add-task-bg' });
  }
  const user = await User.findOne({ username }).lean();
  await Task.create({ user: user._id, title, description: description || '' });
  res.redirect('/tasks');
};

exports.showEdit = async (req, res) => {
  const username = req.signedCookies.user;
  const user = await User.findOne({ username }).lean();
  if (!user) return res.redirect('/login');
  const id = req.params.id;
  if (!id) return res.status(400).render('error', { title: 'Bad Request', message: 'Missing task id' });
  const task = await Task.findOne({ _id: id, user: user._id }).lean();
  if (!task) return res.status(404).render('error', { title: 'Not found', message: 'Task not found' });
  res.render('tasks-edit', {
    title: 'Edit Task',
    message: 'Update your task',
    bodyClass: 'edit-task-bg',
    task
  });
};

exports.edit = async (req, res) => {
  const username = req.signedCookies.user;
  const { title, description } = req.body;
  const user = await User.findOne({ username }).lean();
  if (!user) return res.redirect('/login');
  const id = req.params.id;
  if (!id) return res.status(400).render('error', { title: 'Bad Request', message: 'Missing task id' });
  const updated = await Task.findOneAndUpdate(
    { _id: id, user: user._id },
    { $set: { title, description: description || '' } },
    { new: true }
  );
  if (!updated) return res.status(404).render('error', { title: 'Not found', message: 'Task not found' });
  res.redirect('/tasks');
};

exports.remove = async (req, res) => {
  const username = req.signedCookies.user;
  const user = await User.findOne({ username }).lean();
  if (!user) return res.redirect('/login');
  const id = req.params.id;
  if (!id) return res.status(400).render('error', { title: 'Bad Request', message: 'Missing task id' });
  const result = await Task.deleteOne({ _id: id, user: user._id });
  if (!result.deletedCount) return res.status(404).render('error', { title: 'Not found', message: 'Task not found' });
  res.redirect('/tasks');
};
