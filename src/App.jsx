import { useState } from 'react'
import { Routes, Route } from "react-router-dom";
import './App.css'
import Home from './Componets/Home';
import Paste from './Componets/Paste';
import PasteDetails from './Componets/PasteDetails';
import LayOut from './LayOut';



function App() {
  return (
    

    <>
   <Routes>
      <Route path="/" element={<LayOut />}>
         <Route index element={<Home />} />
         <Route path="/paste" element={<Paste />} />
         <Route path="/paste/:id" element={<PasteDetails />} />
  </Route>
</Routes>
    
      {/* <div className='flex : justify-center m-auto' >
         <div className='w-50 h-50 bg-amber-900' >
        
      </div>
        
      </div> */}
    </>
  )
}

export default App
