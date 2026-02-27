import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../store';
import { Landmark, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export function Login() {
  const [name, setName] = useState('');
  const { login } = useApp();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      login(name.trim());
      navigate('/');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-transparent p-4 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-purple-900/20 blur-[150px] mix-blend-screen" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] rounded-full bg-rose-900/15 blur-[150px] mix-blend-screen" />
      <div className="absolute top-[20%] right-[20%] w-[40%] h-[40%] rounded-full bg-[#D4AF37]/15 blur-[120px] mix-blend-screen" />
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-[0.03] pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full max-w-md luxury-card rounded-[2.5rem] p-10 relative z-10 overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#D4AF37]/10 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none" />
        
        <div className="flex justify-center mb-10 relative z-10">
          <div className="gold-bg text-[#050505] p-4 rounded-2xl shadow-[0_0_30px_rgba(212,175,55,0.4)]">
            <Landmark className="w-10 h-10" />
          </div>
        </div>
        
        <div className="text-center mb-10 relative z-10">
          <h1 className="text-4xl font-display font-black text-white tracking-wide mb-3">Join Preamble</h1>
          <p className="text-zinc-400 text-lg">Hold leaders accountable. Join the discussion.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
          <div>
            <label htmlFor="name" className="block text-xs font-bold text-zinc-400 mb-3 uppercase tracking-[0.2em]">
              Display Name
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Concerned Citizen"
              className="w-full px-5 py-4 rounded-2xl border border-white/10 bg-black/40 text-white placeholder-zinc-600 focus:bg-white/5 focus:outline-none focus:ring-1 focus:ring-[#D4AF37] focus:border-[#D4AF37] transition-all shadow-inner text-lg"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full flex items-center justify-center gap-3 gold-bg text-[#050505] py-4 px-6 rounded-2xl font-bold hover:scale-[1.02] transition-all shadow-[0_0_20px_rgba(212,175,55,0.3)] group uppercase tracking-widest text-sm"
          >
            Continue to Platform
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </form>

        <div className="mt-10 text-center text-xs text-zinc-500 uppercase tracking-wider relative z-10">
          By joining, you agree to our Terms of Service and Privacy Policy.
        </div>
      </motion.div>
    </div>
  );
}
