import React from 'react'
import { Link } from 'react-router-dom'

function NavBar() {
  return (
    <div>
      <div className='bg-amber-50 p-4 mt-4'>
        <img src="/img1.svg" alt="" />
        <p className='-mt-10 ml-31 text-blue-900 font-semibold'>GOLDEN GOOSE <br />TOUR ORGNIZER</p>
        <div className='flex justify-around -mt-10 ml-100'>
        <img src="/img2.svg" alt="" />
        <h1>English</h1>
        <Link to="/Home">Home</Link>
        <h3>About us</h3>
        <h4>Support</h4>
        <img src="/img3.svg" alt="" />
         <button className='bg-blue-900 rounded-4xl hover:bg-white '>Login Register</button>
        </div>


      </div>

      
    </div>
  )
}

export default NavBar
