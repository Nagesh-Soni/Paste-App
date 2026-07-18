import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { addPaste, updatePaste, removeAllPaste, removeFromPaste } from "../Fetures/Pasteslice"
import { FaRegEye } from "react-icons/fa";
import { MdEdit } from "react-icons/md";
import { MdDelete } from "react-icons/md";
import { IoIosCopy } from "react-icons/io";
import { IoIosShare } from "react-icons/io";
import toast from "react-hot-toast";
import { useNavigate ,Link } from "react-router-dom";


const Paste = () => {

  const [searchTerm, setSearchTerm] = useState("")
  const navigate = useNavigate();


  const pastes = useSelector((state) => state.Paste.pastes || [])
  console.log(pastes);
  const dispatch = useDispatch()

  const filteredData = pastes.filter((paste) =>
    paste.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  function HandleDelete(pasteId) {
    dispatch(removeFromPaste(pasteId))
  }

  const copyToClipboard = async (content) => {
    try {
      await navigator.clipboard.writeText(content);
      toast.success("Copied to clipboard!");
    } catch (error) {
      toast.error("Failed to copy!");
    }
  };

  // const sharePaste = async(paste) =>{
  //   try {
  //     await navigator.share({
  //       title: paste.title,
  //       text: paste.content,
  //     })
  //   } catch (error) {
  //     console.log(error);
  //   }
  // }

  const sharePaste = async (id) => {
    const url = `${window.location.origin}/paste/${id}`;

    try {
      if (navigator.share) {
        await navigator.share({
          title: "Paste",
          url,
        });
      } else {
        await navigator.clipboard.writeText(url);
        toast.success("Link copied!");
      }
    } catch (error) {
      toast.error("Unable to share");
    }
  };


// const viewPaste = (paste) => {
//   navigate(`/paste/${paste.id}`);
// };




  return (
    <div>
      <input
        type="text"
        placeholder="Enter title..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-full px-4 py-3 mb-4 rounded-lg bg-zinc-800 text-white placeholder-zinc-500 border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition"
      />


      <div className="mt-8 space-y-5">
        {filteredData.length > 0 ? (
          filteredData.map((paste) => (
            <div
              key={paste.id}
              className="relative group bg-zinc-950/60 border border-white/10 rounded-2xl p-5 shadow-lg shadow-cyan-500/5 overflow-hidden hover:border-cyan-400/40 transition-all duration-300 -translate-y-0 group-hover:-translate-y-0.5"
            >

              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

              <h2 className="relative z-10 text-2xl font-semibold text-white">
                {paste.title}
              </h2>


              <p className="mt-3 text-white/80 leading-relaxed line-clamp-3">
                {paste.content}
              </p>



              <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between mt-5 gap-4">
                <p className="text-sm text-zinc-400">
                  {(paste.time).toLocaleString()}
                </p>

                <div className="flex flex-wrap gap-2">
                  <button className="px-4 py-2 rounded-lg bg-cyan-500/90 hover:bg-cyan-500 text-white transition shadow-[0_0_20px_rgba(34,211,238,0.25)] hover:shadow-[0_0_30px_rgba(34,211,238,0.35)]">
                    <Link to={`/paste/${paste.id}`}> <FaRegEye /> </Link>
                  </button>

                  <button className="px-4 py-2 rounded-lg bg-yellow-500/90 hover:bg-yellow-500 text-white transition">
                    <Link to={`/?pasteId=${paste.id}`}> <MdEdit /> </Link>
                  </button>

                  <button className="px-4 py-2 rounded-lg bg-red-500/90 hover:bg-red-500 text-white transition" onClick={() => HandleDelete(paste?.id)}>
                    <MdDelete />
                  </button>

                  <button className="px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-white transition border border-white/10" onClick={() => copyToClipboard(paste.content)}>
                    <IoIosCopy />
                  </button>

                  <button className="px-4 py-2 rounded-lg bg-green-600/90 hover:bg-green-600 text-white transition" onClick={() => sharePaste(paste)}>
                    <IoIosShare />
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center text-zinc-500 mt-10">
            <h2 className="text-2xl">📄 No Paste Found</h2>
            <p className="mt-2">Create a new paste or search with a different title.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Paste