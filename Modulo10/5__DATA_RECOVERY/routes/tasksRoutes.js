const express = require('express')
const router = express.Router()

const TaskController = require('../controllers/TaskController')

router.get('/add', TaskController.createTaks)
router.post('/add', TaskController.createTaksSave)
router.post('/remove', TaskController.removeTask)
router.get('/', TaskController.showTasks)

module.exports = router