import { createNote } from './api.js';

const title = document.querySelector('#title')
const content = document.querySelector('#content')
const addbtn = document.querySelector('#addbtn')

addbtn.addEventListener('click',async(e)=>{
    e.preventDefault()
    
    if(!title.value.trim() || !content.value.trim()) return

    const note = {
        "title" : title.value,
        "content": content.value
    }

    await createNote(note)
    title.value =""
    content.value =""
    window.location.href = "index.html";
})