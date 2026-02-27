import { LeaderPost } from '../types';
import { formatDistanceToNow } from 'date-fns';
import { ArrowBigUp, ArrowBigDown, MessageSquare, Share2, ShieldCheck } from 'lucide-react';
import { useApp } from '../store';
import { Link } from 'react-router-dom';

export function LeaderPostCard({ post }: { post: LeaderPost }) {
  const { handleVote, leaders } = useApp();
  const leader = leaders.find(l => l.id === post.leaderId);

  if (!leader) return null;

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: `Decision by ${leader.name}`,
          text: post.content,
          url: window.location.href,
        });
      } else {
        await navigator.clipboard.writeText(`${post.content}\n- ${leader.name}`);
        alert('Decision copied to clipboard!');
      }
    } catch (error) {
      console.error('Error sharing:', error);
    }
  };

  return (
    <div className="luxury-card-red rounded-2xl p-4 sm:p-5 flex gap-3 sm:gap-4 transition-colors">
      {/* Vote Column */}
      <div className="flex flex-col items-center gap-1 pt-1">
        <button 
          onClick={() => handleVote(post.id, 'up')}
          className={`p-1 rounded hover:bg-white/5 transition-colors ${post.userVote === 'up' ? 'text-[var(--theme-primary)]' : 'text-zinc-500'}`}
        >
          <ArrowBigUp className="w-6 h-6" fill={post.userVote === 'up' ? 'currentColor' : 'none'} />
        </button>
        <span className={`text-sm font-bold ${post.userVote === 'up' ? 'text-[var(--theme-primary)]' : post.userVote === 'down' ? 'text-blue-400' : 'text-zinc-400'}`}>
          {post.votes}
        </span>
        <button 
          onClick={() => handleVote(post.id, 'down')}
          className={`p-1 rounded hover:bg-white/5 transition-colors ${post.userVote === 'down' ? 'text-blue-400' : 'text-zinc-500'}`}
        >
          <ArrowBigDown className="w-6 h-6" fill={post.userVote === 'down' ? 'currentColor' : 'none'} />
        </button>
      </div>

      {/* Content Column */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-2 text-xs text-zinc-500">
          <img 
            src={`https://ui-avatars.com/api/?name=${encodeURIComponent(leader.name)}&background=random`} 
            alt={leader.name} 
            className="w-6 h-6 rounded-full border border-white/10"
            referrerPolicy="no-referrer"
          />
          <Link to={`/leader/${leader.id}`} className="font-bold text-white hover:text-[var(--theme-primary)] transition-colors flex items-center gap-1">
            {leader.name}
            <ShieldCheck className="w-3 h-3 text-[var(--theme-primary)]" />
          </Link>
          <span className="hidden sm:inline bg-white/10 px-2 py-0.5 rounded text-[10px] uppercase tracking-wider">{leader.role}</span>
          <span>•</span>
          <span>{formatDistanceToNow(new Date(post.timestamp), { addSuffix: true })}</span>
        </div>

        <p className="text-zinc-200 text-sm sm:text-base leading-relaxed mb-4">
          {post.content}
        </p>

        <div className="flex items-center gap-4 text-zinc-500">
          <button className="flex items-center gap-1.5 text-xs font-medium hover:bg-white/5 hover:text-white px-2 py-1.5 rounded-md transition-colors group">
            <MessageSquare className="w-4 h-4 group-hover:text-[var(--theme-primary)] transition-colors" />
            <span className="group-hover:text-[var(--theme-primary)] transition-colors">Discuss</span>
          </button>
          <button 
            onClick={handleShare}
            className="flex items-center gap-1.5 text-xs font-medium hover:bg-white/5 hover:text-white px-2 py-1.5 rounded-md transition-colors group"
          >
            <Share2 className="w-4 h-4 group-hover:text-[var(--theme-primary)] transition-colors" />
            <span className="group-hover:text-[var(--theme-primary)] transition-colors">Share</span>
          </button>
        </div>
      </div>
    </div>
  );
}
