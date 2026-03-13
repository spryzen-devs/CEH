import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function Topbar() {
  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="h-20 bg-black/20 backdrop-blur-md flex justify-between items-center px-10 border-b border-white/10"
    >
      <h1 className="text-xl font-black tracking-widest text-white">
        CAMPUS <span className="text-[#22D3EE]">ENGAGEMENT</span> HUB
      </h1>

      <motion.button
        whileHover={{ scale: 1.05, boxShadow: "0 0 15px rgba(248, 113, 113, 0.4)" }}
        whileTap={{ scale: 0.95 }}
        onClick={() => { logout(); navigate("/"); }}
        className="bg-red-500/10 border border-red-500/50 px-6 py-2 rounded-full font-bold text-red-400 hover:bg-red-500 hover:text-white transition-all"
      >
        LOGOUT
      </motion.button>
    </motion.div>
  );
}