export type Leader = {
  id: string;
  name: string;
  role: string;
  state: string;
  party: string;
  gender: 'male' | 'female';
  budget: {
    allocated: number; // in Crores INR
    spent: number;
  };
  expenditures: {
    id: string;
    category: string;
    amount: number;
    description: string;
    imageUrl?: string;
  }[];
};

export type Reply = {
  id: string;
  author: {
    name: string;
    avatarUrl: string;
  };
  content: string;
  timestamp: string;
};

export type Post = {
  id: string;
  leaderId: string;
  author: {
    name: string;
    avatarUrl: string;
  };
  content: string;
  timestamp: string;
  likes: number;
  retweets: number;
  replies: number;
  repliesList?: Reply[];
  userLiked?: boolean;
  userRetweeted?: boolean;
};

export type LeaderPost = {
  id: string;
  leaderId: string;
  content: string;
  timestamp: string;
  votes: number;
  userVote?: 'up' | 'down';
};
