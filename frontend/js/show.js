import { note, deleteNote } from './api.js';

const notecard = document.querySelector('.note-detail')
const params = new URLSearchParams(window.location.search)
const id = params.get('id')

async function loadNote() {
  const Note = await note(id)

  notecard.innerHTML = ` <p class="note-date">
        <i class="fa-regular fa-calendar"></i>
        Created on: ${new Date(Note.createdAt).toLocaleString()}
      </p>
      <div>
        <h2>${Note.title}</h2>
        <div class="note-actions">
          <a href="edit.html?id=${Note._id}"><i class="fa-solid fa-pen"></i></a>
          <a class="del" ><i class="fa-solid fa-trash"></i> </a>
        </div>
      </div>
      <p class="note-content">${Note.content}</p>`

    document.querySelector('.del').addEventListener('click', async () => {
    await deleteNote(Note._id)
    window.location.href = "index.html";
  })
}

loadNote()
