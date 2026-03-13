import { useEffect, useState } from "react";
import api from "../../services/api";
import { motion } from "framer-motion";

export default function StudentMyEvents() {
  const [events, setEvents] = useState([]);

  useEffect(() => { fetchMyEvents(); }, []);

  const fetchMyEvents = async () => {
    const res = await api.get("/events/my");
    setEvents(res.data);
  };

  const handleUnregister = async (id) => {
    await api.post(`/events/unregister/${id}`);
    setEvents(prev => prev.filter(e => e.id !== id));
  };

  const getTimeLeft = (date) => {
    const diff = new Date(date) - new Date();
    if (diff <= 0) return "EVENT STARTED";
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    return `${days}D LEFT`;
  };

  return (
    <div className="max-w-6xl mx-auto py-10">
      <motion.h1 className="text-5xl font-black mb-12 tracking-tighter text-white">
        MY <span className="text-pink-500">SCHEDULE</span>
      </motion.h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {events.map(event => (
          <motion.div
            key={event.id}
            whileHover={{ y: -5 }}
            className="bg-white/5 p-10 rounded-[2.5rem] border border-white/10 flex flex-col justify-between"
          >
            <div>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl font-black text-white">{event.title}</h2>
                <span className="text-pink-500 font-black text-xs tracking-widest bg-pink-500/10 px-4 py-1.5 rounded-full border border-pink-500/20">
                  {getTimeLeft(event.eventDate)}
                </span>
              </div>
              <p className="text-gray-400 text-lg mb-6">{event.description}</p>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              onClick={() => handleUnregister(event.id)}
              className="w-full py-4 bg-red-500/10 border border-red-500/30 rounded-2xl font-black text-red-400 uppercase tracking-widest text-xs hover:bg-red-500 hover:text-white transition-all"
            >
              ❌ Cancel Registration
            </motion.button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}