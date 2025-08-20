import React, { useState } from 'react'
import './NoteInput.css'
// import { v4 as uuid } from 'uuid'

const NoteInput = ({ inputText, setInputText, submitHandler }) => {

  const handleChange = (e) =>{
        setInputText(e.target.value);
      }

  return (
    <div className='input-area'>
      <input type="text"
        value={inputText}
        placeholder='Typing....'
        onChange={handleChange}
      />
      <button className='save_note' onClick={submitHandler}>
        {inputText ? "Update Note" : "Add Note"}</button>
    </div>
  )
}

export default NoteInput