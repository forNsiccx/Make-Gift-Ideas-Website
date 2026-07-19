import React, { useState } from 'react';
import { GiftIdea } from '../types';
import { Bookmark, BookmarkCheck, ExternalLink, MessageSquareText } from 'lucide-react';

interface GiftCardProps {
  gift: GiftIdea;
  isSaved: boolean;
  onSaveToggle: (gift: GiftIdea) => void;
  relationship?: string;
  occasion?: string;
}

export const GiftCard: React.FC<GiftCardProps> = ({ gift, isSaved, onSaveToggle, relationship, occasion }) => {
  const [message, setMessage] = useState<string | null>(null);
  const [loadingMsg, setLoadingMsg] = useState(false);

  const generateMessage = async () => {
    if (message) return;
    setLoadingMsg(true);
    try {
      const res = await fetch('/api/generate-message', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ giftName: gift.name, relationship, occasion })
      });
      const data = await res.json();
      if (data.message) {
        setMessage(data.message);
      }
    } catch (e) {
      console.error(e);
    }
    setLoadingMsg(false);
  };

  const searchQuery = encodeURIComponent(gift.name);
  const shopUrl = `https://www.amazon.com/s?k=${searchQuery}`;
  const imageUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent('Product photography of ' + gift.name + ', high quality, clean background')}?width=400&height=300&nologo=true`;

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 p-0 flex flex-col h-full hover:shadow-md transition-shadow overflow-hidden">
      <div className="h-48 w-full bg-slate-100 dark:bg-slate-800 relative">
        <img 
          src={imageUrl} 
          alt={gift.name} 
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute top-3 right-3">
          <span className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-emerald-500/90 text-white text-sm font-bold shadow-sm backdrop-blur-md">
            {gift.price}
          </span>
        </div>
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-xl font-medium text-slate-800 dark:text-slate-100 leading-tight pr-4">{gift.name}</h3>
        </div>
        
        <p className="text-slate-600 dark:text-slate-400 mb-6 flex-grow">{gift.description}</p>
        
        {message && (
          <div className="mb-4 p-4 bg-indigo-50/50 dark:bg-indigo-500/10 rounded-xl border border-indigo-100/50 dark:border-indigo-500/20 text-sm text-indigo-900 dark:text-indigo-200 relative">
            <p className="italic">"{message}"</p>
          </div>
        )}

        <div className="flex flex-col gap-2 mt-auto pt-4 border-t border-slate-50 dark:border-slate-800/50">
          <a 
            href={shopUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2 py-2.5 bg-[#FF9900] text-slate-900 rounded-xl font-medium hover:bg-[#FF9900]/90 transition-colors"
          >
            <span>Search on Amazon</span>
            <ExternalLink size={16} />
          </a>
        
        <div className="flex gap-2">
          <button
            onClick={() => onSaveToggle(gift)}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl font-medium transition-colors ${
              isSaved 
                ? 'bg-rose-50 dark:bg-rose-500/10 text-rose-600 dark:text-rose-400 hover:bg-rose-100 dark:hover:bg-rose-500/20' 
                : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
            }`}
          >
            {isSaved ? <BookmarkCheck size={18} /> : <Bookmark size={18} />}
            <span>{isSaved ? 'Saved' : 'Save'}</span>
          </button>

          <button
            onClick={generateMessage}
            disabled={loadingMsg}
            className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-indigo-50 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-400 rounded-xl font-medium hover:bg-indigo-100 dark:hover:bg-indigo-500/20 transition-colors disabled:opacity-50"
            title="Generate card message"
          >
            <MessageSquareText size={18} />
            <span>{loadingMsg ? 'Writing...' : 'Message'}</span>
          </button>
        </div>
      </div>
      </div>
    </div>
  );
}
