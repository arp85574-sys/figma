import React from 'react'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Home from './Pages/Home'
import NavBar from './Components/NavBar'
import Signup from './Pages/Signup'




export default function App() {
  return (
    <div>
      <NavBar/>
      
       <Routes>
      <Route path='/Home'element={<Home/>}/>
      <Route path='/signup'element={<Signup/>}/>
      
     
      </Routes>
    </div>
  )
}

