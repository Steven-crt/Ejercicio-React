const express = require('express')
const app = express()
const userRouters = require('./routers/userRouters')
const morgan = require('morgan')
const usrLogin = require('./middlewares/userLogin')
const methodOverride = require('method-override')
const cors = require('cors')
const path = require('path')
const connection = require('./database/connection')

app.set('views', path.join(__dirname, 'views'))
app.set('view engine', 'ejs')


app.use(morgan('dev'))
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(methodOverride('_method'))
app.use(usrLogin) 


app.use('/users', userRouters)

app.get('/', (req, res) => {
    const data = {
        "title": "Proyecto Gestión de Usuarios",
        "message": "Bienvenido a mi sitio web",
        "showmessage": true,
        "items": [1, 2, 3, 4, 5]
    }
    res.render('index', data)
})

app.listen(3000, () => {
    console.log('Aplicacion con express ejecutandose en el puerto 3000')
    console.log('URL: http://localhost:3000')
})