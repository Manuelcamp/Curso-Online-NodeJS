const { RAW } = require('sequelize/lib/query-types')
const Task = require('../models/Task')
const { where } = require('sequelize')

module.exports = class TaskController {
    
    static createTaks(req, res){
        res.render('tasks/create')
    }
    
    static async showTasks(req, res){

        const tasks = await Task.findAll({raw: true})

        res.render('tasks/all',{tasks})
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

    static async removeTask(req, res){
        const id = req.body.id

        await Task.destroy({where:{id:id}})
        
        res.redirect('/tasks')
    }

}