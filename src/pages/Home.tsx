import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { MessageSquare, User, Trophy, Sparkles, Heart, Flame, Crown, X, Check, Globe2 } from 'lucide-react';
import { useStore, SearchPreference } from '../store/useStore';
import { socket } from '../lib/socket';

export default function Home() {
  const navigate = useNavigate();
  const user = useStore((state) => state.user);
  const setUser = useStore((state) => state.setUser);
  const searchPreference = useStore((state) => state.searchPreference);
  const setSearchPreference = useStore((state) => state.setSearchPreference);
  const [showPremiumModal, setShowPremiumModal] = useState(false);
  const [pendingPref, setPendingPref] = useState<SearchPreference | null>(null);

  useEffect(() => {
    if (!user) {
      navigate('/');
      return;
    }
  }, [user, navigate]);

  if (!user) return null;

  const handlePreferenceClick = (pref: SearchPreference) => {
    if (pref !== 'any' && !user.isPremium) {
      setPendingPref(pref);
      setShowPremiumModal(true);
      return;
    }
    setSearchPreference(pref);
  };

  const handleUpgrade = () => {
    setUser({ ...user, isPremium: true });
    if (pendingPref) {
      setSearchPreference(pendingPref);
    }
    setShowPremiumModal(false);
  };

  return (
    <div className="min-h-screen bg-[#030014] flex flex-col relative overflow-hidden">
      {/* Atmospheric Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[70vw] h-[70vw] bg-rose-900/30 rounded-full blur-[120px] mix-blend-screen" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[70vw] h-[70vw] bg-pink-900/20 rounded-full blur-[120px] mix-blend-screen" />
      </div>

      {/* Top Navigation */}
      <header className="relative z-10 flex items-center justify-between p-6 pt-12">
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className={`w-12 h-12 rounded-full p-[2px] ${user.isPremium ? 'bg-gradient-to-br from-amber-300 via-yellow-500 to-orange-500 shadow-[0_0_15px_rgba(245,158,11,0.5)]' : 'bg-gradient-to-br from-rose-500 via-pink-500 to-orange-400'}`}>
              <img src={user.avatar} alt={user.username} className="w-full h-full rounded-full bg-[#030014] object-cover" />
            </div>
            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 border-2 border-[#030014] rounded-full" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-display font-bold text-xl text-white tracking-tight">{user.username}</h2>
              {user.isPremium && (
                <div className="bg-gradient-to-r from-amber-300 to-orange-500 text-black text-[10px] font-bold px-1.5 py-0.5 rounded-md flex items-center gap-0.5">
                  <Crown className="w-3 h-3" /> PRO
                </div>
              )}
            </div>
            <div className="flex items-center gap-1.5 text-xs text-rose-300 font-medium bg-rose-500/10 px-2 py-0.5 rounded-full w-fit border border-rose-500/20 mt-1">
              <Sparkles className="w-3 h-3" />
              <span>Level {user.level}</span>
            </div>
          </div>
        </div>
        <button className="p-3 rounded-2xl bg-white/[0.03] backdrop-blur-md border border-white/[0.08] hover:bg-white/[0.08] transition-colors">
          <Globe2 className="w-5 h-5 text-slate-300" />
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 relative z-10 flex flex-col items-center justify-center p-6 pb-32">
        
        {/* Gender Preference Selector */}
        <div className="mb-12 flex flex-col items-center">
          <span className="text-xs font-medium text-slate-400 uppercase tracking-widest mb-3">Match With</span>
          <div className="flex bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] rounded-2xl p-1 shadow-lg">
            {(['any', 'female', 'male'] as const).map((pref) => (
              <button
                key={pref}
                onClick={() => handlePreferenceClick(pref)}
                className={`relative px-6 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 flex items-center gap-2 ${
                  searchPreference === pref 
                    ? 'text-white shadow-md' 
                    : 'text-slate-400 hover:text-slate-200 hover:bg-white/[0.02]'
                }`}
              >
                {searchPreference === pref && (
                  <motion.div 
                    layoutId="activeTab"
                    className="absolute inset-0 bg-white/[0.1] rounded-xl border border-white/[0.1]"
                  />
                )}
                <span className="relative z-10 capitalize">{pref}</span>
                {pref !== 'any' && !user.isPremium && (
                  <Crown className="w-3 h-3 text-amber-400 relative z-10" />
                )}
              </button>
            ))}
          </div>
        </div>

        <motion.div
          animate={{ scale: [1, 1.02, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="relative group cursor-pointer"
          onClick={() => navigate('/matchmaking')}
        >
          {/* Outer Glows */}
          <div className="absolute inset-0 bg-gradient-to-r from-rose-600 via-pink-500 to-fuchsia-500 rounded-full blur-[60px] opacity-40 group-hover:opacity-60 transition-opacity duration-500" />
          <div className="absolute inset-[-20px] bg-gradient-to-r from-rose-500 to-pink-400 rounded-full blur-xl opacity-20 group-hover:opacity-40 transition-opacity duration-500 animate-spin-slow" />
          
          {/* Main Button */}
          <div className="relative w-72 h-72 rounded-full bg-white/[0.02] backdrop-blur-2xl border border-white/[0.1] flex flex-col items-center justify-center shadow-2xl overflow-hidden group-hover:border-white/[0.2] transition-colors duration-500">
            <div className="absolute inset-0 bg-gradient-to-b from-white/[0.05] to-transparent" />
            <Heart className="w-20 h-20 text-rose-400 mb-6 drop-shadow-[0_0_25px_rgba(244,63,94,0.8)] fill-rose-500/20 group-hover:fill-rose-500/50 transition-all duration-500" />
            <span className="font-display text-3xl font-bold text-white tracking-tight mb-2">Find a Match</span>
            <span className="text-sm font-medium text-rose-200/60 uppercase tracking-widest">Ignite a spark</span>
          </div>
        </motion.div>
      </main>

      {/* Floating Bottom Navigation */}
      <nav className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40 w-[90%] max-w-sm bg-white/[0.03] backdrop-blur-3xl border border-white/[0.08] rounded-3xl p-2 flex justify-between items-center shadow-[0_20px_40px_rgba(0,0,0,0.5)]">
        <button onClick={() => navigate('/home')} className="flex-1 flex flex-col items-center gap-1.5 p-3 rounded-2xl bg-white/[0.05] text-white">
          <MessageSquare className="w-6 h-6" />
          <span className="text-[10px] font-semibold uppercase tracking-wider">Match</span>
        </button>
        <button onClick={() => navigate('/profile')} className="flex-1 flex flex-col items-center gap-1.5 p-3 rounded-2xl text-slate-500 hover:text-slate-300 transition-colors">
          <User className="w-6 h-6" />
          <span className="text-[10px] font-semibold uppercase tracking-wider">Profile</span>
        </button>
      </nav>

      {/* Premium Modal */}
      <AnimatePresence>
        {showPremiumModal && (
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
              className="bg-[#0a051a] border border-amber-500/30 rounded-[2.5rem] p-8 max-w-sm w-full shadow-[0_0_50px_rgba(245,158,11,0.15)] relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-40 bg-gradient-to-br from-amber-500/20 to-orange-600/20 blur-2xl pointer-events-none" />
              
              <button 
                onClick={() => setShowPremiumModal(false)}
                className="absolute top-6 right-6 p-2 rounded-full bg-white/5 text-slate-400 hover:text-white transition-colors z-10"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative z-10 flex flex-col items-center text-center">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-amber-300 via-yellow-500 to-orange-500 p-[2px] mb-6 shadow-[0_0_30px_rgba(245,158,11,0.4)]">
                  <div className="w-full h-full bg-[#0a051a] rounded-full flex items-center justify-center">
                    <Crown className="w-10 h-10 text-amber-400" />
                  </div>
                </div>

                <h2 className="text-3xl font-display font-bold text-white mb-2">ChatNova <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-orange-500">PRO</span></h2>
                <p className="text-slate-400 mb-8 font-light">Upgrade to unlock exclusive features and take control of your matches.</p>

                <div className="w-full space-y-4 mb-8 text-left">
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-amber-500/20 flex items-center justify-center shrink-0">
                      <Check className="w-4 h-4 text-amber-400" />
                    </div>
                    <span className="text-slate-200 text-sm">Gender-specific matching</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-amber-500/20 flex items-center justify-center shrink-0">
                      <Check className="w-4 h-4 text-amber-400" />
                    </div>
                    <span className="text-slate-200 text-sm">Priority connection queue</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-amber-500/20 flex items-center justify-center shrink-0">
                      <Check className="w-4 h-4 text-amber-400" />
                    </div>
                    <span className="text-slate-200 text-sm">Exclusive PRO profile badge</span>
                  </div>
                </div>

                <button 
                  onClick={handleUpgrade}
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-amber-400 via-yellow-500 to-orange-500 text-black font-bold text-lg shadow-[0_0_20px_rgba(245,158,11,0.4)] hover:shadow-[0_0_30px_rgba(245,158,11,0.6)] transition-all transform hover:scale-[1.02]"
                >
                  Upgrade Now ($9.99/mo)
                </button>
                <p className="text-xs text-slate-500 mt-4">Cancel anytime. Billed monthly.</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
