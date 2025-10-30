var express = require('express');
var router = express.Router();
const tasks = require('../controllers/tasks');
const { requireAuth } = require('../controllers/auth');

router.get('/', requireAuth, tasks.list);
router.get('/add', requireAuth, tasks.showAdd);
router.post('/add', requireAuth, tasks.add);
router.get('/:id/edit', requireAuth, tasks.showEdit);
router.post('/:id/edit', requireAuth, tasks.edit);
router.post('/:id/delete', requireAuth, tasks.remove);

module.exports = router;