const Task = require('../models/Task')

module.exports = class TaskController {
    
    static createTaks(req, res){
        res.render('tasks/create')
    }
    
    static showTasks(req, res){
        res.render('tasks/all')
    }

    static async createTaksSave(req, res){
        const task = {
            title: req.body.title,
            description: req.body.description,
            done: false
        }

        await Task.create(task)
        
        res.redirect('/tasks')
    } 

}