import {notes, deleteNote} from './api.js'

const notesContainer = document.querySelector('.notes-container')
const emptymsg = document.querySelector('.emptymsg')

async function renderNotes(){
  const allnotes = await notes()

  emptymsg.style.display = allnotes.length===0 ? "block" : "none"

  notesContainer.innerHTML = allnotes.reverse().map(note => `
    <div class="note-card">
        <div>
          <h3>${note.title}</h3>
          <div class="note-actions">
            <a href="edit.html?id=${note._id}" class="edit-btn"><i class="fa-solid fa-pen"></i></a>
            <a href="#" data-id="${note._id}" class="delete-btn"><i class="fa-solid fa-trash"></i></a>
          </div>
        </div>

        <p class="note-preview">$${note.content.length > 140 ? note.content.substring(0, 140) + "..." : note.content}</p>
        <a href="show.html?id=${note._id}" class="read-more">Read more..</a>
      </div>
  `).join(''); 

  document.querySelectorAll('.delete-btn').forEach(btn=>{
    btn.addEventListener('click', async ()=>{
      await deleteNote(btn.dataset.id)
      renderNotes();
    })
  })
}

renderNotes()