import { useParams, Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { IoIosCopy } from "react-icons/io";
import { MdEdit } from "react-icons/md";
import { FaArrowLeft } from "react-icons/fa";
import toast from "react-hot-toast";

const PasteDetails = () => {
  const { id } = useParams();

  const pastes = useSelector((state) => state.Paste.pastes);

  const paste = pastes.find(
    (item) => String(item.id) === String(id)
  );

  if (!paste) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center text-white">
        <h1 className="text-3xl font-bold">❌ Paste Not Found</h1>
      </div>
    );
  }

  const copyPaste = async () => {
    await navigator.clipboard.writeText(paste.content);
    toast.success("Copied to Clipboard");
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white px-5 py-10">
      <div className="max-w-4xl mx-auto relative bg-zinc-950/60 border border-white/10 rounded-2xl shadow-lg shadow-cyan-500/5 overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-transparent" />

        {/* Header */}
        <div className="relative z-10 flex justify-between items-center p-6 border-b border-white/10">
          <h1 className="text-3xl font-bold text-white">{paste.title}</h1>


          <div className="flex gap-3">
            <Link
              to={`/?pasteId=${paste.id}`}
              className="bg-yellow-500/90 hover:bg-yellow-500 px-4 py-2 rounded-lg transition"
            >
              <MdEdit size={22} />
            </Link>

            <button
              onClick={copyPaste}
              className="bg-cyan-500/90 hover:bg-cyan-500 px-4 py-2 rounded-lg transition shadow-[0_0_20px_rgba(34,211,238,0.25)] hover:shadow-[0_0_30px_rgba(34,211,238,0.35)]"
            >
              <IoIosCopy size={22} />
            </button>
          </div>
        </div>

        {/* Date */}
        <div className="relative z-10 px-6 py-3 text-zinc-400 text-sm border-b border-white/10">
          {paste.time}
        </div>


        {/* Content */}
        <div className="relative z-10 p-6">
          <pre className="whitespace-pre-wrap break-words leading-8 text-lg text-white/85">

            {paste.content}
          </pre>
        </div>

        {/* Footer */}
        <div className="relative z-10 border-t border-white/10 p-5 flex justify-between">
          <Link
            to="/paste"
            className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300"
          >
            <FaArrowLeft />
            Back
          </Link>

        </div>
      </div>
    </div>
  );
};

export default PasteDetails;