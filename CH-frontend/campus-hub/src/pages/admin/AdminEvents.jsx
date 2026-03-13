import { useEffect, useState } from "react";
import api from "../../services/api";
import { motion } from "framer-motion";

export default function AdminEvents() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    const res = await api.get("/events");
    setEvents(res.data);
  };

  return (
    <div className="max-w-6xl mx-auto py-10">
      <div className="flex justify-between items-center mb-16">
        <motion.h1
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-5xl font-black tracking-tighter text-white"
        >
          ALL <span className="text-[#22D3EE]">EVENTS</span>
        </motion.h1>
        
        <div className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-xs font-mono text-gray-400 uppercase tracking-widest">
          {events.length} Events Total
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {events.map((event, idx) => (
          <motion.div
            key={event.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            whileHover={{ y: -8, backgroundColor: "rgba(255,255,255,0.05)" }}
            className="group relative bg-white/5 backdrop-blur-3xl p-10 rounded-[2.5rem] border border-white/10 shadow-2xl transition-all duration-500 cursor-pointer"
          >
            {/* Dynamic Corner Accent */}
            <div className="absolute top-0 right-0 p-8">
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#22D3EE] bg-[#22D3EE]/10 px-4 py-1.5 rounded-full border border-[#22D3EE]/20">
                {event.category}
              </span>
            </div>

            <h2 className="text-3xl font-black mb-6 text-white group-hover:text-[#22D3EE] transition-colors duration-300">
              {event.title}
            </h2>
            
            <p className="text-gray-400 text-lg leading-relaxed mb-8 line-clamp-3 font-medium">
              {event.description}
            </p>

            <div className="flex items-center justify-between pt-6 border-t border-white/5">
              <div className="flex flex-col">
                <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Scheduled Date</span>
                <span className="text-white font-mono text-lg">{event.eventDate}</span>
              </div>
              
              <motion.div 
                whileHover={{ x: 5 }}
                className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white"
              >
                →
              </motion.div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}