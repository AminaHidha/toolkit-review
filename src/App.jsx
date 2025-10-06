import React from 'react'
import InputBox from './features/inputBox'
import DisplayData from './features/Displaydata'
import {  Route, Routes } from 'react-router-dom'

function App() {
  return (
    <div>
      <Routes>
        <Route path='/' element={<InputBox/>}/>
         <Route path='/displaydata' element={<DisplayData/>}/>
      {/* <InputBox/>
      <DisplayData/> */}
      </Routes>
    </div>
  )
}

export default App
