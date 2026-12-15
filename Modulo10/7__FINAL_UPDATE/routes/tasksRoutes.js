const express = require('express')
const router = express.Router()

const TaskController = require('../controllers/TaskController')

router.get('/add', TaskController.createTask)
router.post('/add', TaskController.createTaskSave)
router.post('/edit', TaskController.updateTaskSave)
router.post('/edit', TaskController.updateTaskPost)
router.get('/edit/:id', TaskController.updateTask)
router.post('/updateStatus', TaskController.toggleTaskStatus)
router.post('/remove', TaskController.removeTask)
router.get('/', TaskController.showTasks)

module.exports = router