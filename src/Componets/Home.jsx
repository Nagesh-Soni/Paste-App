import React, { useState ,useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addPaste, updatePaste, removeAllPaste, removeFromPaste  } from "../Fetures/Pasteslice";
import toast from "react-hot-toast";


const Home = () => {
  const [title, setTitle] = useState("");
  const  [value , setValue] = useState("")
  const [searchParams , setSearchParams] = useSearchParams()
  const pasteId = searchParams.get("pasteId")
  const allPaste = useSelector((state) => state.Paste?.pastes || []);
  console.log(pasteId);

 useEffect(() => {
  if (pasteId) {
    const paste = allPaste.find(
      (p) => String(p.id) === String(pasteId)
    );

    if (paste) {
      setTitle(paste.title);
      setValue(paste.content);
    }
  }
}, [pasteId ]);
  

  const dispatch = useDispatch();
  function createValue(params) {

     if (!title.trim() || !value.trim()) {
    toast.error("Please fill both Title and Content!");
    return;
  }

    const paste ={
        id : pasteId || Date.now() , 
        time: new Date().toLocaleString(),
        title : title , 
        content : value
    }
   if (pasteId) {
    //update 
    dispatch(updatePaste(paste))
   }
   else{
    //creation
    dispatch(addPaste(paste));
   }

    // after creation or update 
    setTitle("")
    setValue("")
    setSearchParams({})
  }

  return (
    <div className="h-screen  bg-zinc-950 flex items-center justify-center px-4">
      <div className="w-full max-w-3xl bg-zinc-900 border border-zinc-800 rounded-xl p-6 shadow-lg">
        <h1 className="text-3xl font-bold text-white mb-6">
           { pasteId ? "Update the Paste" : "Create a new Paste"}
        </h1>

        {/* Title Input */}
        <input
          type="text"
          placeholder="Enter title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full px-4 py-3 mb-4 rounded-lg bg-zinc-800 text-white placeholder-zinc-500 border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition"
        />

        {/* Paste Content */}
        <textarea
          placeholder="Write your paste here..."
          value={value}
          rows={14}
          className="w-full px-4 py-3 rounded-lg bg-zinc-800 text-white placeholder-zinc-500 border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-cyan-500 resize-none transition"
          onChange={(e)=> setValue(e.target.value)}
        ></textarea>

        {/* Button */}
        <div className="flex justify-end mt-5">
          <button className="px-6 py-2 bg-cyan-500 hover:bg-cyan-600 text-white font-medium rounded-lg transition duration-300"
          // onClick={pasteId ? updateVlaue : createValue }>
          onClick={createValue}
          >
           { pasteId ? "Update Paste" : "Create Paste"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;