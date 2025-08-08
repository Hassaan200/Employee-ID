import React from 'react'
import { NavLink } from 'react-router'
import { useState } from 'react'

const Navbar = () => {
  // const [path, setpath] = useState("/");
  // console.log(path);
  // console.log(location.pathname);
  const logOut = () => {
    localStorage.removeItem('isLoggedIn')
    window.location.href = "/"; // Redirect to the SignIn page
  }

  return (
    <>
    {location.pathname !== "/" &&(
    <ul className="flex bg-blue-500 justify-between gap-20 p-1 items-center px-10 text-[14px] text-white">
        <div className='flex gap-5'>
        <NavLink to="/home" className={({isActive})=>
        `${isActive ? 'text-black' : 'text-white'} hover:scale-110 transition-all duration-300`}>Home</NavLink>
        <NavLink to="/about" className={({isActive})=>
        `${isActive ? 'text-black' : 'text-white'} hover:scale-110 transition-all duration-300`}>About</NavLink>
        <NavLink to="/contact" className={({isActive})=>
        `${isActive ? 'text-black' : 'text-white'} hover:scale-110 transition-all duration-300`}>Contact</NavLink>

        </div>
        <div className='flex'>
            <button className='bg-white text-black py-0.5 px-2 rounded-xl cursor-pointer hover:bg-gray-300 transition-all duration-200 text-[12px]' onClick={logOut}>LogOut</button>
        </div>
    </ul>

    )}
    

    </>
  )
}

export default Navbar