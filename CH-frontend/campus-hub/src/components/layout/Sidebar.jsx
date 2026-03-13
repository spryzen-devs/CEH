import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";

export default function Sidebar() {
  const { user } = useContext(AuthContext);
  const isAdmin = user?.role === "ADMIN";

  const adminLinks = [
    { to: "/admin", label: "Dashboard" },
    { to: "/admin/events", label: "Events" },
    { to: "/admin/create", label: "Create Event" },
  ];

  const studentLinks = [
    { to: "/student", label: "Dashboard" },
    { to: "/student/events", label: "All Events" },
    { to: "/student/my-events", label: "My Events" },
    { to: "/student/create-mini", label: "Create Mini Event" }
  ];

  const links = isAdmin ? adminLinks : studentLinks;

  return (
    <motion.div
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="w-80 bg-black/40 backdrop-blur-2xl border-r border-white/10 p-10 flex flex-col shadow-2xl z-20"
    >
      <motion.h2
        className="text-3xl font-black mb-14 tracking-tighter bg-gradient-to-r from-[#A78BFA] to-[#22D3EE] bg-clip-text text-transparent"
      >
        {isAdmin ? "ADMIN HUB" : "STUDENT HUB"}
      </motion.h2>

      <nav className="flex flex-col gap-4">
        {links.map((item, idx) => (
          <motion.div key={idx} whileHover={{ x: 8 }} transition={{ type: "spring", stiffness: 300 }}>
            <NavLink
              to={item.to}
              className={({ isActive }) =>
                `block p-4 rounded-2xl text-lg font-bold transition-all duration-300 border ${
                  isActive
                    ? "bg-gradient-to-r from-[#A78BFA] to-[#22D3EE] text-black border-transparent shadow-[0_0_20px_rgba(167,139,250,0.4)]"
                    : "text-gray-400 border-transparent hover:bg-white/5 hover:text-white"
                }`
              }
            >
              {item.label}
            </NavLink>
          </motion.div>
        ))}
      </nav>
    </motion.div>
  );
}