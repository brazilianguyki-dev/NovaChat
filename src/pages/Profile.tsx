import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Settings, Award, Heart, Users, Flame, Clock, Sparkles, X } from 'lucide-react';
import { useStore } from '../store/useStore';

const AVATAR_OPTIONS = [
  'https://api.dicebear.com/7.x/lorelei/svg?seed=Felix',
  'https://api.dicebear.com/7.x/lorelei/svg?seed=Aneka',
  'https://api.dicebear.com/7.x/lorelei/svg?seed=Mimi',
  'https://api.dicebear.com/7.x/lorelei/svg?seed=Buster',
  'https://api.dicebear.com/7.x/micah/svg?seed=Salem',
  'https://api.dicebear.com/7.x/micah/svg?seed=Oliver',
  'https://api.dicebear.com/7.x/micah/svg?seed=Chloe',
  'https://api.dicebear.com/7.x/micah/svg?seed=Leo',
  'https://api.dicebear.com/7.x/adventurer/svg?seed=Kitty',
  'https://api.dicebear.com/7.x/adventurer/svg?seed=Loki',
  'https://api.dicebear.com/7.x/adventurer/svg?seed=Garfield',
  'https://api.dicebear.com/7.x/adventurer/svg?seed=Simba',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Nala',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Cleo',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Oscar',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Jasper',
];

export default function Profile() {
  const navigate = useNavigate();
  const user = useStore((state) => state.user);
  const setUser = useStore((state) => state.setUser);
  const [showAvatarModal, setShowAvatarModal] = useState(false);

  if (!user) {
    navigate('/');
    return null;
  }

  const stats = [
    { icon: Heart, label: 'Matches', value: '142' },
    { icon: Users, label: 'Admirers', value: '28' },
    { icon: Flame, label: 'Hot Streak', value: '12' },
    { icon: Clock, label: 'Chat Time', value: '45h' },
  ];

  const badges = [
    { name: 'First Kiss', icon: '💋', color: 'from-rose-400 to-pink-500' },
    { name: 'On Fire', icon: '🔥', color: 'from-orange-500 to-red-500' },
    { name: 'Heartthrob', icon: '💘', color: 'from-fuchsia-400 to-purple-600' },
    { name: 'Flirt', icon: '✨', color: 'from-violet-500 to-indigo-600' },
  ];

  return (
    <div className="min-h-screen bg-[#030014] flex flex-col relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[60vw] h-[60vw] bg-rose-600/10 rounded-full blur-[120px] mix-blend-screen pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[60vw] h-[60vw] bg-pink-600/10 rounded-full blur-[120px] mix-blend-screen pointer-events-none" />

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between p-6 pt-12">
        <button onClick={() => navigate('/home')} className="p-3 rounded-2xl bg-white/[0.03] backdrop-blur-md border border-white/[0.08] hover:bg-white/[0.08] transition-colors text-white">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-xl font-display font-bold text-white tracking-wide">Profile</h1>
        <button className="p-3 rounded-2xl bg-white/[0.03] backdrop-blur-md border border-white/[0.08] hover:bg-white/[0.08] transition-colors text-white">
          <Settings className="w-5 h-5" />
        </button>
      </header>

      <main className="flex-1 overflow-y-auto p-6 relative z-10">
        {/* Profile Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative bg-white/[0.02] backdrop-blur-2xl border border-white/[0.08] rounded-[2rem] p-8 mb-8 overflow-hidden shadow-2xl"
        >
          <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-br from-rose-600/20 to-pink-500/20" />
          
          <div className="relative flex flex-col items-center">
            <div className="relative mb-5 group">
              <div className="w-28 h-28 rounded-full bg-gradient-to-br from-rose-500 via-pink-500 to-orange-400 p-1 shadow-[0_0_40px_rgba(244,63,94,0.4)]">
                <img src={user.avatar} alt={user.username} className="w-full h-full rounded-full bg-[#030014] object-cover" />
              </div>
              <button 
                onClick={() => setShowAvatarModal(true)}
                className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm"
              >
                <span className="text-xs font-semibold text-white tracking-wider uppercase">Edit</span>
              </button>
              <div className="absolute -bottom-2 -right-2 w-10 h-10 rounded-full bg-[#030014] border border-white/10 flex items-center justify-center shadow-lg">
                <span className="text-sm font-bold text-transparent bg-clip-text bg-gradient-to-br from-rose-400 to-pink-400">{user.level}</span>
              </div>
            </div>
            
            <h2 className="text-3xl font-display font-bold text-white mb-1 tracking-tight">{user.username}</h2>
            <p className="text-rose-300/80 text-sm mb-8 font-medium tracking-wide uppercase flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" /> Heartthrob
            </p>

            {/* XP Bar */}
            <div className="w-full max-w-sm">
              <div className="flex justify-between text-xs font-medium text-slate-400 mb-3 uppercase tracking-wider">
                <span>XP: {user.xp} / 1000</span>
                <span className="text-rose-300">Next Level</span>
              </div>
              <div className="w-full h-3 bg-white/[0.05] rounded-full overflow-hidden border border-white/[0.05] shadow-inner">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${(user.xp / 1000) * 100}%` }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  className="h-full bg-gradient-to-r from-rose-500 via-pink-500 to-orange-400 relative"
                >
                  <div className="absolute inset-0 bg-white/20 w-full h-full animate-[shimmer_2s_infinite]" style={{ backgroundImage: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)' }} />
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 gap-4 mb-8"
        >
          {stats.map((stat, i) => (
            <div key={i} className="bg-white/[0.02] backdrop-blur-xl border border-white/[0.05] rounded-3xl p-5 flex flex-col items-center text-center hover:bg-white/[0.04] transition-colors">
              <div className="w-12 h-12 rounded-2xl bg-rose-500/10 flex items-center justify-center mb-3">
                <stat.icon className="w-6 h-6 text-rose-400" />
              </div>
              <span className="text-3xl font-display font-bold text-white mb-1">{stat.value}</span>
              <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">{stat.label}</span>
            </div>
          ))}
        </motion.div>

        {/* Badges */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white/[0.02] backdrop-blur-xl border border-white/[0.05] rounded-[2rem] p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <Award className="w-6 h-6 text-pink-400" />
              <h3 className="text-xl font-display font-bold text-white">Badges</h3>
            </div>
            <span className="text-xs font-medium text-slate-400 bg-white/[0.05] px-3 py-1 rounded-full">4 Earned</span>
          </div>
          <div className="grid grid-cols-4 gap-4">
            {badges.map((badge, i) => (
              <div key={i} className="flex flex-col items-center gap-3 group">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${badge.color} p-[1px] shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <div className="w-full h-full bg-[#030014] rounded-2xl flex items-center justify-center text-3xl">
                    {badge.icon}
                  </div>
                </div>
                <span className="text-[10px] text-slate-400 text-center font-medium leading-tight uppercase tracking-wide">{badge.name}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </main>

      {/* Avatar Selection Modal */}
      <AnimatePresence>
        {showAvatarModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-[#0a051a] border border-rose-500/30 rounded-[2.5rem] p-8 max-w-md w-full shadow-[0_0_50px_rgba(244,63,94,0.15)] relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-40 bg-gradient-to-br from-rose-500/20 to-orange-600/20 blur-2xl pointer-events-none" />
              
              <button 
                onClick={() => setShowAvatarModal(false)}
                className="absolute top-6 right-6 p-2 rounded-full bg-white/5 text-slate-400 hover:text-white transition-colors z-10"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative z-10 flex flex-col items-center text-center">
                <h2 className="text-2xl font-display font-bold text-white mb-6">Choose Avatar</h2>
                
                <div className="grid grid-cols-4 gap-4 mb-8 max-h-[40vh] overflow-y-auto pr-2 custom-scrollbar">
                  {AVATAR_OPTIONS.map((url, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setUser({ ...user, avatar: url });
                        setShowAvatarModal(false);
                      }}
                      className={`w-16 h-16 rounded-full p-0.5 transition-all duration-300 ${
                        user.avatar === url 
                          ? 'bg-gradient-to-br from-rose-500 to-orange-400 scale-110 shadow-[0_0_15px_rgba(244,63,94,0.5)]' 
                          : 'bg-white/10 hover:bg-white/20 hover:scale-105'
                      }`}
                    >
                      <img src={url} alt={`Avatar option ${idx + 1}`} className="w-full h-full rounded-full bg-[#030014] object-cover" />
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
