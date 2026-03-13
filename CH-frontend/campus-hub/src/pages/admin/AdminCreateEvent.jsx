import { useState } from "react";
import api from "../../services/api";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function AdminCreateEvent() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");
  const [capacity, setCapacity] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await api.post("/events/admin", {
        title,
        description,
        category,
        date,
        capacity: Number(capacity),
      });
      navigate("/admin/events");
    } catch {
      setError("Failed to create event");
    }
  };

  // Shared class for inputs
  const inputClass = "w-full p-5 text-lg rounded-2xl bg-white/5 border border-white/10 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#A78BFA] focus:bg-white/10 transition-all duration-300";

  return (
    <div className="max-w-4xl mx-auto py-10">
      <motion.h1
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="text-5xl font-black mb-12 tracking-tighter text-white"
      >
        CREATE <span className="text-[#A78BFA]">MAIN EVENT</span>
      </motion.h1>

      {error && (
        <p className="text-red-400 mb-6 font-mono bg-red-500/10 p-4 rounded-xl border border-red-500/20">
          ⚠️ {error}
        </p>
      )}

      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="backdrop-blur-2xl bg-black/40 p-12 rounded-[2rem] border border-white/10 flex flex-col gap-6 shadow-2xl relative overflow-hidden"
      >
        {/* Subtle background glow */}
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-[#A78BFA]/10 blur-[100px] pointer-events-none" />

        <div className="space-y-2">
          <label className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 ml-2">Event Title</label>
          <input
            type="text"
            placeholder="e.g. Annual Tech Symposium"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            className={inputClass}
          />
        </div>

        <div className="space-y-2">
          <label className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 ml-2">Description</label>
          <textarea
            placeholder="What is this event about?"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            className={`${inputClass} min-h-[150px] resize-none`}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 ml-2">Category</label>
            <select 
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
              className={inputClass}
            >
              <option value="" className="bg-[#030014]">Select Category</option>
              <option value="Technical" className="bg-[#030014]">Technical</option>
              <option value="Cultural" className="bg-[#030014]">Cultural</option>
              <option value="Sports" className="bg-[#030014]">Sports</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 ml-2">Event Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
              className={inputClass}
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 ml-2">Capacity</label>
          <input
            type="number"
            placeholder="Max participants"
            value={capacity}
            onChange={(e) => setCapacity(e.target.value)}
            required
            min="1"
            className={inputClass}
          />
        </div>

        <motion.button
          type="submit"
          whileHover={{ scale: 1.02, boxShadow: "0 0 30px rgba(167, 139, 250, 0.3)" }}
          whileTap={{ scale: 0.98 }}
          className="bg-gradient-to-r from-[#A78BFA] to-[#22D3EE] py-5 rounded-2xl font-black text-black text-xl uppercase tracking-widest mt-4 shadow-xl transition-all duration-300"
        >
           Launch Event
        </motion.button>
      </motion.form>
    </div>
  );
}