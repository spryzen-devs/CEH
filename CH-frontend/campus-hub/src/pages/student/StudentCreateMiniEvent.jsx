import { useState } from "react";
import api from "../../services/api";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function StudentCreateMiniEvent() {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");
  const [capacity, setCapacity] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/events/mini", { title, description, category, date, capacity: Number(capacity) });
      navigate("/student/events");
    } catch { alert("Failed to create mini event"); }
  };

  const inputClass = "w-full p-5 rounded-2xl bg-white/5 border border-white/10 text-white placeholder:text-gray-600 focus:ring-2 focus:ring-[#22D3EE] outline-none transition-all";

  return (
    <div className="max-w-4xl mx-auto py-10">
      <motion.h1 className="text-5xl font-black mb-12 tracking-tighter text-white uppercase">
        Create <span className="text-[#22D3EE]">Mini Event</span>
      </motion.h1>

      <form onSubmit={handleSubmit} className="bg-black/40 backdrop-blur-3xl p-12 rounded-[2.5rem] border border-white/10 flex flex-col gap-6 shadow-2xl">
        <input type="text" placeholder="EVENT TITLE" value={title} onChange={(e) => setTitle(e.target.value)} required className={inputClass} />
        <textarea placeholder="DETAILED DESCRIPTION" value={description} onChange={(e) => setDescription(e.target.value)} required className={`${inputClass} min-h-[120px]`} />
        
        <div className="grid grid-cols-2 gap-6">
          <input type="text" placeholder="CATEGORY" value={category} onChange={(e) => setCategory(e.target.value)} required className={inputClass} />
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required className={inputClass} />
        </div>

        <input type="number" placeholder="CAPACITY" value={capacity} onChange={(e) => setCapacity(e.target.value)} required className={inputClass} />

        <motion.button
          whileHover={{ scale: 1.02, boxShadow: "0 0 20px rgba(34, 211, 238, 0.3)" }}
          type="submit"
          className="bg-gradient-to-r from-[#22D3EE] to-[#A78BFA] py-5 rounded-2xl font-black text-black uppercase tracking-widest mt-4"
        >
           PROPOSE EVENT
        </motion.button>
      </form>
    </div>
  );
}