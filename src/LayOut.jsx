import React from 'react'
import { Outlet } from "react-router-dom";
import Navbar from './Componets/Navbar';

const LayOut = () => {
  return (
    <>
    <div className="h-screen bg-zinc-950 overflow-hidden">
  <Navbar />
  <main className="h-[calc(100vh-80px)]">
    <Outlet />
  </main>
</div>
    
    </>
  )
}

export default LayOut