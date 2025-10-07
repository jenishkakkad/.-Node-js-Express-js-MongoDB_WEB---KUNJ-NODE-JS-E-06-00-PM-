import React from 'react'
import { useState } from 'react'
import axios from 'axios'

const App = () => {
  let [name, setName] = useState("")
  let [surname, setSurname] = useState("")

  let handleAdd = (() => {
  axios.post("http://localhost:8080/add", {name,surname})
  .then((res) => {
    alert(res.data.message)
  })
  .catch((err) => {
    alert(err)
  })
  })
  
  return (
    <div>
      <input type="text" placeholder='Name' onChange={(e) => setName(e.target.value)} value={name}/>
      <input type="text" placeholder='Surname' onChange={(e) => setSurname(e.target.value)} value={surname}/>
      <button onClick={handleAdd}>Add</button>
    </div>
  )
}

export default App