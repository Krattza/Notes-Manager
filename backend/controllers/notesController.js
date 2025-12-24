const Note = require("../models/Note.js");

const getAllNotes = async (req, res) => {
  try {
    const notes = await Note.find();
    res.status(200).json(notes);
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });

    console.log("Error:- ", error);
  }
};

const getNotesByID = async (req, res) => {
    try {
        const note = await Note.findById(req.params.id)
        if(!note) {
            res.status(404).json({message:'No such note exist'})

        } else {
            res.status(200).json({message: note})
        }
        
    } catch(error) {
        console.log('Error', error)
        res.status(500).json({message:'Internal Server Error'})
    }
}

const createAllNotes = async (req, res) => {
  try {
    const { title, content } = req.body;
    const newNote = new Note({ title, content });

    const savedNote = await newNote.save();
    res
      .status(201)
      .json({ message: `${savedNote.title + " " + savedNote.content}` });
  } catch (error) {
    res.status(500).json({ messsage: "Internal Server Error" });
  }
};

const putAllNotes = async (req, res) => {
  try {
    const { title, content } = req.body;
    const updatedNote = await Note.findByIdAndUpdate(req.params.id, { title, content });
    if(!updatedNote) {
        return res.status(404).json({message:'No Note found with that id'})
    }
    res.status(200).json({ message: "Note updated successfully" });
  } catch (error) {
    console.error("Error in updateNote controller", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

const deleteAllNotes = async (req, res) => {
  try {
    const deletedNote = await Note.findByIdAndDelete(req.params.id)
    res.status(200).json({message: deletedNote.title + ' ' + deletedNote.content})
  } catch(e) {
    console.error('Error: ', e)
    res.status(500).json({message: 'Internal Server Error'})
  }
};

module.exports = { getAllNotes, createAllNotes, putAllNotes, deleteAllNotes, getNotesByID };
