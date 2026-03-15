import { useEffect, useState, useRef, ChangeEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Send, Smile, Mic, Video, ShieldAlert, X, Star, Heart, Flame, Sparkles } from 'lucide-react';
import { socket } from '../lib/socket';
import { useStore } from '../store/useStore';

interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
}

export default function Chat() {
  const navigate = useNavigate();
  const user = useStore((state) => state.user);
  const partner = useStore((state) => state.partner);
  const roomId = useStore((state) => state.roomId);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [partnerTyping, setPartnerTyping] = useState(false);
  const [showRating, setShowRating] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!user || !roomId) {
      navigate('/home');
      return;
    }

    socket.on('receive_message', (msg: Message) => {
      setMessages((prev) => [...prev, msg]);
      setPartnerTyping(false);
    });

    socket.on('partner_typing', (typing: boolean) => {
      setPartnerTyping(typing);
    });

    socket.on('chat_ended', () => {
      setShowRating(true);
    });

    return () => {
      socket.emit('end_chat');
      socket.off('receive_message');
      socket.off('partner_typing');
      socket.off('chat_ended');
    };
  }, [navigate, user, roomId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, partnerTyping]);

  const handleSend = () => {
    if (!input.trim()) return;

    const newMsg: Message = {
      id: Date.now().toString(),
      senderId: socket.id || 'me',
      text: input,
      timestamp: new Date().toISOString(),
    };

    socket.emit('send_message', { text: input });
    setMessages((prev) => [...prev, newMsg]);
    setInput('');
    socket.emit('typing', false);
    setIsTyping(false);
  };

  const handleTyping = (e: ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
    if (!isTyping && e.target.value) {
      setIsTyping(true);
      socket.emit('typing', true);
    } else if (isTyping && !e.target.value) {
      setIsTyping(false);
      socket.emit('typing', false);
    }
  };

  const handleEndChat = () => {
    socket.emit('end_chat');
    setShowRating(true);
  };

  const handleRate = (rating: string) => {
    console.log('Rated:', rating);
    navigate('/home');
  };

  if (showRating) {
    return (
      <div className="min-h-screen bg-[#030014] flex flex-col items-center justify-center p-6 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] bg-rose-600/10 rounded-full blur-[120px] mix-blend-screen" />
        </div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          className="relative z-10 w-full max-w-sm bg-white/[0.03] backdrop-blur-2xl border border-white/[0.08] rounded-[2rem] p-8 flex flex-col items-center text-center shadow-2xl"
        >
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-rose-500 to-pink-400 p-[2px] mb-6 shadow-[0_0_30px_rgba(244,63,94,0.3)]">
            <img src={partner?.avatar} alt={partner?.username} className="w-full h-full rounded-full bg-[#030014] object-cover" />
          </div>
          <h2 className="text-3xl font-display font-bold text-white mb-2">Chat Ended</h2>
          <p className="text-slate-400 mb-8 font-light">How was your conversation with <span className="text-white font-medium">{partner?.username || 'Stranger'}</span>?</p>
          
          <div className="grid grid-cols-3 gap-4 w-full mb-8">
            <button onClick={() => handleRate('hot')} className="group flex flex-col items-center gap-3 p-4 rounded-2xl bg-white/[0.03] border border-white/[0.05] hover:bg-orange-500/10 hover:border-orange-500/30 transition-all">
              <Flame className="w-8 h-8 text-slate-400 group-hover:text-orange-400 transition-colors" />
              <span className="text-xs font-medium text-slate-300 group-hover:text-orange-300">Hot</span>
            </button>
            <button onClick={() => handleRate('romantic')} className="group flex flex-col items-center gap-3 p-4 rounded-2xl bg-white/[0.03] border border-white/[0.05] hover:bg-rose-500/10 hover:border-rose-500/30 transition-all">
              <Heart className="w-8 h-8 text-slate-400 group-hover:text-rose-400 transition-colors" />
              <span className="text-xs font-medium text-slate-300 group-hover:text-rose-300">Romantic</span>
            </button>
            <button onClick={() => handleRate('fun')} className="group flex flex-col items-center gap-3 p-4 rounded-2xl bg-white/[0.03] border border-white/[0.05] hover:bg-fuchsia-500/10 hover:border-fuchsia-500/30 transition-all">
              <Sparkles className="w-8 h-8 text-slate-400 group-hover:text-fuchsia-400 transition-colors" />
              <span className="text-xs font-medium text-slate-300 group-hover:text-fuchsia-300">Fun</span>
            </button>
          </div>
          
          <button onClick={() => navigate('/home')} className="w-full py-4 rounded-2xl bg-white/[0.05] text-white font-medium hover:bg-white/[0.1] transition-colors">
            Skip for now
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#030014] flex flex-col h-screen relative">
      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-rose-900/20 to-transparent pointer-events-none" />

      {/* Header */}
      <header className="relative z-20 bg-white/[0.02] backdrop-blur-2xl border-b border-white/[0.08] p-4 pt-8 flex items-center justify-between shadow-lg">
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-rose-500 to-pink-400 p-[2px]">
              <img src={partner?.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=Stranger`} alt="Stranger" className="w-full h-full rounded-full bg-[#030014] object-cover" />
            </div>
            <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-emerald-500 border-2 border-[#030014] rounded-full" />
          </div>
          <div>
            <h2 className="font-display font-bold text-lg text-white">{partner?.username || 'Stranger'}</h2>
            <div className="flex items-center gap-2 text-xs mt-0.5">
              <span className="text-rose-300 font-medium flex items-center gap-1">
                <Sparkles className="w-3 h-3" /> Lvl {partner?.level || 1}
              </span>
              <span className="text-white/20">•</span>
              <span className="text-slate-400">Rep {partner?.reputation || 100}</span>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <button className="p-2.5 rounded-full text-slate-400 hover:text-rose-400 hover:bg-rose-400/10 transition-colors">
            <ShieldAlert className="w-5 h-5" />
          </button>
          <button onClick={handleEndChat} className="p-2.5 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Messages Area */}
      <main className="flex-1 overflow-y-auto p-4 space-y-6 relative z-10 scroll-smooth">
        <div className="text-center my-6">
          <span className="text-xs font-medium text-slate-400 bg-white/[0.03] backdrop-blur-md px-4 py-1.5 rounded-full border border-white/[0.08]">
            Chat started. Say hi! 👋
          </span>
        </div>

        <AnimatePresence initial={false}>
          {messages.map((msg) => {
            const isMe = msg.senderId === socket.id;
            return (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-[75%] rounded-3xl px-5 py-3 shadow-sm ${
                  isMe 
                    ? 'bg-gradient-to-br from-rose-600 to-pink-600 text-white rounded-tr-sm' 
                    : 'bg-white/[0.05] backdrop-blur-md text-slate-100 border border-white/[0.08] rounded-tl-sm'
                }`}>
                  <p className="text-[15px] leading-relaxed">{msg.text}</p>
                  <span className={`text-[10px] mt-1.5 block font-medium ${isMe ? 'text-rose-200/70' : 'text-slate-500'}`}>
                    {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {partnerTyping && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-start"
          >
            <div className="bg-white/[0.05] backdrop-blur-md border border-white/[0.08] rounded-3xl rounded-tl-sm px-5 py-4 flex gap-1.5 shadow-sm">
              <motion.div animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0 }} className="w-1.5 h-1.5 bg-slate-400 rounded-full" />
              <motion.div animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} className="w-1.5 h-1.5 bg-slate-400 rounded-full" />
              <motion.div animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} className="w-1.5 h-1.5 bg-slate-400 rounded-full" />
            </div>
          </motion.div>
        )}
        <div ref={messagesEndRef} className="h-4" />
      </main>

      {/* Floating Input Area */}
      <footer className="relative z-20 p-4 pb-8 bg-gradient-to-t from-[#030014] via-[#030014]/90 to-transparent">
        <div className="flex items-center gap-3 max-w-4xl mx-auto bg-white/[0.03] backdrop-blur-2xl border border-white/[0.1] rounded-full p-2 shadow-[0_10px_40px_rgba(0,0,0,0.5)]">
          <button className="p-2.5 text-slate-400 hover:text-rose-400 transition-colors rounded-full hover:bg-white/[0.05]">
            <Smile className="w-6 h-6" />
          </button>
          
          <div className="flex-1 relative flex items-center">
            <input
              type="text"
              value={input}
              onChange={handleTyping}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Message..."
              className="w-full bg-transparent border-none py-2 text-white placeholder:text-slate-500 focus:outline-none text-[15px]"
            />
          </div>

          <div className="flex items-center gap-1 pr-1">
            {!input.trim() && (
              <>
                <button className="p-2.5 text-slate-400 hover:text-rose-400 transition-colors rounded-full hover:bg-white/[0.05]">
                  <Mic className="w-5 h-5" />
                </button>
                <button className="p-2.5 text-slate-400 hover:text-rose-400 transition-colors rounded-full hover:bg-white/[0.05]">
                  <Video className="w-5 h-5" />
                </button>
              </>
            )}
            <AnimatePresence>
              {input.trim() && (
                <motion.button
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  onClick={handleSend}
                  className="p-3 rounded-full bg-gradient-to-r from-rose-600 to-pink-500 text-white shadow-[0_0_20px_rgba(244,63,94,0.4)] hover:shadow-[0_0_30px_rgba(244,63,94,0.6)] transition-shadow"
                >
                  <Send className="w-5 h-5 ml-0.5" />
                </motion.button>
              )}
            </AnimatePresence>
          </div>
        </div>
      </footer>
    </div>
  );
}
