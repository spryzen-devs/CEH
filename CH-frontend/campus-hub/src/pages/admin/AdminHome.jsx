import { useEffect, useState } from "react";
import api from "../../services/api";
import { motion } from "framer-motion";

export default function AdminHome() {
  const [events, setEvents] = useState([]);

  useEffect(() => { fetchEvents(); }, []);
  const fetchEvents = async () => {
    const res = await api.get("/events");
    setEvents(res.data);
  };

  const stats = [
    { label: "Total Events", value: events.length, color: "#A78BFA" },
    { label: "Main Events", value: events.filter(e => !e.miniEvent).length, color: "#22D3EE" },
    { label: "Mini Events", value: events.filter(e => e.miniEvent).length, color: "#F0ABFC" },
  ];

  return (
    <div className="max-w-6xl mx-auto">
      <motion.h1 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl font-black mb-12 tracking-tight"
      >
        Welcome back, <span className="text-[#A78BFA]">Admin</span>
      </motion.h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        {stats.map((stat, idx) => (
          <motion.div
            key={idx}
            whileHover={{ y: -5 }}
            className="relative p-8 rounded-3xl bg-white/5 border border-white/10 overflow-hidden group"
          >
            {/* Subtle glow effect behind numbers */}
            <div className="absolute -right-4 -top-4 w-24 h-24 blur-3xl opacity-20" style={{ background: stat.color }} />
            
            <h2 className="text-gray-400 font-bold uppercase tracking-widest text-sm">{stat.label}</h2>
            <p className="text-6xl font-black mt-4" style={{ color: stat.color }}>{stat.value}</p>
          </motion.div>
        ))}
      </div>

      <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
        <span className="w-8 h-[2px] bg-[#22D3EE]" /> Recent Activity
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {events.slice(0, 4).map(event => (
          <motion.div
            key={event.id}
            whileHover={{ backgroundColor: "rgba(255,255,255,0.08)" }}
            className="p-6 rounded-2xl bg-white/5 border border-white/5 transition-colors cursor-pointer"
          >
            <h3 className="text-xl font-bold text-white">{event.title}</h3>
            <div className="flex justify-between items-center mt-4">
               <span className="text-xs font-mono px-3 py-1 rounded-full bg-[#A78BFA]/20 text-[#A78BFA] border border-[#A78BFA]/30">
                {event.category}
               </span>
               <span className="text-gray-500 text-sm font-mono">{event.eventDate}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}