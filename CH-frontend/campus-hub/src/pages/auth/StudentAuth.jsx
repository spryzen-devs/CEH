import { useState, useContext } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AuthContext } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";
import AnimatedBackground from "../../components/ui/AnimatedBackground";
import "./studentAuth.css";

export default function StudentAuth() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isLogin) {
        const user = await login(email, password);
        if (user.role !== "STUDENT") throw new Error();
        navigate("/student");
      } else {
        await api.post("/auth/register", { name, email, password, role: "STUDENT" });
        setIsLogin(true);
      }
    } catch {
      setError("AUTHENTICATION FAILED");
    }
  };

  return (
    <div className="h-screen flex items-center justify-center relative overflow-hidden">
      <AnimatedBackground />
      <motion.div initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="student-auth-card z-10">
        <div className="relative z-20">
          <h2 className="student-heading text-center">Student {isLogin ? "Login" : "Join"}</h2>
          {error && <p className="error-msg">{error}</p>}
          <form onSubmit={handleSubmit} className="flex flex-col gap-5 mt-8">
            <AnimatePresence>
              {!isLogin && (
                <motion.input
                  initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }}
                  type="text" placeholder="FULL NAME" className="student-input"
                  value={name} onChange={(e) => setName(e.target.value)} required
                />
              )}
            </AnimatePresence>
            <input type="email" placeholder="EMAIL ADDRESS" className="student-input" value={email} onChange={(e) => setEmail(e.target.value)} required />
            <input type="password" placeholder="PASSWORD" className="student-input" value={password} onChange={(e) => setPassword(e.target.value)} required />
            <motion.button whileHover={{ scale: 1.02 }} className="student-btn">{isLogin ? "Enter Portal" : "Create Account"}</motion.button>
          </form>
          <p className="toggle-text text-center mt-6" onClick={() => setIsLogin(!isLogin)}>
            {isLogin ? "Need an account? " : "Already registered? "} <span>{isLogin ? "Sign Up" : "Login"}</span>
          </p>
        </div>
      </motion.div>
    </div>
  );
}