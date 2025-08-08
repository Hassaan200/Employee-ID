import React from 'react'
import Navbar from '../Navbar/Navbar'
import { useState } from 'react'



const Home = () => {
  const [errors, seterrors] = useState({})
   const [name, setname] = useState("")
   const [employee, setemployee] = useState("")
   const [id, setid] = useState("")
  return (
    <>
    <div className='flex flex-col border-1 bg-gray-600 w-80  p-5 px-20 items-center mt-5 mx-auto text-white rounded-xl'>
      <h1 className=' text-2xl font-semibold'>Form</h1>
      <form action="">
       <div className=' text-left mt-4'>
        <label htmlFor="name">
          Your Name:
        </label>
        <input 
        id='name'
        required
        value={name}
       onChange={(e)=> setname(e.target.value)}
        type="text"
        className={`w-full px-3 py-1 bg-white/5 border rounded-xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200 ${
                  errors.username ? 'border-red-400' : 'border-white/20 hover:border-white/30'
                }`} />
       </div>
       <div className=' text-left mt-4'>
        <label htmlFor="name">
          Employee Name:
        </label>
        <input 
        id='employee'
        required
        value={employee}
        onChange={(e)=> setemployee(e.target.value)}
        type="text"
        className={`w-full px-3 py-1 bg-white/5 border rounded-xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200 ${
                  errors.username ? 'border-red-400' : 'border-white/20 hover:border-white/30'
                }`} />
       </div>
       <div className=' text-left mt-4'>
        <label htmlFor="name">
          Employee ID:
        </label>
        <input 
        id='id'
        required
        value={id}
        onChange={(e)=> setid(e.target.value)}
        type="text"
        className={`w-full px-3 py-1 bg-white/5 border rounded-xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200 ${
                  errors.username ? 'border-red-400' : 'border-white/20 hover:border-white/30'
                }`} />
       </div>
      </form>
    </div>
    </>
  )
}

export default Home