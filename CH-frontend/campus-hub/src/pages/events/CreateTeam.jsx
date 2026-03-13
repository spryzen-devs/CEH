import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../services/api";
import { motion } from "framer-motion";

export default function CreateTeam() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [name, setName] = useState("");

  const createTeam = async (e) => {
    e.preventDefault();
    try {
      await api.post(`/teams/create/${id}?name=${name}`);
      navigate(`/student/event/${id}`);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="max-w-2xl mx-auto py-12">
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-5xl font-black mb-12 tracking-tighter text-white"
      >
        CREATE <span className="text-[#A78BFA]">TEAM</span>
      </motion.h1>

      <motion.form
        onSubmit={createTeam}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white/5 backdrop-blur-2xl p-10 rounded-[2rem] border border-white/10 flex flex-col gap-6"
      >
        <input
          type="text"
          placeholder="Team Name"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="p-4 rounded-xl bg-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#A78BFA] transition"
        />

        <motion.button
          whileHover={{ scale: 1.05 }}
          type="submit"
          className="w-full py-4 rounded-2xl font-black uppercase tracking-widest text-sm bg-gradient-to-r from-[#A78BFA] to-[#22D3EE] text-black"
        >
          Create Team 🚀
        </motion.button>
      </motion.form>
    </div>
  );
}