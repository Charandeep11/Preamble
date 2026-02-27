import { createContext, useContext, useState, ReactNode } from 'react';
import { Leader, Post, LeaderPost } from './types';
import { initialLeaders, initialPosts, initialLeaderPosts } from './data';

export type User = {
  id: string;
  name: string;
  avatarUrl: string;
  following: string[]; // Array of leader IDs
};

type AppContextType = {
  leaders: Leader[];
  posts: Post[];
  leaderPosts: LeaderPost[];
  user: User | null;
  handleVote: (postId: string, voteType: 'up' | 'down') => void;
  handleLike: (postId: string) => void;
  handleRetweet: (postId: string) => void;
  addPost: (leaderId: string, content: string) => void;
  deletePost: (postId: string) => void;
  addReply: (postId: string, content: string) => void;
  deleteReply: (postId: string, replyId: string) => void;
  login: (name: string) => void;
  logout: () => void;
  toggleFollow: (leaderId: string) => void;
};

const AppContext = createContext<AppContextType | undefined>(undefined);

const FORBIDDEN_WORDS = [
  'kill', 'murder', 'assassinate', 'overthrow', 'bomb', 'terrorist', 
  'attack', 'violence', 'riot', 'rebellion', 'coup', 'blood', 'death'
];

const isContentSafe = (content: string) => {
  const lowerContent = content.toLowerCase();
  return !FORBIDDEN_WORDS.some(word => lowerContent.includes(word));
};

export function AppProvider({ children }: { children: ReactNode }) {
  const [leaders] = useState<Leader[]>(initialLeaders);
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [leaderPosts, setLeaderPosts] = useState<LeaderPost[]>(initialLeaderPosts);
  const [user, setUser] = useState<User | null>(null);

  const login = (name: string) => {
    setUser({
      id: `u${Date.now()}`,
      name,
      avatarUrl: `https://picsum.photos/seed/${name}/100/100`,
      following: []
    });
  };

  const logout = () => {
    setUser(null);
  };

  const toggleFollow = (leaderId: string) => {
    if (!user) return;
    setUser(prev => {
      if (!prev) return prev;
      const isFollowing = prev.following.includes(leaderId);
      return {
        ...prev,
        following: isFollowing 
          ? prev.following.filter(id => id !== leaderId)
          : [...prev.following, leaderId]
      };
    });
  };

  const handleVote = (postId: string, voteType: 'up' | 'down') => {
    if (!user) {
      alert("Please login to vote!");
      return;
    }

    setLeaderPosts(currentPosts => 
      currentPosts.map(post => {
        if (post.id === postId) {
          let newVotes = post.votes;
          let newUserVote = post.userVote;

          if (post.userVote === voteType) {
            // Undo vote
            newVotes += voteType === 'up' ? -1 : 1;
            newUserVote = undefined;
          } else {
            // Change or new vote
            if (post.userVote) {
              // Changing vote (e.g., from down to up means +2)
              newVotes += voteType === 'up' ? 2 : -2;
            } else {
              // New vote
              newVotes += voteType === 'up' ? 1 : -1;
            }
            newUserVote = voteType;
          }

          return { ...post, votes: newVotes, userVote: newUserVote };
        }
        return post;
      })
    );
  };

  const handleLike = (postId: string) => {
    if (!user) {
      alert("Please login to like!");
      return;
    }

    setPosts(currentPosts => 
      currentPosts.map(post => {
        if (post.id === postId) {
          const isLiked = post.userLiked;
          return { 
            ...post, 
            likes: isLiked ? post.likes - 1 : post.likes + 1, 
            userLiked: !isLiked 
          };
        }
        return post;
      })
    );
  };

  const handleRetweet = (postId: string) => {
    if (!user) {
      alert("Please login to retweet!");
      return;
    }

    setPosts(currentPosts => 
      currentPosts.map(post => {
        if (post.id === postId) {
          const isRetweeted = post.userRetweeted;
          return { 
            ...post, 
            retweets: isRetweeted ? post.retweets - 1 : post.retweets + 1, 
            userRetweeted: !isRetweeted 
          };
        }
        return post;
      })
    );
  };

  const addPost = (leaderId: string, content: string) => {
    if (!user) {
      alert("Please login to post!");
      return;
    }

    if (!isContentSafe(content)) {
      alert("Your post contains flagged words and violates our community guidelines for respectful and safe discourse.");
      return;
    }

    const newPost: Post = {
      id: `p${Date.now()}`,
      leaderId,
      author: {
        name: user.name,
        avatarUrl: user.avatarUrl
      },
      content,
      timestamp: new Date().toISOString(),
      likes: 0,
      retweets: 0,
      replies: 0,
      repliesList: [],
      userLiked: false,
      userRetweeted: false
    };
    setPosts(prev => [newPost, ...prev]);
  };

  const deletePost = (postId: string) => {
    if (!user) return;
    setPosts(prev => prev.filter(post => post.id !== postId));
  };

  const addReply = (postId: string, content: string) => {
    if (!user) {
      alert("Please login to reply!");
      return;
    }

    if (!isContentSafe(content)) {
      alert("Your reply contains flagged words and violates our community guidelines for respectful and safe discourse.");
      return;
    }

    setPosts(currentPosts => 
      currentPosts.map(post => {
        if (post.id === postId) {
          const newReply = {
            id: `r${Date.now()}`,
            author: {
              name: user.name,
              avatarUrl: user.avatarUrl
            },
            content,
            timestamp: new Date().toISOString()
          };
          return {
            ...post,
            replies: post.replies + 1,
            repliesList: [...(post.repliesList || []), newReply]
          };
        }
        return post;
      })
    );
  };

  const deleteReply = (postId: string, replyId: string) => {
    if (!user) return;
    
    setPosts(currentPosts => 
      currentPosts.map(post => {
        if (post.id === postId && post.repliesList) {
          const updatedReplies = post.repliesList.filter(reply => reply.id !== replyId);
          return {
            ...post,
            replies: updatedReplies.length,
            repliesList: updatedReplies
          };
        }
        return post;
      })
    );
  };

  return (
    <AppContext.Provider value={{ leaders, posts, leaderPosts, user, handleVote, handleLike, handleRetweet, addPost, deletePost, addReply, deleteReply, login, logout, toggleFollow }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}

