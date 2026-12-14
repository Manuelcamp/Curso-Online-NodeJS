const express = require('express')
const exphbs = require('express-handlebars')
const conn = require('./db/conn')

const User = require('./models/User')
const Address = require('./models/Address')
const { where } = require('sequelize')
const app = express()

app.use(
    express.urlencoded({
        extended:true
    })
)

app.use(express.json())

app.engine('handlebars', exphbs.engine())
app.set('view engine', 'handlebars')

app.use(express.static('public'))
app.post('/address/create', async (req, res) => {
    const UserId = req.body.UserId
    const street = req.body.street
    const number = req.body.number
    const city = req.body.city

    await Address.create({ UserId, street, number, city })

    res.redirect(`/users/edit/${UserId}`)
})

app.get('/users/create', (req, res) =>{
    res.render('addUser')
})

app.post('/users/create', (req, res) =>{
    const name = req.body.name
    const occupation = req.body.occupation
    let newsLetter = req.body.newsLetter

    if(newsLetter === 'on'){
        newsLetter = true
    }
    else{
        newsLetter = false
    }

    User.create({name, occupation, newsLetter})

    res.redirect('/')
})

app.get('/users/:id', async (req, res) =>{
    const id = req.params.id

    const user = await User.findOne({ raw: true, where: {id: id} })

    res.render('userView', { user })
})

app.post('/users/delete/:id', async (req, res) =>{
    const id = req.params.id

    User.destroy({where: { id: id}})

    res.redirect('/')
})

app.get('/users/edit/:id', async (req, res) =>{
    const id = req.params.id

    const user = await User.findOne({ include: Address, where: { id: id}})

    res.render('editUser', { user: user.get({ plain: true }) })
})

app.post('/users/update', async (req, res) =>{
    const id = req.body.id
    const name = req.body.name
    const occupation = req.body.occupation
    let newsLetter = req.body.newsLetter

    if(newsLetter === 'on'){
        newsLetter = true
    } else{
        newsLetter = false
    }

    const userData = {
        id,
        name,
        occupation,
        newsLetter
    }

    await User.update(userData, {where: {id: id}})
    res.redirect('/')
})

app.get('/', async (req, res) =>{

    const users = await User.findAll({raw: true})

    console.log(users)

    res.render('home', { users: users})
})

app.post('/address/delete', async (req, res) =>{
    const UserId = req.body.UserId
    const id = req.body.id

    await Address.destroy({
        where: {id : id}
    })

    res.redirect(`/users/edit/${UserId}`)
})

conn
.sync({ force: true })
.then(() =>{
    app.listen(3000)
})
.catch(err => console.log(err))