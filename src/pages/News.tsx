import { Newspaper, ArrowRight, SearchX, Share2 } from 'lucide-react';
import { useApp } from '../store';
import { useSearchParams } from 'react-router-dom';

export function News() {
  const { leaders } = useApp();
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q')?.toLowerCase() || '';

  // Mock news data based on leaders
  const newsItems = [
    {
      id: 'n1',
      title: 'Union Budget 2024-25 Focuses on Infrastructure and Defense',
      source: 'National Daily',
      time: '2 hours ago',
      leaderId: 'pm-1',
      snippet: 'The newly announced budget allocates a massive ₹48.2 Lakh Crores, with significant portions dedicated to defense modernization and national highway development.',
      imageUrl: 'https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 'n2',
      title: 'UP Government Accelerates Expressway Projects',
      source: 'State Times',
      time: '5 hours ago',
      leaderId: 'cm-up',
      snippet: 'Chief Minister Yogi Adityanath reviews the progress of ongoing expressway projects, emphasizing timely completion to boost state connectivity and economic growth.',
      imageUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 'n3',
      title: 'Maharashtra Coastal Road Phase 1 Nears Completion',
      source: 'Mumbai Mirror',
      time: '1 day ago',
      leaderId: 'cm-mh',
      snippet: 'The ambitious coastal road project in Mumbai is seeing rapid progress. The state government has allocated ₹90,000 Cr for overall infrastructure development this year.',
      imageUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 'n4',
      title: 'Karnataka Guarantee Schemes Implementation Review',
      source: 'Deccan Herald',
      time: '1 day ago',
      leaderId: 'cm-ka',
      snippet: 'The state government is evaluating the fiscal impact and reach of its five guarantee schemes, which account for ₹52,000 Cr of the state budget.',
      imageUrl: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 'n5',
      title: 'West Bengal Enhances Social Welfare Programs',
      source: 'Bengal Gazette',
      time: '2 days ago',
      leaderId: 'cm-wb',
      snippet: 'Chief Minister Mamata Banerjee announces further expansion of the Lakshmir Bhandar scheme, aiming to empower more women across the state.',
      imageUrl: 'https://images.unsplash.com/photo-1532629345422-7515f3d16bb0?auto=format&fit=crop&q=80&w=800'
    }
  ];

  const filteredNews = newsItems.filter(news => {
    const leader = leaders.find(l => l.id === news.leaderId);
    return (
      news.title.toLowerCase().includes(query) ||
      news.snippet.toLowerCase().includes(query) ||
      news.source.toLowerCase().includes(query) ||
      (leader && leader.name.toLowerCase().includes(query)) ||
      (leader && leader.state.toLowerCase().includes(query))
    );
  });

  const handleShare = async (news: typeof newsItems[0]) => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: news.title,
          text: news.snippet,
          url: window.location.href,
        });
      } else {
        await navigator.clipboard.writeText(`${news.title}\n${news.snippet}`);
        alert('News copied to clipboard!');
      }
    } catch (error) {
      console.error('Error sharing:', error);
    }
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      <div className="flex items-center justify-between mb-12">
        <div className="flex items-center gap-4">
          <div className="p-4 theme-bg text-white rounded-2xl shadow-[0_0_20px_var(--theme-glow)]">
            <Newspaper className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-4xl font-display font-bold text-white tracking-wide mb-2">Political News</h1>
            <p className="text-zinc-400">Latest updates and developments regarding national and state leaders.</p>
          </div>
        </div>
      </div>

      {query && (
        <div className="mb-10 p-5 bg-[var(--theme-primary)]/10 border border-[var(--theme-primary)]/30 rounded-2xl text-[var(--theme-primary)] flex items-center gap-3 backdrop-blur-sm">
          <SearchX className="w-5 h-5" />
          <p className="font-medium text-lg">Showing search results for: <span className="font-bold text-white">"{query}"</span></p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {filteredNews.length > 0 ? (
          filteredNews.map((news, index) => {
            const relatedLeader = leaders.find(l => l.id === news.leaderId);
            // Make the first item span full width on large screens
            const isFeatured = index === 0;
            
            return (
              <div 
                key={news.id} 
                className={`luxury-card rounded-[2rem] overflow-hidden transition-all flex flex-col group ${isFeatured ? 'lg:col-span-2 lg:flex-row' : ''}`}
              >
                <div className={`${isFeatured ? 'lg:w-1/2' : 'w-full'} h-64 shrink-0 border-b lg:border-b-0 lg:border-r border-white/5 relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-color)] to-transparent z-10 opacity-60" />
                  <img 
                    src={news.imageUrl} 
                    alt={news.title} 
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-all duration-1000 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 z-20">
                    <span className="text-xs font-bold text-white theme-bg px-3 py-1.5 rounded-xl uppercase tracking-widest shadow-lg">
                      {news.source}
                    </span>
                  </div>
                </div>
                
                <div className={`p-8 flex flex-col justify-between flex-1 bg-[var(--bg-color)] relative ${isFeatured ? 'lg:w-1/2' : ''}`}>
                  <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--theme-primary)]/5 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none" />
                  
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-sm font-bold text-[var(--theme-primary)] tracking-widest uppercase">
                        {news.time}
                      </span>
                      <button 
                        onClick={() => handleShare(news)}
                        className="text-zinc-500 hover:text-[var(--theme-primary)] transition-colors p-2 rounded-full hover:bg-[var(--theme-primary)]/10"
                        title="Share news"
                      >
                        <Share2 className="w-4 h-4" />
                      </button>
                    </div>
                    <h2 className={`${isFeatured ? 'text-3xl' : 'text-2xl'} font-display font-bold text-white mb-4 leading-tight group-hover:text-[var(--theme-primary)] cursor-pointer transition-colors`}>
                      {news.title}
                    </h2>
                    <p className="text-zinc-400 leading-relaxed mb-6">
                      {news.snippet}
                    </p>
                  </div>
                  
                  {relatedLeader && (
                    <div className="flex items-center justify-between pt-6 border-t border-white/10 relative z-10">
                      <div className="flex items-center gap-3">
                        <span className="text-xs text-zinc-500 uppercase tracking-widest font-bold">Related:</span>
                        <span className="text-sm font-bold text-[var(--theme-primary)] bg-white/5 border border-white/10 px-3 py-1.5 rounded-xl">
                          {relatedLeader.name} ({relatedLeader.state})
                        </span>
                      </div>
                      <button className="text-[var(--theme-primary)] hover:text-white transition-colors p-2 rounded-full hover:bg-white/5">
                        <ArrowRight className="w-5 h-5" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })
        ) : (
          <div className="lg:col-span-2 text-center py-24 glass-panel rounded-[3rem] border-dashed border-white/10">
            <div className="w-20 h-20 mx-auto bg-white/5 rounded-full flex items-center justify-center mb-6">
              <SearchX className="w-10 h-10 text-zinc-500" />
            </div>
            <p className="text-zinc-400 font-medium text-xl">No news found matching your search.</p>
          </div>
        )}
      </div>
    </div>
  );
}
