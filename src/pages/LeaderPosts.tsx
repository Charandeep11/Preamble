import { useApp } from '../store';
import { LeaderPostCard } from '../components/LeaderPostCard';
import { Activity, SearchX } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'motion/react';

export function LeaderPosts() {
  const { leaderPosts, leaders } = useApp();
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q')?.toLowerCase() || '';

  const filteredPosts = leaderPosts.filter(post => {
    const matchesContent = post.content.toLowerCase().includes(query);
    const leader = leaders.find(l => l.id === post.leaderId);
    const matchesLeader = leader && (
      leader.name.toLowerCase().includes(query) ||
      leader.state.toLowerCase().includes(query)
    );
    return matchesContent || matchesLeader;
  }).sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      <div className="flex items-center justify-between mb-12">
        <div className="flex items-center gap-4">
          <div className="p-4 theme-bg rounded-2xl text-white shadow-[0_0_20px_var(--theme-glow)]">
            <Activity className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-4xl font-display font-bold text-white tracking-wide mb-2">Leader Decisions</h1>
            <p className="text-zinc-400">Recent announcements and actions from national and state leaders. Vote on their decisions.</p>
          </div>
        </div>
      </div>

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
              <LeaderPostCard post={post} />
            </motion.div>
          ))
        ) : (
          <div className="text-center py-24 glass-panel rounded-[3rem] border-dashed border-white/10">
            <div className="w-20 h-20 mx-auto bg-white/5 rounded-full flex items-center justify-center mb-6">
              <SearchX className="w-10 h-10 text-zinc-500" />
            </div>
            <p className="text-zinc-400 font-medium text-xl">No decisions found matching your search.</p>
          </div>
        )}
      </div>
    </div>
  );
}
