const {DataTypes} = require('sequelize')

const db = require('../db/conn')

const Task = db.define('Task', {
    title:{
        type: DataTypes.STRING,
        required: true
    },
        description:{
        type: DataTypes.STRING,
        required: true
    },
        none:{
        type: DataTypes.BOOLEAN,
        required: true
    },
})

module.exports = Task