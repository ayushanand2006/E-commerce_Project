const express = require('express')
const app = express()
const port = 3000
const mongoose = require('mongoose')
const routes = require('./Routes/Routes')
const path = require('path')
require('dotenv').config(); // Load environment variables from .env file if it exists most important thing to do

// Middleware
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// CORS middleware
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
    
    if (req.method === 'OPTIONS') {
        res.sendStatus(200);
    } else {
        next();
    }
});

// Serve static files from uploads directory
app.use('/Uploads', express.static(path.join(__dirname, 'Uploads')));

// mongodb://localhost:27017/jwt
mongoose.connect('mongodb://127.0.0.1:27017/jwt')
    .then(() => console.log('Data base connected'))
    .catch((error) => console.log(error))

// Middleware to log request details
app.use((req, res, next) => {
    console.log(`${req.method} ${req.path}`);
    next();
});

app.get('/', (req, res) => res.send('Hello World!'))
app.use('/api', routes)
app.listen(port, () => console.log(`Example app listening on port ${port}!`))