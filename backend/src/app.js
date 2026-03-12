/**
 * server ko create
 * 
 */



const express = require("express")
const noteModel = require("./model/note.model")

const app = express()
app.use(express.json)

/**
 * -post /api/notes
 * -create new note and save data in  mongoDB
 * -req.body ={title,description}
 */
app.post('/api/notes',(req, res) =>{
    const { title,description } = req.body
})

module.exports = app