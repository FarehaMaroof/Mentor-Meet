import React, { useState, useContext  } from 'react'
import {assets} from '../assets/assets'
import { NavLink,useNavigate } from 'react-router-dom'
import { IoIosArrowDropdown } from "react-icons/io";
import { CiMenuBurger } from "react-icons/ci";
import { IoMdClose } from "react-icons/io";
import { AppContext } from '../context/AppContext'

const Navbar = () => {
   const navigate=useNavigate();
    const [showMenu,setShowMenu]=useState(false);
    // const [token,setToken]=useState(true)
     const { token, setToken } = useContext(AppContext)

  return (
    <div className='flex items-center justify-between text-sm py-4 mb-5 border-b-2 border-b-gray-400 '>
<img
  src={assets.logo}
  alt="logo"
  className='w-40 md:w-44 cursor-pointer'
  onClick={() => navigate('/')}
/>

      <ul className='hidden md:flex items-start gap-5 font-medium'>
       
        <NavLink to='/' >
          <li className='py-1'>HOME</li>
          <hr className='border-none hidden outline-none h-0.5 bg-blue-500 w-3/5 m-auto'/>
        </NavLink>
        <NavLink to='/teachers'>
          <li className='py-1'>ALL TEACHERS</li>
          <hr className='border-none hidden outline-none h-0.5 bg-blue-500 w-3/5 m-auto'/>
        </NavLink>
        <NavLink to='/about'>
          <li className='py-1'>ABOUT</li>
          <hr className='border-none hidden outline-none h-0.5 bg-blue-500 w-3/5 m-auto'/>
        </NavLink>
        <NavLink to='/contact'>
          <li className='py-1'>CONTACT</li>
          <hr className='border-none hidden outline-none h-0.5 bg-blue-500 w-3/5 m-auto'/>
        </NavLink>
        
      </ul>
      <div className='flex item-center gap-4 '>
     
     {
      token?<div className='flex items-center gap-2 curson-pointer group relative'>
       <img
  src={assets.profile_pic}
  className='w-11 h-11 rounded-full border border-gray-300 object-cover'
/>

        <IoIosArrowDropdown className='w-5'/>
       <div className='absolute top-0 right-0 pt-14 text-base font-medium text-gray-600  z-20 hidden group-hover:block'>
         <div className='min-w-48 bg-stone-100 rounded flex flex-col gap-4 p-4 shadow-lg'>

          <p onClick={()=>navigate('my-profile')} className='hover:text-black cursor-pointer'>My profile</p >
          <p onClick={()=>navigate('my-appointments')} className='hover:text-black cursor-pointer'>Appointment</p >
          {/* <p onClick={()=>setToken(false)} className='hover:text-black cursor-pointer'>Logout</p > */}

          <p
  onClick={() => {
    localStorage.removeItem('token');
    setToken(null);
    navigate('/');
  }}
  className='hover:text-black cursor-pointer'
>
  Logout
</p>

        </div>
       </div>
      </div>
      : <button onClick={()=>navigate('/login')} className='bg-blue-500 text-white px-8 py-3 rounded-full font-light hidden md:block '>
        CREATE ACCOUNT
      </button>
     }
    <CiMenuBurger onClick={() => setShowMenu(true)} className='w-6 md:hidden ' />
     
     

        {/* ---- Mobile Menu ---- */}
        <div className={`md:hidden ${showMenu ? 'fixed w-full' : 'h-0 w-0'} right-0 top-0 bottom-0 z-20 overflow-hidden bg-white transition-all`}>
          <div className='flex items-center justify-between px-5 py-6'>
            <img src={assets.logo} className='w-36' alt="" />
            
            <IoMdClose onClick={() => setShowMenu(false)} className='w-7'/>
          </div>
          <ul className='flex flex-col items-center gap-2 mt-5 px-5 text-lg font-medium'>
            <NavLink onClick={() => setShowMenu(false)} to='/'><p className='px-4 py-2 rounded full inline-block'>HOME</p></NavLink>
            <NavLink onClick={() => setShowMenu(false)} to='/teachers' ><p className='px-4 py-2 rounded full inline-block'>ALL TEACHES</p></NavLink>
            <NavLink onClick={() => setShowMenu(false)} to='/about' ><p className='px-4 py-2 rounded full inline-block'>ABOUT</p></NavLink>
            <NavLink onClick={() => setShowMenu(false)} to='/contact' ><p className='px-4 py-2 rounded full inline-block'>CONTACT</p></NavLink>
          </ul>
        </div>
      </div>

    </div>
  )
}

export default Navbar
