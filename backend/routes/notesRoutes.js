const {getAllNotes, createAllNotes, putAllNotes, deleteAllNotes, getNotesByID} = require('../controllers/notesController') 
const express = require('express')
const router = express.Router()


router.get('/', getAllNotes)

router.get('/:id', getNotesByID)

router.post('/', createAllNotes)

router.put('/:id', putAllNotes)

router.delete('/:id', deleteAllNotes)


module.exports = router;