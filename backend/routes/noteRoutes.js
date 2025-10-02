const express = require('express')
const router = express.Router()
const noteController = require('../controllers/noteController')

router.get('/', noteController.notes)
router.get('/:id', noteController.note)
router.post('/create', noteController.createNote)
router.delete('/delete/:id', noteController.deleteNote)
router.put('/edit/:id', noteController.editNote)

module.exports = router
