import { useParams } from 'react-router-dom';
import { useApp } from '../store';
import { PostCard } from '../components/PostCard';
import { IndianRupee, MapPin, Building2, Briefcase, FileText, Send, User, ArrowRight, Check } from 'lucide-react';
import { useState } from 'react';

export function LeaderProfile() {
  const { id } = useParams<{ id: string }>();
  const { leaders, posts, addPost, user, toggleFollow } = useApp();
  const [newPostContent, setNewPostContent] = useState('');

  const leader = leaders.find(l => l.id === id);
  const leaderPosts = posts.filter(p => p.leaderId === id).sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

  if (!leader) {
    return <div className="container mx-auto p-8 text-center text-zinc-500">Leader not found</div>;
  }

  const formatMoney = (amount: number) => {
    return `₹${amount.toLocaleString('en-IN')} Cr`;
  };

  const percentSpent = Math.round((leader.budget.spent / leader.budget.allocated) * 100);

  const handlePostSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPostContent.trim()) {
      addPost(leader.id, newPostContent);
      setNewPostContent('');
    }
  };

  const isFollowing = user?.following?.includes(leader.id);

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      
      {/* Profile Header */}
      <div className="luxury-card rounded-[2.5rem] overflow-hidden mb-12 relative group">
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--theme-primary)]/5 via-transparent to-[var(--theme-primary)]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none" />
        <div className="h-48 sm:h-72 w-full bg-[#030303] relative border-b border-white/5 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-[var(--theme-primary)]/15 to-transparent opacity-60 mix-blend-screen" />
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-[0.05] pointer-events-none" />
          <div className="absolute -bottom-20 left-10 z-10">
            <div className="w-40 h-40 sm:w-48 sm:h-48 rounded-[2rem] border border-white/10 bg-black/60 flex items-center justify-center text-[var(--theme-primary)] shadow-[0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-xl group-hover:scale-105 transition-transform duration-700 rotate-3 hover:rotate-0">
              <User className="w-20 h-20 sm:w-24 sm:h-24 opacity-80" />
            </div>
          </div>
        </div>
        
        <div className="pt-28 px-10 pb-10 bg-[var(--bg-color)] relative z-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div>
              <h1 className="text-4xl sm:text-6xl font-display font-black text-white tracking-wide mb-4 leading-none">
                {leader.name}
              </h1>
              <div className="flex flex-wrap items-center gap-4 text-sm font-medium text-zinc-400">
                <span className="flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-xl shadow-sm">
                  <Briefcase className="w-4 h-4 text-[var(--theme-primary)]" />
                  {leader.role}
                </span>
                <span className="flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-xl shadow-sm">
                  <MapPin className="w-4 h-4 text-[var(--theme-primary)]" />
                  {leader.state}
                </span>
                <span className="flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-xl shadow-sm">
                  <Building2 className="w-4 h-4 text-[var(--theme-primary)]" />
                  {leader.party}
                </span>
              </div>
            </div>
            
            {user && (
              <button 
                onClick={() => toggleFollow(leader.id)}
                className={`px-8 py-4 font-bold rounded-2xl hover:scale-105 transition-all uppercase tracking-widest text-sm flex items-center gap-2 ${
                  isFollowing 
                    ? 'bg-white/10 text-white border border-white/20' 
                    : 'theme-bg text-[#050505] shadow-[0_0_20px_var(--theme-glow)]'
                }`}
              >
                {isFollowing ? (
                  <>
                    <Check className="w-4 h-4" /> Following
                  </>
                ) : (
                  <>
                    Follow Updates <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Column: Budget & Expenditures */}
        <div className="lg:col-span-5 space-y-10">
          
          <section className="luxury-card rounded-[2rem] p-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--theme-primary)]/5 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none" />
            <h2 className="text-2xl font-display font-bold text-white flex items-center gap-3 mb-8 border-b border-white/5 pb-5">
              <div className="p-2 rounded-lg bg-[var(--theme-primary)]/10 border border-[var(--theme-primary)]/20">
                <IndianRupee className="w-5 h-5 text-[var(--theme-primary)]" />
              </div>
              Budget Overview
            </h2>
            
            <div className="space-y-8 relative z-10">
              <div className="bg-black/40 p-6 rounded-2xl border border-white/5">
                <p className="text-xs font-bold text-zinc-400 mb-2 uppercase tracking-[0.2em]">Total Allocated</p>
                <p className="text-4xl font-bold text-white tracking-tight">{formatMoney(leader.budget.allocated)}</p>
              </div>
              
              <div className="bg-black/40 p-6 rounded-2xl border border-white/5">
                <div className="flex justify-between text-xs font-bold mb-3 uppercase tracking-[0.2em]">
                  <span className="text-zinc-400">Amount Spent</span>
                  <span className="text-[var(--theme-primary)]">{percentSpent}%</span>
                </div>
                <div className="w-full bg-black/60 rounded-full h-2.5 mb-4 overflow-hidden border border-white/5">
                  <div 
                    className="theme-bg h-full rounded-full transition-all duration-1000 ease-out relative overflow-hidden" 
                    style={{ width: `${percentSpent}%` }}
                  >
                    <div className="absolute inset-0 bg-white/20 w-full h-full animate-[shimmer_2s_infinite]" style={{ transform: 'skewX(-20deg)' }} />
                  </div>
                </div>
                <p className="text-3xl font-bold text-white tracking-tight">{formatMoney(leader.budget.spent)}</p>
              </div>
            </div>
          </section>

          <section className="luxury-card rounded-[2rem] p-8">
            <h2 className="text-2xl font-display font-bold text-white flex items-center gap-3 mb-8 border-b border-white/5 pb-5">
              <div className="p-2 rounded-lg bg-[var(--theme-primary)]/10 border border-[var(--theme-primary)]/20">
                <FileText className="w-5 h-5 text-[var(--theme-primary)]" />
              </div>
              Key Expenditures
            </h2>
            
            <div className="space-y-6">
              {leader.expenditures.map(exp => (
                <div key={exp.id} className="p-5 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-[var(--theme-primary)]/40 hover:bg-white/[0.04] transition-all duration-300 overflow-hidden group">
                  {exp.imageUrl && (
                    <div className="h-40 -mx-5 -mt-5 mb-5 overflow-hidden border-b border-white/5 relative">
                      <div className="absolute inset-0 bg-gradient-to-t from-[#050505] to-transparent z-10 opacity-80" />
                      <img 
                        src={exp.imageUrl} 
                        alt={exp.category} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 opacity-70 group-hover:opacity-100" 
                        referrerPolicy="no-referrer" 
                      />
                    </div>
                  )}
                  <div className="flex justify-between items-start mb-3 gap-2">
                    <h3 className="text-lg font-bold text-white group-hover:text-[var(--theme-primary)] transition-colors">{exp.category}</h3>
                    <span className="text-sm font-bold text-[#050505] theme-bg px-3 py-1 rounded-xl whitespace-nowrap shadow-sm">
                      {formatMoney(exp.amount)}
                    </span>
                  </div>
                  <p className="text-sm text-zinc-400 leading-relaxed">{exp.description}</p>
                </div>
              ))}
            </div>
          </section>

        </div>

        {/* Right Column: Discussions */}
        <div className="lg:col-span-7 space-y-8">
          
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-3xl font-display font-bold text-white tracking-wide">Public Discussion</h2>
            <span className="text-sm font-bold text-[var(--theme-primary)] bg-[var(--theme-primary)]/10 border border-[var(--theme-primary)]/20 px-4 py-1.5 rounded-full uppercase tracking-widest">
              {leaderPosts.length} Posts
            </span>
          </div>

          {/* Create Post Form */}
          {user && (
            <form onSubmit={handlePostSubmit} className="luxury-card rounded-[2rem] p-6 focus-within:border-[var(--theme-primary)]/50 focus-within:shadow-[0_0_20px_var(--theme-shadow)] transition-all relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1.5 h-full theme-bg" />
              <textarea
                value={newPostContent}
                onChange={(e) => setNewPostContent(e.target.value)}
                placeholder={`Share your thoughts on ${leader.name}'s budget or policies...`}
                className="w-full min-h-[120px] resize-none border-none focus:ring-0 p-4 text-white bg-black/20 rounded-xl placeholder-zinc-600 outline-none mb-4"
                required
              />
              <div className="text-xs text-zinc-500 mb-4 px-2">
                Please maintain respectful discourse. Posts containing hate speech, violence, or other forbidden content will be blocked.
              </div>
              <div className="flex justify-between items-center pt-4 border-t border-white/10">
                <div className="flex items-center gap-3 text-xs font-bold text-zinc-400 uppercase tracking-widest">
                  <img src={user.avatarUrl} alt="You" className="w-8 h-8 rounded-full border border-white/20 shadow-sm" referrerPolicy="no-referrer" />
                  Posting publicly
                </div>
                <button 
                  type="submit"
                  disabled={!newPostContent.trim()}
                  className="flex items-center gap-2 px-6 py-3 theme-bg text-[#050505] text-sm font-bold rounded-xl hover:scale-105 disabled:opacity-50 disabled:hover:scale-100 disabled:cursor-not-allowed transition-all uppercase tracking-widest shadow-[0_0_15px_var(--theme-shadow)]"
                >
                  <Send className="w-4 h-4" />
                  Post
                </button>
              </div>
            </form>
          )}

          <div className="space-y-5">
            {leaderPosts.length > 0 ? (
              leaderPosts.map(post => (
                <PostCard key={post.id} post={post} showLeaderInfo={false} />
              ))
            ) : (
              <div className="text-center py-16 glass-panel rounded-[2rem] border-dashed border-white/10">
                <p className="text-zinc-500 font-medium text-lg">No discussions yet. Be the first to post!</p>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
