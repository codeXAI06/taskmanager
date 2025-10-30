const e = require("express");

exports.home = (req, res) => {
  res.render('index', {
    title: 'To-Do List',
    message: 'Welcome to the SMART TO-DO manager!',
    bodyClass: 'home-bg'
  });
};

exports.about = (req, res) => {
  res.render('about', {
    title: 'About',
    message: 'This is a simple To-Do List application built with Node.js and Express.',
    bodyClass: 'about-bg'
  });
}

exports.errorPage=(req,res)=>{
    res.status(404).render('error', {
  title: 'Error',
    message: 'Page Not Found'
});
};

exports.addTask = (req, res) => {
  res.render('add-task', {
    title: 'Add Task',
    message: 'Add a new task to your To-Do List.',
    bodyClass: 'add-task-bg'
  });
}

exports.viewTasks = (req, res) => {
  res.render('view-tasks', {
    title: 'View Tasks',
    message: 'Here are your current tasks.',
    bodyClass: 'view-tasks-bg'
  });
}

exports.editTask = (req, res) => {
  res.render('edit-task', {
    title: 'Edit Task',
    message: 'Edit the details of your task.',
    bodyClass: 'edit-task-bg'
  });
}

exports.deleteTask = (req, res) => {
  res.render('delete-task', {
    title: 'Delete Task',
    message: 'Are you sure you want to delete this task?',
    bodyClass: 'delete-task-bg'
  });
}   

exports.categories = (req, res) => {
  res.render('categories', {
    title: 'Categories',
    message: 'Manage your task categories.',
    bodyClass: 'categories-bg'
  });
}
