require('dotenv').config();
const express = require('express')
const app = express()
const connectDB = require('./config/db')
const noteRoutes = require('./routes/noteRoutes')

connectDB()

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/notes', noteRoutes)

app.get('/', (req, res)=>{
    res.json('hello shahid')
})

const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})