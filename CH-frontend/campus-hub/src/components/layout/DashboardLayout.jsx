import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import { motion } from "framer-motion";

export default function DashboardLayout({ children }) {
  return (
    <div className="flex h-screen bg-[#030014] text-white overflow-hidden relative">
      
      {/* --- SUBTLE BACKGROUND ANIMATIONS --- */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* Slow Pulsing Orb Top-Right */}
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.15, 0.25, 0.15],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-20 -right-20 w-[500px] h-[500px] bg-[#A78BFA] rounded-full blur-[120px]"
        />

        {/* Slow Drifting Orb Bottom-Left */}
        <motion.div
          animate={{
            x: [0, 30, 0],
            y: [0, -30, 0],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-40 -left-20 w-[600px] h-[600px] bg-[#22D3EE] rounded-full blur-[150px]"
        />
      </div>

      <Sidebar />

      <div className="flex flex-col flex-1 relative z-10">
        <Topbar />

        <div className="flex-1 p-8 overflow-y-auto">
          {/* Content container with a semi-transparent glass look */}
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="min-h-full backdrop-blur-md bg-white/[0.02] rounded-[2.5rem] border border-white/5 p-10 shadow-2xl"
          >
            {children}
          </motion.div>
        </div>
      </div>
    </div>
  );
}