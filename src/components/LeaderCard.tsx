import { Leader } from '../types';
import { Link } from 'react-router-dom';
import { IndianRupee, MapPin, User } from 'lucide-react';

export function LeaderCard({ leader }: { leader: Leader }) {
  const formatMoney = (amount: number) => {
    return `₹${amount.toLocaleString('en-IN')} Cr`;
  };

  const percentSpent = Math.round((leader.budget.spent / leader.budget.allocated) * 100);

  return (
    <Link 
      to={`/leader/${leader.id}`}
      className="group block bg-white rounded-2xl border border-zinc-200 overflow-hidden hover:shadow-lg hover:border-indigo-200 transition-all duration-200"
    >
      <div className="aspect-[3/1] w-full bg-gradient-to-r from-indigo-500 to-purple-600 relative">
        <div className="absolute -bottom-10 left-6">
          <div className="w-20 h-20 rounded-full border-4 border-white bg-zinc-100 flex items-center justify-center text-zinc-400 shadow-sm">
            <User className="w-10 h-10" />
          </div>
        </div>
      </div>
      
      <div className="pt-12 px-6 pb-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-lg font-bold text-zinc-900 group-hover:text-indigo-600 transition-colors">
              {leader.name}
            </h3>
            <p className="text-sm font-medium text-zinc-500 flex items-center gap-1 mt-0.5">
              {leader.role} <span className="text-zinc-300">•</span> {leader.party}
            </p>
            <p className="text-xs text-zinc-400 flex items-center gap-1 mt-1">
              <MapPin className="w-3 h-3" /> {leader.state}
            </p>
          </div>
        </div>

        <div className="mt-6 p-4 bg-zinc-50 rounded-xl border border-zinc-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Budget Allocation</span>
            <span className="text-sm font-bold text-zinc-900 flex items-center">
              {formatMoney(leader.budget.allocated)}
            </span>
          </div>
          
          <div className="w-full bg-zinc-200 rounded-full h-2 mb-2 overflow-hidden">
            <div 
              className="bg-indigo-500 h-2 rounded-full transition-all duration-500" 
              style={{ width: `${percentSpent}%` }}
            ></div>
          </div>
          
          <div className="flex justify-between text-xs text-zinc-500">
            <span>{formatMoney(leader.budget.spent)} spent</span>
            <span>{percentSpent}% utilized</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
