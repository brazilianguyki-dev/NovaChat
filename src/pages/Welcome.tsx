import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Heart, Sparkles } from 'lucide-react';

export default function Welcome() {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[#030014]">
      {/* Atmospheric Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-rose-600/20 rounded-full blur-[120px] mix-blend-screen animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-pink-600/20 rounded-full blur-[120px] mix-blend-screen animate-pulse" style={{ animationDelay: '2s' }} />
        <div className="absolute top-[40%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] bg-orange-600/10 rounded-full blur-[150px] mix-blend-screen" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative z-10 flex flex-col items-center text-center px-6 max-w-md w-full"
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", bounce: 0.5, duration: 1.2, delay: 0.2 }}
          className="relative w-28 h-28 mb-8"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-rose-500 via-pink-500 to-orange-400 rounded-3xl blur-xl opacity-50 animate-pulse" />
          <div className="relative w-full h-full bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] rounded-3xl flex items-center justify-center shadow-2xl">
            <Heart className="w-12 h-12 text-rose-400 drop-shadow-[0_0_15px_rgba(244,63,94,0.5)]" />
          </div>
        </motion.div>

        <h1 className="text-6xl font-display font-bold mb-4 tracking-tight bg-clip-text text-transparent bg-gradient-to-br from-white via-white to-white/50">
          ChatNova
        </h1>
        
        <h2 className="text-sm font-medium text-rose-200/80 mb-4 tracking-wide uppercase">
          Meet Someone Special. Instantly.
        </h2>
        
        <p className="text-slate-400 mb-12 font-light leading-relaxed">
          Connect with fascinating people around the world in seconds. Find your spark.
        </p>

        <div className="w-full space-y-4">
          <motion.button
            whileHover={{ scale: 1.02, boxShadow: "0 0 30px rgba(244,63,94,0.4)" }}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate('/create-account')}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-rose-600 via-pink-500 to-orange-500 text-white font-semibold text-lg flex items-center justify-center gap-2 transition-all duration-300 relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
            <Heart className="w-5 h-5 relative z-10" />
            <span className="relative z-10">Find a Match</span>
          </motion.button>
          
          <div className="grid grid-cols-2 gap-4">
            <motion.button
              whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,0.1)" }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate('/create-account')}
              className="py-3.5 rounded-2xl bg-white/[0.03] backdrop-blur-md border border-white/[0.08] text-white font-medium transition-colors"
            >
              Create Account
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,0.1)" }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate('/home')}
              className="py-3.5 rounded-2xl bg-white/[0.03] backdrop-blur-md border border-white/[0.08] text-white font-medium transition-colors"
            >
              Login
            </motion.button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
