const Note = require('../models/noteModel')

exports.notes = async (req, res) => {
    try {
        const notes = await Note.find()
        res.json(notes)
    } catch (error) {
        res.status(500).json({ message: "Error deleting note", error: error.message });
    }
}

exports.note = async (req, res) => {
    try {
        const {id} = req.params
        const note = await Note.findById(id)
        res.json(note)
    } catch (error) {
        res.status(500).json({ message: "Error deleting note", error: error.message });
    }
}

exports.createNote = async (req, res) => {
    try {
        const { title, content } = req.body

        const note = await Note.create({
            title,
            content
        })

        res.json(note)
    } catch (error) {
        res.status(500).json({ message: "Error deleting note", error: error.message });
    }
}

exports.deleteNote = async (req, res) => {
    try {
        const { id } = req.params
        await Note.findByIdAndDelete(id)
        res.json("successfully deleted")
    } catch (error) {
        res.status(500).json({ message: "Error deleting note", error: error.message });
    }
}

exports.editNote = async (req, res) => {
    try {
        const { id } = req.params
        const { title, content } = req.body
        const newnote = await Note.findByIdAndUpdate(id, {
            title,
            content
        },{new: true})
        res.json(newnote)
    } catch (error) {
        res.status(500).json({ message: "Error deleting note", error: error.message });
    }
}