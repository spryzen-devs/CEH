import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import AnimatedBackground from "../../components/ui/AnimatedBackground";
import "./RoleSelection.css";

export default function RoleSelection() {
  const navigate = useNavigate();

  return (
    <div className="role-selection h-screen flex flex-col items-center justify-center relative overflow-hidden">
      <AnimatedBackground />

      <motion.div 
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="z-10 text-center mb-16"
      >
        <h1 className="role-heading">Campus <br /> Engagement Hub</h1>
      </motion.div>

      <div className="flex flex-col md:flex-row gap-12 z-10">
        <motion.div
          whileHover={{ scale: 1.03, y: -10 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => navigate("/admin-login")}
          className="role-card admin-card cursor-pointer text-center"
        >
          <h2>Admin</h2>
          <p>Full control over events, users, and campus analytics.</p>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.03, y: -10 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => navigate("/student-auth")}
          className="role-card student-card cursor-pointer text-center"
          style={{ animationDelay: "0.5s" }}
        >
          <h2>Student</h2>
          <p>Explore events, track participation, and build your network.</p>
        </motion.div>
      </div>
    </div>
  );
}