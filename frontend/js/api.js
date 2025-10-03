const BASE_URL = "http://localhost:3000/api/notes";

export const notes = async () => {
  const res = await fetch(BASE_URL)
  return res.json()
}

export const note = async (id) => {
  const res = await fetch(`${BASE_URL}/${id}`)
  return res.json()
}

export const createNote = async (note) => {
  const res = await fetch(`${BASE_URL}/create`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(note)
  })
  return res.json();
}

export const deleteNote = async(id)=>{
  const res = await fetch(`${BASE_URL}/delete/${id}`, {method: 'DELETE',})
  return res.json();
}

export const editNote = async (note,id) => {
  const res = await fetch(`${BASE_URL}/edit/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(note)
  })
  return res.json();
}
