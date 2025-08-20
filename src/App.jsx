import { useEffect, useState } from 'react'
import './App.css'
import Header from './Components/Header'
import NoteInput from './Components/NoteInput';
import NoteList from './Components/NoteList'
import { v4 as uuid } from 'uuid';



const App = () => {
  const [inputText, setInputText] = useState("");
  const [notes, setNotes] = useState([]);

  const [edit, setEdit] = useState(null)

  const submitHandler = () => {
    if (!inputText.trim()) {
      return; // stop here if input is empty
    }
    if (edit) {
      setNotes((prevNotes) =>
        prevNotes.map((note) =>
          note.id === edit ? { ...note, text: inputText } : note
        ))
      setInputText("");
      setEdit(null)

    } else {
      setNotes((prevNotes) => [
        ...prevNotes, {
          id: uuid(),
          text: inputText
        }
      ])
    }
    setInputText("")
  }

  // Edite Note
  const editHandler = (id) => {
    const editNote = notes.find((note) => note.id === id);
    setInputText(editNote.text);
    setEdit(id)
  }


  //Delete Note
  const deleteHandler = (id) => {
    setNotes((prevNotes) => prevNotes.filter((note) => note.id !== id))
  }

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("Notes"))
    console.log("Loaded notes from localStorage:", saved);
    if (saved && saved.length > 0) {
      setNotes(saved)
    }
  }, [])

  useEffect(() => {
    console.log("Saving notes to localStorage:", notes);
    window.localStorage.setItem("Notes", JSON.stringify(notes))
  }, [notes])

  return (
    <>
      <div className="main">
        <Header />
        <NoteInput inputText={inputText} setInputText={setInputText} submitHandler={submitHandler} />
        <NoteList notes={notes} deleteHandler={deleteHandler} editHandler={editHandler} />

      </div>
    </>
  )
}

export default App
