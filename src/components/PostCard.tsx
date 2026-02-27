import { Post } from '../types';
import { formatDistanceToNow } from 'date-fns';
import { Heart, Repeat2, MessageCircle, Share, Trash2 } from 'lucide-react';
import { useApp } from '../store';
import { Link } from 'react-router-dom';
import { useState } from 'react';

export function PostCard({ post, showLeaderInfo = true }: { post: Post, showLeaderInfo?: boolean }) {
  const { user, handleLike, handleRetweet, addReply, deletePost, deleteReply, leaders } = useApp();
  const leader = leaders.find(l => l.id === post.leaderId);
  const [isReplying, setIsReplying] = useState(false);
  const [replyContent, setReplyContent] = useState('');

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: `Post by ${post.author.name}`,
          text: post.content,
          url: window.location.href,
        });
      } else {
        await navigator.clipboard.writeText(`${post.content}\n- ${post.author.name}`);
        alert('Post copied to clipboard!');
      }
    } catch (error) {
      console.error('Error sharing:', error);
    }
  };

  const submitReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyContent.trim()) return;
    addReply(post.id, replyContent);
    setReplyContent('');
    setIsReplying(false);
  };

  return (
    <div className="luxury-card rounded-2xl p-4 sm:p-5 transition-colors border-b border-white/5">
      <div className="flex gap-3 sm:gap-4">
        {/* Avatar */}
        <div className="shrink-0">
          <img 
            src={post.author.avatarUrl} 
            alt={post.author.name} 
            className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-white/10"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center gap-2">
              <span className="font-bold text-white truncate">{post.author.name}</span>
              <span className="text-zinc-500 text-sm truncate hidden sm:inline">@{post.author.name.toLowerCase().replace(/\s/g, '')}</span>
              <span className="text-zinc-500 text-sm">•</span>
              <span className="text-zinc-500 text-sm whitespace-nowrap">{formatDistanceToNow(new Date(post.timestamp), { addSuffix: true })}</span>
            </div>
            {user && user.name === post.author.name && (
              <button 
                onClick={() => deletePost(post.id)}
                className="text-zinc-500 hover:text-red-500 transition-colors p-1"
                title="Delete post"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
          </div>

          {showLeaderInfo && leader && (
            <div className="mb-2">
              <span className="text-xs text-zinc-500">Replying to </span>
              <Link to={`/leader/${leader.id}`} className="text-xs font-medium text-[var(--theme-primary)] hover:underline">
                @{leader.name.toLowerCase().replace(/\s/g, '')}
              </Link>
            </div>
          )}

          <p className="text-zinc-200 text-sm sm:text-base leading-relaxed mb-4">
            {post.content}
          </p>

          <div className="flex items-center justify-between text-zinc-500 max-w-md mb-2">
            <button 
              onClick={() => setIsReplying(!isReplying)}
              className="flex items-center gap-2 text-xs sm:text-sm hover:text-[var(--theme-primary)] transition-colors group"
            >
              <div className="p-2 rounded-full group-hover:bg-[var(--theme-primary)]/10 transition-colors">
                <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <span>{post.replies}</span>
            </button>
            
            <button 
              onClick={() => handleRetweet(post.id)}
              className={`flex items-center gap-2 text-xs sm:text-sm transition-colors group ${post.userRetweeted ? 'text-green-500' : 'hover:text-green-500'}`}
            >
              <div className={`p-2 rounded-full transition-colors ${post.userRetweeted ? 'bg-green-500/10' : 'group-hover:bg-green-500/10'}`}>
                <Repeat2 className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <span>{post.retweets}</span>
            </button>

            <button 
              onClick={() => handleLike(post.id)}
              className={`flex items-center gap-2 text-xs sm:text-sm transition-colors group ${post.userLiked ? 'text-pink-500' : 'hover:text-pink-500'}`}
            >
              <div className={`p-2 rounded-full transition-colors ${post.userLiked ? 'bg-pink-500/10' : 'group-hover:bg-pink-500/10'}`}>
                <Heart className="w-4 h-4 sm:w-5 sm:h-5" fill={post.userLiked ? "currentColor" : "none"} />
              </div>
              <span>{post.likes}</span>
            </button>

            <button 
              onClick={handleShare}
              className="flex items-center gap-2 text-xs sm:text-sm hover:text-[var(--theme-primary)] transition-colors group"
            >
              <div className="p-2 rounded-full group-hover:bg-[var(--theme-primary)]/10 transition-colors">
                <Share className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
            </button>
          </div>

          {/* Reply Input */}
          {isReplying && (
            <form onSubmit={submitReply} className="mt-4 flex gap-3">
              <img 
                src={user?.avatarUrl || `https://ui-avatars.com/api/?name=User&background=random`} 
                alt="Your avatar" 
                className="w-8 h-8 rounded-full border border-white/10"
                referrerPolicy="no-referrer"
              />
              <div className="flex-1 flex flex-col items-end gap-2">
                <textarea
                  value={replyContent}
                  onChange={(e) => setReplyContent(e.target.value)}
                  placeholder="Post your reply"
                  className="w-full bg-black/50 border border-white/10 rounded-xl p-3 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-[var(--theme-primary)] focus:ring-1 focus:ring-[var(--theme-primary)] resize-none"
                  rows={2}
                />
                <div className="w-full text-xs text-zinc-500 px-1">
                  Please maintain respectful discourse. Posts containing hate speech, violence, or other forbidden content will be blocked.
                </div>
                <button 
                  type="submit"
                  disabled={!replyContent.trim()}
                  className="px-4 py-1.5 bg-[var(--theme-primary)] text-white text-sm font-bold rounded-full hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Reply
                </button>
              </div>
            </form>
          )}

          {/* Replies List */}
          {post.repliesList && post.repliesList.length > 0 && (
            <div className="mt-4 space-y-4 border-t border-white/5 pt-4">
              {post.repliesList.map(reply => (
                <div key={reply.id} className="flex gap-3">
                  <img 
                    src={reply.author.avatarUrl} 
                    alt={reply.author.name} 
                    className="w-8 h-8 rounded-full border border-white/10"
                    referrerPolicy="no-referrer"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-white text-sm truncate">{reply.author.name}</span>
                        <span className="text-zinc-500 text-xs truncate hidden sm:inline">@{reply.author.name.toLowerCase().replace(/\s/g, '')}</span>
                        <span className="text-zinc-500 text-xs">•</span>
                        <span className="text-zinc-500 text-xs whitespace-nowrap">{formatDistanceToNow(new Date(reply.timestamp), { addSuffix: true })}</span>
                      </div>
                      {user && user.name === reply.author.name && (
                        <button 
                          onClick={() => deleteReply(post.id, reply.id)}
                          className="text-zinc-500 hover:text-red-500 transition-colors p-1"
                          title="Delete reply"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                    <p className="text-zinc-300 text-sm leading-relaxed">
                      {reply.content}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
