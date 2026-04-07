require('dotenv').config()

const express = require('express')
const cors = require('cors')
const morgan = require('morgan')

const todoRoutes = require('./routes/todoRoute')

const app = express()
const port = process.env.PORT || 3000

//cors
app.use(cors())

//middleware for parse json body
app.use(express.json())

app.use(morgan('dev'))

app.use('/api', todoRoutes)

app.get('/', (req, res) => {
    res.send('Welcome to crud')
})

app.use((err, req, res, next) => {
    console.error(err)

    const statusCode = err.statusCode || 500

    res.status(statusCode).json({
        success: false,
        message: err.message || 'Internal server error'
    })
})

app.listen(port, () => {
    console.log(`Listening on port ${port}`)
})