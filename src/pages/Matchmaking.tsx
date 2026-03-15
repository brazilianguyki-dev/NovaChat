import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Heart, X } from 'lucide-react';
import { socket } from '../lib/socket';
import { useStore } from '../store/useStore';

export default function Matchmaking() {
  const navigate = useNavigate();
  const setPartner = useStore((state) => state.setPartner);
  const setRoomId = useStore((state) => state.setRoomId);
  const searchPreference = useStore((state) => state.searchPreference);
  const [dots, setDots] = useState('');

  useEffect(() => {
    socket.emit('start_matchmaking', { preference: searchPreference });

    socket.on('match_found', (data) => {
      setRoomId(data.roomId);
      setPartner(data.partner);
      navigate('/chat');
    });

    const interval = setInterval(() => {
      setDots((prev) => (prev.length >= 3 ? '' : prev + '.'));
    }, 500);

    return () => {
      socket.emit('cancel_matchmaking');
      socket.off('match_found');
      clearInterval(interval);
    };
  }, [navigate, setPartner, setRoomId, searchPreference]);

  const handleCancel = () => {
    socket.emit('cancel_matchmaking');
    navigate('/home');
  };

  return (
    <div className="min-h-screen bg-[#030014] flex flex-col items-center justify-center relative overflow-hidden">
      {/* Intense Radar Animation */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="absolute w-full h-full bg-[radial-gradient(circle_at_center,rgba(244,63,94,0.1)_0%,transparent_70%)]" />
        
        <motion.div 
          animate={{ scale: [1, 4], opacity: [0.8, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeOut" }}
          className="absolute w-48 h-48 border-[2px] border-rose-500 rounded-full shadow-[0_0_30px_rgba(244,63,94,0.5)]"
        />
        <motion.div 
          animate={{ scale: [1, 4], opacity: [0.8, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeOut", delay: 1 }}
          className="absolute w-48 h-48 border-[2px] border-pink-500 rounded-full shadow-[0_0_30px_rgba(236,72,153,0.5)]"
        />
        <motion.div 
          animate={{ scale: [1, 4], opacity: [0.8, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeOut", delay: 2 }}
          className="absolute w-48 h-48 border-[2px] border-fuchsia-500 rounded-full shadow-[0_0_30px_rgba(217,70,239,0.5)]"
        />
      </div>

      <div className="relative z-10 flex flex-col items-center">
        <motion.div 
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-40 h-40 rounded-full bg-[#030014] border-4 border-white/10 flex items-center justify-center mb-10 shadow-[0_0_60px_rgba(244,63,94,0.4)] relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-rose-500/20 to-pink-500/20" />
          <Heart className="w-20 h-20 text-rose-400 fill-rose-500/50 drop-shadow-[0_0_20px_rgba(244,63,94,0.8)]" />
        </motion.div>
        
        <h2 className="text-3xl font-display font-bold text-white mb-3 tracking-tight">
          Finding your spark{dots}
        </h2>
        <p className="text-rose-300/60 mb-12 font-medium tracking-widest uppercase text-sm">
          Searching for the perfect match
        </p>

        <button 
          onClick={handleCancel}
          className="px-8 py-4 rounded-full bg-white/[0.03] backdrop-blur-md border border-white/[0.08] text-white font-medium hover:bg-white/[0.08] transition-colors flex items-center gap-2 group"
        >
          <X className="w-5 h-5 text-slate-400 group-hover:text-rose-400 transition-colors" />
          Cancel Search
        </button>
      </div>
    </div>
  );
}
