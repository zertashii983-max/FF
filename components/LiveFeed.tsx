import React, { useEffect, useState } from 'react';
import { Globe, User } from 'lucide-react';
import { LiveFeedItem } from '../types';
import { MOCK_NAMES, MOCK_REGIONS, PACKAGES } from '../constants';

const generateFeedItem = (): LiveFeedItem => {
  const nameBase = MOCK_NAMES[Math.floor(Math.random() * MOCK_NAMES.length)];
  const name = `${nameBase}${Math.floor(Math.random() * 999)}`;
  const region = MOCK_REGIONS[Math.floor(Math.random() * MOCK_REGIONS.length)];
  const pkg = PACKAGES[Math.floor(Math.random() * PACKAGES.length)];
  
  return {
    id: Math.random().toString(36).substr(2, 9),
    username: name,
    region,
    amount: pkg.amount,
    timestamp: 'Just now',
    avatarChar: name.charAt(0),
  };
};

interface LiveFeedProps {
  newItem?: LiveFeedItem | null; // Allow parent to inject a real purchase
}

const LiveFeed: React.FC<LiveFeedProps> = ({ newItem }) => {
  const [feed, setFeed] = useState<LiveFeedItem[]>([]);

  // Initial population
  useEffect(() => {
    const initialItems = Array.from({ length: 4 }).map(generateFeedItem);
    setFeed(initialItems);
  }, []);

  // Inject real item if passed from props
  useEffect(() => {
    if (newItem) {
      setFeed(prev => [newItem, ...prev].slice(0, 6));
    }
  }, [newItem]);

  // Random background activity
  useEffect(() => {
    const interval = setInterval(() => {
      setFeed(prev => {
        const newGenerated = generateFeedItem();
        return [newGenerated, ...prev].slice(0, 6);
      });
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col gap-3">
      {feed.map((item) => (
        <div 
          key={item.id} 
          className="flex items-center justify-between p-3 rounded-xl bg-slate-900/50 border border-slate-800 hover:border-slate-700 transition-all animate-[fadeIn_0.5s_ease-out]"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center border border-slate-700 text-slate-300 font-bold shadow-inner">
              {item.avatarChar}
            </div>
            <div>
              <div className="text-sm font-bold text-slate-200">{item.username}</div>
              <div className="flex items-center gap-1 text-xs text-slate-500">
                <Globe size={10} />
                <span>{item.region}</span>
                <span className="mx-1">•</span>
                <span>{item.timestamp}</span>
              </div>
            </div>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-emerald-400 font-bold text-sm">+{item.amount}</span>
            <span className="text-[10px] text-slate-600 uppercase tracking-wider">Likes</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default LiveFeed;