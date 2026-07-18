import { useState, useEffect } from 'react';
import { GiftIdea } from '../types';
import { GiftCard } from '../components/GiftCard';
import { Link } from 'react-router-dom';
import { ArrowLeft, Gift } from 'lucide-react';

export function Saved() {
  const [savedIdeas, setSavedIdeas] = useState<GiftIdea[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('makegiftideas_saved');
    if (saved) {
      setSavedIdeas(JSON.parse(saved));
    }
  }, []);

  const saveToLocal = (updatedSaved: GiftIdea[]) => {
    localStorage.setItem('makegiftideas_saved', JSON.stringify(updatedSaved));
    setSavedIdeas(updatedSaved);
  };

  const toggleSave = (gift: GiftIdea) => {
    const updated = savedIdeas.filter(g => g.id !== gift.id);
    saveToLocal(updated);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pb-20">
      <section className="bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 pt-12 pb-12 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-2">
              Saved Ideas
            </h1>
            <p className="text-slate-600 dark:text-slate-400">Your personalized collection of gift ideas.</p>
          </div>
          <Link to="/" className="inline-flex items-center gap-2 text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/30 px-4 py-2 rounded-xl font-medium hover:bg-indigo-100 dark:hover:bg-indigo-900/50 transition-colors">
            <ArrowLeft size={16} /> Back to Generator
          </Link>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        {savedIdeas.length === 0 ? (
          <div className="text-center py-20 bg-white dark:bg-slate-900 rounded-3xl border border-dashed border-slate-300 dark:border-slate-700">
            <div className="mx-auto w-16 h-16 bg-slate-50 dark:bg-slate-800 text-slate-400 dark:text-slate-500 rounded-full flex items-center justify-center mb-4">
              <Gift size={32} />
            </div>
            <h2 className="text-xl font-bold text-slate-800 dark:text-slate-200 mb-2">No saved ideas yet</h2>
            <p className="text-slate-500 dark:text-slate-400 mb-6 max-w-md mx-auto">
              When you find a gift idea you love, click the "Save" button to keep it here for later. All saves are stored securely on your device.
            </p>
            <Link to="/" className="inline-flex items-center gap-2 bg-slate-900 dark:bg-indigo-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-slate-800 dark:hover:bg-indigo-500 transition-colors">
              Find Gift Ideas
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedIdeas.map((gift) => (
              <GiftCard 
                key={gift.id}
                gift={gift}
                isSaved={true}
                onSaveToggle={toggleSave}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
