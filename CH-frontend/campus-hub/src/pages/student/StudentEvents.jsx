import { useEffect, useState } from "react";
import api from "../../services/api";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function StudentEvents() {
  const navigate = useNavigate();
  const [events, setEvents] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    try {
      const [eventsRes, myRes, userRes] = await Promise.all([
        api.get("/events"),
        api.get("/events/my"),
        api.get("/events/me"),
      ]);
      const myIds = myRes.data.map(e => e.id);
      setEvents(eventsRes.data.filter(e => !myIds.includes(e.id)));
      setCurrentUser(userRes.data);
    } catch (err) {
      console.error("Failed loading events", err);
    }
  };

  const handleRegister = async (id) => {
    try {
      const res = await api.post(`/events/register/${id}`);
      if (res.data === "Event is full") {
        alert("Event is full");
        return;
      }
      setEvents(prev => prev.filter(e => e.id !== id));
    } catch (err) {
      console.error("Registration failed", err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/events/mini/${id}`);
      setEvents(prev => prev.filter(e => e.id !== id));
    } catch (err) {
      console.error("Delete failed", err);
    }
  };

  return (
    <div className="max-w-6xl mx-auto py-10">
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-5xl font-black mb-12 tracking-tighter text-white"
      >
        AVAILABLE <span className="text-[#22D3EE]">EVENTS</span>
      </motion.h1>

      {events.length === 0 ? (
        <p className="text-gray-400 text-lg">No events available right now.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {events.map(event => {
            const remaining = event.capacity - (event.participants?.length || 0);
            const isCreator = event.miniEvent && currentUser && event.createdBy?.id === currentUser.id;

            return (
              <motion.div
                key={event.id}
                whileHover={{ y: -8 }}
                className="bg-white/5 backdrop-blur-2xl p-10 rounded-[2.5rem] border border-white/10 relative overflow-hidden group"
              >
                <div className="flex justify-between items-start mb-6">
                  <h2 className="text-3xl font-black text-white">{event.title}</h2>
                  <span className="text-[10px] font-black uppercase tracking-widest bg-white/10 px-3 py-1 rounded-full border border-white/20">
                    {event.miniEvent ? "Mini 🎭" : "Main 🎉"}
                  </span>
                </div>

                <p className="text-gray-400 text-lg mb-6 line-clamp-2">{event.description}</p>

                <div className="flex flex-col gap-2 mb-8">
                  <p className="text-[#22D3EE] font-mono text-sm tracking-widest uppercase">
                    {event.category} | {event.eventDate}
                  </p>
                  <p className={`font-black text-sm uppercase ${remaining > 0 ? 'text-green-400' : 'text-red-400'}`}>
                    Slots: {remaining} / {event.capacity}
                  </p>
                </div>

                {/* Register Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  onClick={() => handleRegister(event.id)}
                  disabled={remaining <= 0}
                  className={`w-full py-4 rounded-2xl font-black uppercase tracking-widest text-sm transition-all ${
                    remaining > 0
                      ? 'bg-gradient-to-r from-[#22D3EE] to-[#A78BFA] text-black'
                      : 'bg-red-500/20 text-red-400 border border-red-500/30'
                  }`}
                >
                  {remaining > 0 ? "Register Now 🚀" : "Event Full ❌"}
                </motion.button>

                {/* Delete Button (only creator of mini event) */}
                {isCreator && (
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    onClick={() => handleDelete(event.id)}
                    className="w-full mt-4 py-3 rounded-2xl font-black uppercase tracking-widest text-sm bg-red-600 text-white"
                  >
                    Delete Event 🗑️
                  </motion.button>
                )}

              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}