import { useState } from 'react'
import './App.css'
import { Router, Routes, Route } from 'react-router-dom'
import Home from './Components/Home/Home'
import About from './Components/About/About'
import Contact from './Components/Contact/Contact'
import Navbar from './Components/Navbar/Navbar'
import SignIn from './Components/SignIn/SignIn'
import ProtectedRoute from './Components/Route/ProtectedRoute'
import { useLocation } from 'react-router-dom'


function App() {
  // console.log(location.pathname)
  const location = useLocation();
  const showNavbar = location.pathname !== "/";
  console.log(localStorage.getItem("isLoggedIn"))

  // this is for expiring sign in session 

  // if(localStorage.getItem("isLoggedIn")){
  //   setTimeout(() => {
  //     localStorage.removeItem("isLoggedIn");
  //     alert("Session expired!")
  //     window.location.href = "/"
     
  //   }, 300000);
  // }


  return (
    <>
    {showNavbar && <Navbar/> }
    
     <Routes>
      {/* this is a public route */}
      <Route path="/" element={<SignIn/>}/>
  
      {/* These are private routes */}

      <Route path="/home" element={
        <ProtectedRoute>
          <Home/>
        </ProtectedRoute>
        }/>
      <Route path="/about" element={
        <ProtectedRoute>
          <About/>
        </ProtectedRoute>
        }/>
      <Route path="/contact" element={
        <ProtectedRoute>
          <Contact/>
        </ProtectedRoute>
        }/>
      
     </Routes>

    </>
  )
}

export default App
