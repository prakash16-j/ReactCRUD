import React from 'react'
import Navbar from './Navbar'
import Sidebar from './Sidebar'
import Detail from './Detail'
import { Link, useNavigate } from 'react-router-dom'

const Bootcamp = () => {
   
  return (
    <>
    <Link to='/course'>
    <div className='bg-amber-300 h-50 w-50'>
     this is bootcamp
       
      
    </div>
    <div className='bg-amber-300 h-50 w-50'>
     this is bootcamp
       
      
    </div>
    </Link>
    
    </>
  )
}

export default Bootcamp
