import { useEffect, useState } from "react";
import api from "../../services/api";
import { motion } from "framer-motion";

export default function StudentHome() {
  const [events, setEvents] = useState([]);
  const [registered, setRegistered] = useState([]);
  const [engagement, setEngagement] = useState(0);

  useEffect(() => { fetchAll(); }, []);

  const fetchAll = async () => {
    try {
      const [eventsRes, myRes, userRes] = await Promise.all([
        api.get("/events"),
        api.get("/events/my"),
        api.get("/events/me"),
      ]);
      setEvents(eventsRes.data);
      setRegistered(myRes.data);
      setEngagement(userRes.data.engagementScore);
    } catch (err) { console.error(err); }
  };

  const stats = [
    { label: "Available Events", value: events.length, color: "#22D3EE" },
    { label: "My Registrations", value: registered.length, color: "#A78BFA" },
    { label: "Engagement Score", value: engagement, color: "#F472B6" },
  ];

  return (
    <div className="max-w-6xl mx-auto py-10">
      <motion.h1 
        initial={{ opacity: 0, x: -20 }} 
        animate={{ opacity: 1, x: 0 }}
        className="text-5xl font-black mb-12 tracking-tighter text-white"
      >
        STUDENT <span className="text-[#22D3EE]">DASHBOARD</span>
      </motion.h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        {stats.map((card, idx) => (
          <motion.div
            key={idx}
            whileHover={{ y: -5 }}
            className="bg-white/5 border border-white/10 p-10 rounded-[2.5rem] text-center relative overflow-hidden group"
          >
            <div className="absolute -right-4 -top-4 w-24 h-24 blur-3xl opacity-20" style={{ background: card.color }} />
            <h2 className="text-gray-400 font-bold uppercase tracking-widest text-xs">{card.label}</h2>
            <p className="text-6xl font-black mt-4" style={{ color: card.color }}>{card.value}</p>
          </motion.div>
        ))}
      </div>

      <h2 className="text-2xl font-black mb-8 text-white flex items-center gap-3">
        <span className="w-8 h-[2px] bg-[#22D3EE]" /> UPCOMING OPPORTUNITIES
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {events.slice(0, 4).map(event => (
          <motion.div
            key={event.id}
            whileHover={{ backgroundColor: "rgba(255,255,255,0.05)" }}
            className="p-8 rounded-3xl bg-white/5 border border-white/5 transition-all"
          >
            <h3 className="text-2xl font-bold text-white mb-2">{event.title}</h3>
            <p className="text-gray-400 font-mono text-sm uppercase tracking-wider">
              {event.category} • {event.eventDate}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}