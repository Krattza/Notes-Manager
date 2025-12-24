// Capoitalize the first letter of all models

// title description, creted at date

const mongoose = require('mongoose')

// 1- Create a schema

// 2- Model based on that schmea

const noteSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    }, 

    content: {
        type: String,
        required: true
    },
},
{timestamps: true} // createdAt and updated At
)

const Note = mongoose.model('Note', noteSchema)

module.exports = Note