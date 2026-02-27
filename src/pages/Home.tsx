import { useApp } from '../store';
import { IndianRupee, ArrowRight, ShieldCheck, PieChart, Users, User, Sparkles, Search } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'motion/react';

export function Home() {
  const { leaders, user } = useApp();
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q')?.toLowerCase() || '';

  const filteredLeaders = leaders.filter(leader => 
    leader.name.toLowerCase().includes(query) ||
    leader.state.toLowerCase().includes(query) ||
    leader.party.toLowerCase().includes(query) ||
    leader.role.toLowerCase().includes(query)
  );

  const formatMoney = (amount: number) => {
    return `₹${amount.toLocaleString('en-IN')} Cr`;
  };

  const getPartyGradient = (party: string) => {
    if (party.includes('BJP')) return 'party-gradient-bjp';
    if (party.includes('INC')) return 'party-gradient-inc';
    if (party.includes('AAP')) return 'party-gradient-aap';
    if (party.includes('AITC') || party.includes('TMC')) return 'party-gradient-tmc';
    return 'party-gradient-default';
  };

  const getPartyColor = (party: string) => {
    if (party.includes('BJP')) return 'text-orange-400';
    if (party.includes('INC')) return 'text-sky-400';
    if (party.includes('AAP')) return 'text-emerald-400';
    if (party.includes('AITC') || party.includes('TMC')) return 'text-green-400';
    return 'text-purple-400';
  };

  if (!user) {
    return (
      <div className="relative min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center overflow-hidden bg-transparent text-white">
        {/* Elegant Luxury Background Gradients */}
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-purple-900/20 blur-[150px] mix-blend-screen" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] rounded-full bg-rose-900/15 blur-[150px] mix-blend-screen" />
        <div className="absolute top-[20%] right-[20%] w-[40%] h-[40%] rounded-full bg-[#D4AF37]/15 blur-[120px] mix-blend-screen" />

        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-[0.03] pointer-events-none" />

        <div className="relative z-10 text-center max-w-5xl px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md mb-8">
              <Sparkles className="w-4 h-4 text-[#D4AF37]" />
              <span className="text-sm font-medium tracking-widest uppercase text-zinc-300">The New Standard of Transparency</span>
            </div>
            <h1 className="font-display text-7xl md:text-9xl font-black tracking-widest mb-6 gold-gradient-text drop-shadow-2xl uppercase leading-none">
              Preamble
            </h1>
            <p className="text-xl md:text-3xl text-zinc-400 mb-12 font-light max-w-3xl mx-auto leading-relaxed">
              Track the budgets, expenditures, and activities of India's top political leaders. <strong className="text-white font-medium">Transparency for the modern democracy.</strong>
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link 
                to="/login" 
                className="px-10 py-5 gold-bg text-[#050505] rounded-full font-bold text-lg hover:scale-105 transition-all flex items-center gap-3 shadow-[0_0_30px_rgba(212,175,55,0.4)] uppercase tracking-widest"
              >
                Enter Platform <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 1 }}
            className="mt-32 grid grid-cols-1 md:grid-cols-3 gap-8 text-left relative"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-[#030303] to-transparent z-10 pointer-events-none h-full w-full top-1/2" />
            
            <div className="p-8 rounded-3xl glass-panel group hover:bg-white/[0.05] transition-colors relative z-20">
              <div className="w-14 h-14 rounded-2xl bg-[#D4AF37]/10 flex items-center justify-center mb-6 border border-[#D4AF37]/20 group-hover:scale-110 transition-transform">
                <PieChart className="w-7 h-7 text-[#D4AF37]" />
              </div>
              <h3 className="text-2xl font-display font-bold mb-3 text-white">Budget Tracking</h3>
              <p className="text-zinc-400 leading-relaxed">See exactly how much is allocated and where it's being spent with precision.</p>
            </div>
            <div className="p-8 rounded-3xl glass-panel group hover:bg-white/[0.05] transition-colors relative z-20">
              <div className="w-14 h-14 rounded-2xl bg-[#D4AF37]/10 flex items-center justify-center mb-6 border border-[#D4AF37]/20 group-hover:scale-110 transition-transform">
                <ShieldCheck className="w-7 h-7 text-[#D4AF37]" />
              </div>
              <h3 className="text-2xl font-display font-bold mb-3 text-white">Accountability</h3>
              <p className="text-zinc-400 leading-relaxed">Hold leaders accountable with transparent, fact-checked expenditure data.</p>
            </div>
            <div className="p-8 rounded-3xl glass-panel group hover:bg-white/[0.05] transition-colors relative z-20">
              <div className="w-14 h-14 rounded-2xl bg-[#D4AF37]/10 flex items-center justify-center mb-6 border border-[#D4AF37]/20 group-hover:scale-110 transition-transform">
                <Users className="w-7 h-7 text-[#D4AF37]" />
              </div>
              <h3 className="text-2xl font-display font-bold mb-3 text-white">Public Forum</h3>
              <p className="text-zinc-400 leading-relaxed">Discuss policies and vote on important issues with citizens nationwide.</p>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  // Dashboard for logged in users
  return (
    <div className="container mx-auto px-4 py-12 max-w-7xl">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-white tracking-wide mb-3">Leader Budgets & Expenditures</h1>
          <p className="text-xl text-zinc-400 font-light">Track how public funds are being utilized across the nation.</p>
        </div>
      </div>

      {query && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10 p-5 bg-[#D4AF37]/10 border border-[#D4AF37]/30 rounded-2xl text-[#D4AF37] flex items-center gap-3 backdrop-blur-sm"
        >
          <Search className="w-5 h-5" />
          <p className="font-medium text-lg">Showing search results for: <span className="font-bold text-white">"{query}"</span></p>
        </motion.div>
      )}

      <div className="space-y-16">
        {filteredLeaders.map((leader, index) => {
          const percentSpent = Math.round((leader.budget.spent / leader.budget.allocated) * 100);
          const partyGradientClass = getPartyGradient(leader.party);
          const partyColorClass = getPartyColor(leader.party);

          return (
            <motion.div 
              key={leader.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="luxury-card rounded-[2.5rem] overflow-hidden group"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Leader Info Sidebar */}
                <div className={`lg:col-span-4 ${partyGradientClass} border-r border-white/5 p-10 text-white flex flex-col justify-between relative overflow-hidden`}>
                  <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />
                  
                  <div className="relative z-10">
                    <div className="w-28 h-28 rounded-3xl border border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.5)] mb-8 bg-black/40 flex items-center justify-center backdrop-blur-md group-hover:scale-105 transition-transform duration-500">
                      <User className="w-14 h-14 text-white/80" />
                    </div>
                    <h2 className="text-4xl font-display font-bold mb-3 text-white leading-tight">{leader.name}</h2>
                    <p className="text-[#D4AF37] font-medium text-xl mb-2 tracking-wide">{leader.role}</p>
                    <p className="flex items-center gap-2 text-lg">
                      <span className="text-zinc-300">{leader.state}</span>
                      <span className="text-zinc-600">•</span>
                      <span className={`font-bold ${partyColorClass}`}>{leader.party}</span>
                    </p>
                  </div>

                  <div className="relative z-10 mt-16 bg-black/40 rounded-3xl p-7 border border-white/5 backdrop-blur-md shadow-xl">
                    <div className="mb-6">
                      <p className="text-zinc-400 text-xs font-bold mb-2 uppercase tracking-[0.2em]">Total Allocated</p>
                      <p className="text-4xl font-bold text-white tracking-tight">{formatMoney(leader.budget.allocated)}</p>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs font-bold mb-3 uppercase tracking-[0.2em]">
                        <span className="text-zinc-400">Amount Spent</span>
                        <span className="text-[#D4AF37]">{percentSpent}%</span>
                      </div>
                      <div className="w-full bg-black/50 rounded-full h-2.5 mb-3 overflow-hidden border border-white/5">
                        <motion.div 
                          initial={{ width: 0 }}
                          whileInView={{ width: `${percentSpent}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.5, ease: "easeOut" }}
                          className="gold-bg h-full rounded-full relative overflow-hidden" 
                        >
                          <div className="absolute inset-0 bg-white/20 w-full h-full animate-[shimmer_2s_infinite]" style={{ transform: 'skewX(-20deg)' }} />
                        </motion.div>
                      </div>
                      <p className="text-2xl font-bold text-white tracking-tight">{formatMoney(leader.budget.spent)}</p>
                    </div>
                  </div>
                </div>

                {/* Expenditures List */}
                <div className="lg:col-span-8 p-10 bg-transparent">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 border-b border-white/5 pb-6 gap-4">
                    <h3 className="text-2xl font-display font-bold text-white flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-[#D4AF37]/10 border border-[#D4AF37]/20">
                        <IndianRupee className="w-6 h-6 text-[#D4AF37]" />
                      </div>
                      Key Expenditures Fact Check
                    </h3>
                    <Link 
                      to={`/leader/${leader.id}`}
                      className="text-sm font-bold text-[#D4AF37] hover:text-[#FBF5B7] flex items-center gap-2 transition-colors uppercase tracking-widest bg-[#D4AF37]/5 px-4 py-2 rounded-full border border-[#D4AF37]/20 hover:bg-[#D4AF37]/10"
                    >
                      Full Profile <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>

                  <div className="grid grid-cols-1 gap-5">
                    {leader.expenditures.map((exp) => (
                      <div key={exp.id} className="p-6 rounded-3xl bg-white/[0.02] border border-white/5 hover:border-[#D4AF37]/40 hover:bg-white/[0.04] transition-all duration-300 flex flex-col sm:flex-row gap-6">
                        {exp.imageUrl && (
                          <div className="w-full sm:w-40 h-48 sm:h-32 shrink-0 rounded-2xl overflow-hidden border border-white/10 relative group-hover:shadow-[0_0_20px_rgba(212,175,55,0.15)]">
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
                            <img 
                              src={exp.imageUrl} 
                              alt={exp.category} 
                              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-90 group-hover:opacity-100" 
                              referrerPolicy="no-referrer" 
                            />
                          </div>
                        )}
                        <div className="flex-1 flex flex-col justify-center">
                          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-3 gap-2">
                            <h4 className="text-xl font-bold text-white group-hover:text-[#D4AF37] transition-colors">{exp.category}</h4>
                            <span className="text-sm font-bold text-[#050505] gold-bg px-3 py-1.5 rounded-xl whitespace-nowrap shadow-sm self-start">
                              {formatMoney(exp.amount)}
                            </span>
                          </div>
                          <p className="text-zinc-400 leading-relaxed text-sm md:text-base">{exp.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}

        {filteredLeaders.length === 0 && (
          <div className="text-center py-24 glass-panel rounded-[3rem] border-dashed border-white/10">
            <div className="w-20 h-20 mx-auto bg-white/5 rounded-full flex items-center justify-center mb-6">
              <Search className="w-10 h-10 text-zinc-500" />
            </div>
            <p className="text-zinc-400 font-medium text-xl">No leaders found matching your search.</p>
          </div>
        )}
      </div>
    </div>
  );
}

