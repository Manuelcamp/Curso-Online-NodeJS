const{ Sequelize } = require('sequelize')

const sequelize = new Sequelize('NodeVMC', 'root', 'DTBASeeed4422%', {
    host: 'localhost',
    dialect: 'mysql',
})

try{
    sequelize.authenticate()
    console.log('Conectado!')
}catch(error){
    console.log(`Não foi possivel conectar:${error}`);
}

exports.default = sequelize