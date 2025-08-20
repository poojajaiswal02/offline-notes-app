import React from 'react'
import './NoteList.css';

const NoteList = ({ notes, deleteHandler, editHandler}) => {
  if (!notes.length) return <p style={{ color: "red" }}>No Note Yet. Please Add you Not</p>

  return (
    <div className="noteData">
      {
        notes.map((note) => (
          <div className='noteItem' key={note.id}>
            <div className='noteContent'>{note.text}</div>
            <div className="updateButton">
              <button className='edit' onClick={()=> editHandler(note.id)}>Edit</button>
              <button className='delete' onClick={() => deleteHandler(note.id)}>Delete</button>
            </div>
          </div>
        )
        )
      }
    </div>
  )
}

export default NoteList