const express = require('express')
const cors = require('cors')
const cookieParser = require('cookie-parser')
const path = require('path');
require('dotenv').config()

const router = require('./routes')
const connectDB = require('./config/db')

const app = express()
app.use(cors({
    origin: process.env.FRONTEND_URL,
    credentials: true
}))
app.use(express.json())
app.use(cookieParser())

app.use(express.static(path.join(__dirname, 'public')));
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'))
})

app.use("/api", router)

const PORT = process.env.PORT || 8080

try {
    connectDB().then(() => {
    app.listen(PORT, () => {
        console.log('Connected To DB');
        console.log("Server Alive")
    })
})
} catch(err) {
    console.log(err);
}
