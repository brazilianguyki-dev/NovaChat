import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Camera, User, Mail, Lock, CheckCircle2, ArrowRight, Users, Sparkles } from 'lucide-react';
import { useStore, Gender } from '../store/useStore';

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

export default function AccountCreation() {
  const navigate = useNavigate();
  const setUser = useStore((state) => state.setUser);
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    gender: '' as Gender,
    ageConfirmed: false,
    avatar: AVATAR_OPTIONS[0],
  });

      const handleNext = () => {
        if (step < 4) setStep(step + 1);
        else {
          setUser({
            username: formData.username || 'New User',
            avatar: formData.avatar,
            level: 1,
            xp: 0,
            reputation: 100,
            gender: formData.gender,
            isPremium: false,
          });
          navigate('/home');
        }
      };

  return (
    <div className="min-h-screen bg-[#030014] flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-[-20%] left-[-10%] w-[70vw] h-[70vw] bg-rose-600/15 rounded-full blur-[120px] mix-blend-screen pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[70vw] h-[70vw] bg-pink-600/15 rounded-full blur-[120px] mix-blend-screen pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 w-full max-w-md bg-white/[0.02] border border-white/[0.08] rounded-[2.5rem] p-8 backdrop-blur-3xl shadow-2xl"
      >
        <div className="flex justify-between mb-10">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="flex items-center flex-1 last:flex-none">
              <motion.div 
                animate={{ 
                  backgroundColor: step >= i ? 'rgba(244, 63, 94, 1)' : 'rgba(255, 255, 255, 0.05)',
                  color: step >= i ? '#fff' : 'rgba(255, 255, 255, 0.4)',
                  scale: step === i ? 1.1 : 1
                }}
                className="w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold font-display shadow-lg border border-white/10"
              >
                {i}
              </motion.div>
              {i < 4 && (
                <div className="h-1 flex-1 mx-2 rounded-full overflow-hidden bg-white/[0.05]">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: step > i ? '100%' : '0%' }}
                    transition={{ duration: 0.5 }}
                    className="h-full bg-gradient-to-r from-rose-500 to-pink-400"
                  />
                </div>
              )}
            </div>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div 
              key="step1"
              initial={{ opacity: 0, x: 20 }} 
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div className="text-center">
                <h2 className="text-3xl font-display font-bold text-white mb-2 tracking-tight">Create Profile</h2>
                <p className="text-slate-400 font-light">Choose your avatar and username.</p>
              </div>

              <div className="flex flex-col items-center gap-4">
                <div className="relative w-28 h-28 rounded-full bg-gradient-to-br from-rose-500 via-pink-500 to-orange-400 p-1 shadow-[0_0_30px_rgba(244,63,94,0.3)]">
                  <img src={formData.avatar} alt="Selected Avatar" className="w-full h-full rounded-full bg-[#030014] object-cover" />
                  <div className="absolute -bottom-2 -right-2 bg-[#030014] p-1.5 rounded-full border border-white/10">
                    <Sparkles className="w-4 h-4 text-rose-400" />
                  </div>
                </div>
                
                <div className="w-full overflow-x-auto pb-4 hide-scrollbar">
                  <div className="flex gap-3 px-2 w-max mx-auto">
                    {AVATAR_OPTIONS.map((url, idx) => (
                      <button
                        key={idx}
                        onClick={() => setFormData({ ...formData, avatar: url })}
                        className={`w-14 h-14 rounded-full p-0.5 transition-all duration-300 ${
                          formData.avatar === url 
                            ? 'bg-gradient-to-br from-rose-500 to-orange-400 scale-110 shadow-[0_0_15px_rgba(244,63,94,0.5)]' 
                            : 'bg-white/10 hover:bg-white/20 hover:scale-105'
                        }`}
                      >
                        <img src={url} alt={`Avatar option ${idx + 1}`} className="w-full h-full rounded-full bg-[#030014] object-cover" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-rose-500 to-pink-400 rounded-2xl blur opacity-0 group-focus-within:opacity-20 transition-opacity duration-500" />
                <div className="relative flex items-center bg-[#030014] border border-white/10 rounded-2xl overflow-hidden focus-within:border-rose-500/50 transition-colors">
                  <div className="pl-5 pr-3">
                    <User className="w-5 h-5 text-slate-400 group-focus-within:text-rose-400 transition-colors" />
                  </div>
                  <input 
                    type="text" 
                    placeholder="Choose a username" 
                    value={formData.username}
                    onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                    className="w-full bg-transparent py-4 pr-5 text-white placeholder:text-slate-500 focus:outline-none font-medium"
                  />
                </div>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div 
              key="step2"
              initial={{ opacity: 0, x: 20 }} 
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div className="text-center">
                <h2 className="text-3xl font-display font-bold text-white mb-2 tracking-tight">Your Identity</h2>
                <p className="text-slate-400 font-light">How do you identify?</p>
              </div>

              <div className="space-y-4">
                {(['male', 'female', 'other'] as const).map((g) => (
                  <button
                    key={g}
                    onClick={() => setFormData({ ...formData, gender: g })}
                    className={`w-full py-4 px-6 rounded-2xl border flex items-center justify-between transition-all ${
                      formData.gender === g 
                        ? 'bg-rose-500/20 border-rose-500 text-white shadow-[0_0_20px_rgba(244,63,94,0.2)]' 
                        : 'bg-white/[0.02] border-white/10 text-slate-400 hover:bg-white/[0.05]'
                    }`}
                  >
                    <span className="capitalize font-medium text-lg">{g}</span>
                    {formData.gender === g && <CheckCircle2 className="w-5 h-5 text-rose-400" />}
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div 
              key="step3"
              initial={{ opacity: 0, x: 20 }} 
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div className="text-center">
                <h2 className="text-3xl font-display font-bold text-white mb-2 tracking-tight">Secure Account</h2>
                <p className="text-slate-400 font-light">Keep your conversations private and safe.</p>
              </div>

              <div className="space-y-5">
                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-r from-rose-500 to-pink-400 rounded-2xl blur opacity-0 group-focus-within:opacity-20 transition-opacity duration-500" />
                  <div className="relative flex items-center bg-[#030014] border border-white/10 rounded-2xl overflow-hidden focus-within:border-rose-500/50 transition-colors">
                    <div className="pl-5 pr-3">
                      <Mail className="w-5 h-5 text-slate-400 group-focus-within:text-rose-400 transition-colors" />
                    </div>
                    <input 
                      type="email" 
                      placeholder="Email address" 
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-transparent py-4 pr-5 text-white placeholder:text-slate-500 focus:outline-none font-medium"
                    />
                  </div>
                </div>

                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-r from-rose-500 to-pink-400 rounded-2xl blur opacity-0 group-focus-within:opacity-20 transition-opacity duration-500" />
                  <div className="relative flex items-center bg-[#030014] border border-white/10 rounded-2xl overflow-hidden focus-within:border-rose-500/50 transition-colors">
                    <div className="pl-5 pr-3">
                      <Lock className="w-5 h-5 text-slate-400 group-focus-within:text-rose-400 transition-colors" />
                    </div>
                    <input 
                      type="password" 
                      placeholder="Password" 
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      className="w-full bg-transparent py-4 pr-5 text-white placeholder:text-slate-500 focus:outline-none font-medium"
                    />
                  </div>
                </div>

                <div className="flex gap-2 px-1">
                  <div className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${formData.password.length > 0 ? 'bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.5)]' : 'bg-white/10'}`} />
                  <div className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${formData.password.length > 5 ? 'bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.5)]' : 'bg-white/10'}`} />
                  <div className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${formData.password.length > 8 ? 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]' : 'bg-white/10'}`} />
                </div>
              </div>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div 
              key="step4"
              initial={{ opacity: 0, x: 20 }} 
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div className="text-center">
                <h2 className="text-3xl font-display font-bold text-white mb-2 tracking-tight">Almost there!</h2>
                <p className="text-slate-400 font-light">Just one final step before you connect.</p>
              </div>

              <label className="flex items-start gap-4 cursor-pointer group bg-white/[0.02] border border-white/5 p-5 rounded-2xl hover:bg-white/[0.04] transition-colors">
                <div className="relative flex items-center justify-center w-6 h-6 mt-0.5 shrink-0">
                  <input 
                    type="checkbox" 
                    className="peer sr-only"
                    checked={formData.ageConfirmed}
                    onChange={(e) => setFormData({ ...formData, ageConfirmed: e.target.checked })}
                  />
                  <div className="w-6 h-6 border-2 border-slate-600 rounded-lg peer-checked:bg-rose-500 peer-checked:border-rose-500 transition-all duration-300" />
                  <CheckCircle2 className="absolute w-4 h-4 text-white opacity-0 peer-checked:opacity-100 transition-opacity duration-300" />
                </div>
                <span className="text-slate-300 text-sm leading-relaxed font-light">
                  I confirm that I am <strong className="text-white font-medium">18 years or older</strong> and agree to the Terms of Service. I understand ChatNova is a random chat platform and I will follow community guidelines.
                </span>
              </label>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-10 flex gap-4">
          {step > 1 && (
            <button 
              onClick={() => setStep(step - 1)}
              className="px-6 py-4 rounded-2xl bg-white/[0.03] border border-white/[0.08] text-white font-medium hover:bg-white/[0.08] transition-colors"
            >
              Back
            </button>
          )}
          <button 
            onClick={handleNext}
            disabled={(step === 2 && !formData.gender) || (step === 4 && !formData.ageConfirmed)}
            className="flex-1 py-4 rounded-2xl bg-gradient-to-r from-rose-600 via-pink-500 to-orange-500 text-white font-semibold text-lg shadow-[0_0_20px_rgba(244,63,94,0.3)] hover:shadow-[0_0_30px_rgba(244,63,94,0.5)] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 group"
          >
            {step === 4 ? 'Complete Setup' : 'Continue'}
            {step < 4 && <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
