import { useApp } from '../store';
import { PostCard } from '../components/PostCard';
import { TrendingUp, SearchX, MessageSquarePlus } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { useState } from 'react';

export function Posts() {
  const { posts, leaders, user, addPost } = useApp();
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q')?.toLowerCase() || '';
  const [newPostContent, setNewPostContent] = useState('');
  const [selectedLeaderId, setSelectedLeaderId] = useState(leaders[0]?.id || '');

  const filteredPosts = posts.filter(post => {
    const matchesContent = post.content.toLowerCase().includes(query);
    const leader = leaders.find(l => l.id === post.leaderId);
    const matchesLeader = leader && (
      leader.name.toLowerCase().includes(query) ||
      leader.state.toLowerCase().includes(query)
    );
    return matchesContent || matchesLeader;
  }).sort((a, b) => b.votes - a.votes);

  const handlePostSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPostContent.trim() && selectedLeaderId) {
      addPost(selectedLeaderId, newPostContent);
      setNewPostContent('');
    }
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      <div className="flex items-center justify-between mb-12">
        <div className="flex items-center gap-4">
          <div className="p-4 theme-bg rounded-2xl text-white shadow-[0_0_20px_var(--theme-glow)]">
            <TrendingUp className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-4xl font-display font-bold text-white tracking-wide mb-2">Public Discussions</h1>
            <p className="text-zinc-400">Join the conversation and share your thoughts on leader policies.</p>
          </div>
        </div>
      </div>

      {user && (
        <motion.form 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          onSubmit={handlePostSubmit} 
          className="luxury-card rounded-[2.5rem] p-8 mb-12 relative overflow-hidden focus-within:border-[var(--theme-primary)] focus-within:shadow-[0_0_30px_var(--theme-shadow)] transition-all"
        >
          <div className="absolute top-0 left-0 w-2 h-full theme-bg" />
          <h3 className="text-2xl font-display font-bold text-white mb-6 flex items-center gap-3">
            <MessageSquarePlus className="w-6 h-6 text-[var(--theme-primary)]" />
            Start a discussion
          </h3>
          <div className="space-y-6">
            <div>
              <select 
                value={selectedLeaderId}
                onChange={(e) => setSelectedLeaderId(e.target.value)}
                className="w-full p-4 rounded-2xl border border-white/10 bg-black/40 text-white focus:bg-white/5 focus:ring-1 focus:ring-[var(--theme-primary)] focus:border-[var(--theme-primary)] outline-none transition-all shadow-inner"
              >
                {leaders.map(l => (
                  <option key={l.id} value={l.id} className="bg-[#050505]">{l.name} ({l.role}, {l.state})</option>
                ))}
              </select>
            </div>
            <textarea
              value={newPostContent}
              onChange={(e) => setNewPostContent(e.target.value)}
              placeholder="Share your thoughts on their policies or budget..."
              className="w-full min-h-[150px] p-5 rounded-2xl border border-white/10 bg-black/40 text-white placeholder-zinc-600 focus:bg-white/5 focus:ring-1 focus:ring-[var(--theme-primary)] focus:border-[var(--theme-primary)] outline-none transition-all resize-none shadow-inner"
              required
            />
            <div className="flex justify-between items-center pt-2">
              <div className="flex items-center gap-3 text-sm font-bold text-zinc-400 uppercase tracking-widest">
                <img src={user.avatarUrl} alt="You" className="w-10 h-10 rounded-full border border-white/20 shadow-sm" referrerPolicy="no-referrer" />
                Posting publicly
              </div>
              <button 
                type="submit"
                disabled={!newPostContent.trim()}
                className="px-8 py-4 theme-bg text-white font-bold rounded-2xl hover:scale-105 transition-all disabled:opacity-50 disabled:hover:scale-100 shadow-[0_0_20px_var(--theme-shadow)] uppercase tracking-widest text-sm"
              >
                Post Discussion
              </button>
            </div>
          </div>
        </motion.form>
      )}

      {query && (
        <div className="mb-10 p-5 bg-[var(--theme-primary)]/10 border border-[var(--theme-primary)]/30 rounded-2xl text-[var(--theme-primary)] flex items-center gap-3 backdrop-blur-sm">
          <SearchX className="w-5 h-5" />
          <p className="font-medium text-lg">Showing search results for: <span className="font-bold text-white">"{query}"</span></p>
        </div>
      )}

      <div className="space-y-8">
        {filteredPosts.length > 0 ? (
          filteredPosts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <PostCard post={post} />
            </motion.div>
          ))
        ) : (
          <div className="text-center py-24 glass-panel rounded-[3rem] border-dashed border-white/10">
            <div className="w-20 h-20 mx-auto bg-white/5 rounded-full flex items-center justify-center mb-6">
              <SearchX className="w-10 h-10 text-zinc-500" />
            </div>
            <p className="text-zinc-400 font-medium text-xl">No discussions found matching your search.</p>
          </div>
        )}
      </div>
    </div>
  );
}
