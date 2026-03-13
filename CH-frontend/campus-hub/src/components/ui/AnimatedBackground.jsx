import { motion } from "framer-motion";

const AnimatedBackground = () => {
  const particles = Array.from({ length: 35 });

  return (
    <div className="fixed inset-0 z-0 overflow-hidden bg-[#030014]">
      {/* Moving Nebula Orbs */}
      <motion.div
        animate={{
          x: [0, 80, -80, 0],
          y: [0, -40, 40, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute -top-1/4 -left-1/4 w-[80%] h-[80%] rounded-full bg-[#4c1d95] opacity-20 blur-[120px]"
      />
      <motion.div
        animate={{
          x: [0, -60, 60, 0],
          y: [0, 80, -80, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="absolute -bottom-1/4 -right-1/4 w-[70%] h-[70%] rounded-full bg-[#0891b2] opacity-20 blur-[120px]"
      />

      {/* Twinkling Stars */}
      {particles.map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-white rounded-full"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
          }}
          animate={{ opacity: [0.1, 0.7, 0.1], scale: [0.8, 1.2, 0.8] }}
          transition={{
            duration: Math.random() * 3 + 2,
            repeat: Infinity,
            delay: Math.random() * 5,
          }}
        />
      ))}
    </div>
  );
};

export default AnimatedBackground;