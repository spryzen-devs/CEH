import { useState, useContext } from "react";
import { motion } from "framer-motion";
import { AuthContext } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import AnimatedBackground from "../../components/ui/AnimatedBackground"; 
import "./adminLogin.css";

export default function AdminLogin() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const user = await login(email, password);
      if (user.role !== "ADMIN") throw new Error();
      navigate("/admin");
    } catch {
      setError("ACCESS DENIED: SECURE CLEARANCE REQUIRED");
    }
  };

  return (
    <div className="h-screen flex items-center justify-center relative overflow-hidden">
      <AnimatedBackground />
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }} 
        animate={{ opacity: 1, scale: 1 }} 
        className="login-card z-10"
      >
        <div className="relative z-20">
          <h2 className="admin-login-heading text-center">Admin Access</h2>
          <p className="subtitle">Secure Terminal</p>
          
          {error && <p className="error-msg">{error}</p>}
          
          <form onSubmit={handleLogin} className="flex flex-col gap-6 mt-8">
            <input 
              type="email" 
              placeholder="ADMIN IDENTIFIER" 
              className="admin-input" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              required
            />
            <input 
              type="password" 
              placeholder="ENCRYPTED KEY" 
              className="admin-input" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              required
            />
            <motion.button whileHover={{ scale: 1.02 }} className="auth-btn">Authorize</motion.button>
          </form>
        </div>
      </motion.div>
    </div>
  );
}