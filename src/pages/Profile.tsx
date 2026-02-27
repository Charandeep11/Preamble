import { useApp } from '../store';
import { Link, Navigate } from 'react-router-dom';
import { User, MapPin, Building2, Briefcase, ArrowRight, LogOut, ShieldCheck } from 'lucide-react';

export function Profile() {
  const { user, leaders, logout } = useApp();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const followedLeaders = leaders.filter(leader => user.following.includes(leader.id));

  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      <div className="luxury-card rounded-[2.5rem] p-8 md:p-12 mb-12 flex flex-col md:flex-row items-center gap-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--theme-primary)]/5 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />
        
        <div className="w-32 h-32 rounded-full theme-bg p-1 shadow-[0_0_30px_var(--theme-glow)] shrink-0">
          <img 
            src={user.avatarUrl} 
            alt={user.name} 
            className="w-full h-full object-cover rounded-full border-4 border-[#050505]"
            referrerPolicy="no-referrer"
          />
        </div>
        
        <div className="flex-1 text-center md:text-left z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-4">
            <ShieldCheck className="w-4 h-4 text-[var(--theme-primary)]" />
            <span className="text-xs font-bold tracking-widest uppercase text-zinc-300">Verified Citizen</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-display font-black text-white tracking-wide mb-2">
            {user.name}
          </h1>
          <p className="text-zinc-400 font-medium">Following {user.following.length} leaders</p>
        </div>

        <button 
          onClick={logout}
          className="px-6 py-3 rounded-xl border border-red-500/30 text-red-400 hover:bg-red-500/10 hover:border-red-500/50 transition-all flex items-center gap-2 font-bold text-sm tracking-widest uppercase z-10"
        >
          <LogOut className="w-4 h-4" /> Sign Out
        </button>
      </div>

      <div className="mb-8">
        <h2 className="text-2xl font-display font-bold text-white flex items-center gap-3">
          <div className="p-2 rounded-lg bg-[var(--theme-primary)]/10 border border-[var(--theme-primary)]/20">
            <User className="w-5 h-5 text-[var(--theme-primary)]" />
          </div>
          Following
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {followedLeaders.length > 0 ? (
          followedLeaders.map(leader => (
            <Link 
              key={leader.id}
              to={`/leader/${leader.id}`}
              className="luxury-card rounded-[2rem] p-6 group hover:border-[var(--theme-primary)]/30 transition-all flex items-center gap-6"
            >
              <div className="w-16 h-16 rounded-full bg-[#050505] border border-white/10 flex items-center justify-center shrink-0 group-hover:border-[var(--theme-primary)]/50 transition-colors">
                <User className="w-8 h-8 text-zinc-600" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-xl font-bold text-white mb-1 group-hover:text-[var(--theme-primary)] transition-colors truncate">
                  {leader.name}
                </h3>
                <div className="flex items-center gap-3 text-xs font-medium text-zinc-400">
                  <span className="flex items-center gap-1 truncate">
                    <Briefcase className="w-3 h-3 text-[var(--theme-primary)]" />
                    {leader.role}
                  </span>
                  <span className="flex items-center gap-1 truncate">
                    <Building2 className="w-3 h-3 text-[var(--theme-primary)]" />
                    {leader.party}
                  </span>
                </div>
              </div>
              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-[var(--theme-primary)] group-hover:text-[#050505] transition-all shrink-0">
                <ArrowRight className="w-5 h-5" />
              </div>
            </Link>
          ))
        ) : (
          <div className="col-span-full text-center py-16 glass-panel rounded-[2rem] border-dashed border-white/10">
            <div className="w-16 h-16 mx-auto bg-white/5 rounded-full flex items-center justify-center mb-4">
              <User className="w-8 h-8 text-zinc-500" />
            </div>
            <p className="text-zinc-400 font-medium text-lg mb-6">You aren't following any leaders yet.</p>
            <Link 
              to="/"
              className="inline-flex items-center gap-2 px-6 py-3 theme-bg text-[#050505] text-sm font-bold rounded-xl hover:scale-105 transition-all uppercase tracking-widest shadow-[0_0_15px_var(--theme-shadow)]"
            >
              Explore Leaders <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
