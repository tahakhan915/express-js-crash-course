const express = require('express')
const path = require('path')
const { engine } = require('express-handlebars');
const members = require('./members.js')





const logger = require('./middleware/logger.js')

const app = express()





//init middleware
// app.use(logger)

//Handlebar Middleware
app.engine('handlebars', engine({ defaultLayout: 'main' }));
app.set('view engine', 'handlebars');

//Body Parser Middleware
app.use(express.json())
app.use(express.urlencoded({extended: false}))



//making different routes manually
// app.get('/', (req, res) => {
//     res.sendFile(path.join(__dirname, 'public', 'index.html'))
// })


// app.get('/about', (req, res) => {
//     res.sendFile(path.join(__dirname, 'public', 'about.html'))
// })

app.get('/', (req, res) => {
    res.render('index', {
        title: "Member App",
        members
    })
})



//set static folder
app.use(express.static(path.join(__dirname, 'public')))



//members api routes

app.use('/api/members', require('./routes/api/members.js'))





const PORT = process.env.PORT || 5000;


app.listen(PORT, () => console.log(`Server started on port: ${PORT} `))