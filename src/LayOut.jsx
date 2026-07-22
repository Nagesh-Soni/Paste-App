import React from 'react'
import { Outlet } from "react-router-dom";
import Navbar from './Componets/Navbar';
const LayOut = () => {
  return (
    <>
    <div className="min-h-screen bg-zinc-950">
  <Navbar />
  <Outlet />
  
</div>
    
    </>
  )
}

export default LayOut