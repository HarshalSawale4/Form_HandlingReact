import React from 'react'
import './App.css'
import { useState } from 'react'
const App = () => {

  const [title, settitle] = useState('')
  return (
    <div>
      <form onSubmit={(e) => {
          e.preventDefault();
          console.log("Form Submited"+" "+title)
          settitle(" ")
      }}>
      <input type="text" value={title} placeholder='enter name'
      onChange={(e) => {
        settitle(e.target.value);
      }} />
      <button>Submit</button>
      </form>
    </div>
  )
}

export default App