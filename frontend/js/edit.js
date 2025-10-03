import {note, editNote } from './api.js';

const title = document.querySelector('#title')
const content = document.querySelector('#content')
const addbtn = document.querySelector('#addbtn')
const params = new URLSearchParams(window.location.search)
const id = params.get('id')

async function loadDeatails(){
    const Note = await note(id)
    title.value = Note.title
    content.value = Note.content
}

addbtn.addEventListener('click',async(e)=>{
    e.preventDefault()
    
    if(!title.value.trim() || !content.value.trim()) return

    const note = {
        "title" : title.value,
        "content": content.value
    }

    await editNote(note, id)
    title.value =""
    content.value =""
    window.location.href = "index.html";
})

loadDeatails()