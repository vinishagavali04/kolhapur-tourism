const express = require('express')
const app = express()
const mongoose = require('mongoose')
const places = require('./places')
const cors = require('cors')

require('dotenv').config()



const port = process.env.PORT || 4000;


mongoose.connect('mongodb://localhost:27017/placelist')
    .then(() => { console.log("datanbase connected") })
    .catch((error) => { console.log(error) })

app.use(cors())

app.use(express.json())

app.get('/',async (req, res) => {
    try {
        const placeses = await places.find()
        res.status(200).json({ message: placeses })
    } catch (error) {
        res.status(500).json({ message: error })
    }
})

app.get('/:id',async (req, res) => {
    
    const {id} =req.params
    try {
        const placeses = await places.findById(id)
        res.status(200).json({ message: placeses })
    } catch (error) {
        res.status(500).json({ message: error })
    }
})

app.post('/add',async (req, res) => {

    const { name, information, image } = req.body
    try {
        const placeses = await places.create({ name, information, image })

        res.status(201).json({ message: "your info add successfully into database" });
    } catch (error) {

        res.status(500).json({ message: error })
    }
})

app.put('/update/:id', async (req, res) => {
    const { name, information, image } = req.body
    const { id } = req.params
    try {
        const placeses = await places.findByIdAndUpdate(id,{ name, information, image })
        console.log(placeses,"hello")
        res.status(200).json({ message: "your place is updated" })
    } catch (error) {
        res.status(500).json({ message: error })
    }
})


app.delete('/delete/:id', async (req, res) => {
    const {id} = req.params

    try {
        const placeses = await places.findByIdAndDelete(id)

        res.status(200).json({ message: "deleted successfully" })
    } catch (error) {
        req.status(500).json({ message: error })
    }
})


app.listen(port, () => {
    console.log(`your app is running at ${port}`)
})