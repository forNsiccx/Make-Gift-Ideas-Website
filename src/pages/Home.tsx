import { useState, useEffect } from 'react';
import { GeneratorForm } from '../components/GeneratorForm';
import { GiftCard } from '../components/GiftCard';
import { GiftIdea, GeneratorParams } from '../types';
import { categories } from '../data';
import { Link } from 'react-router-dom';

export function Home() {
  const [ideas, setIdeas] = useState<GiftIdea[]>([]);
  const [loading, setLoading] = useState(false);
  const [savedIdeas, setSavedIdeas] = useState<GiftIdea[]>([]);
  const [lastParams, setLastParams] = useState<GeneratorParams>({});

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
    const isSaved = savedIdeas.some(g => g.id === gift.id);
    if (isSaved) {
      saveToLocal(savedIdeas.filter(g => g.id !== gift.id));
    } else {
      saveToLocal([...savedIdeas, gift]);
    }
  };

  const handleGenerate = async (params: GeneratorParams, isRandom: boolean) => {
    setLoading(true);
    setLastParams(params);
    try {
      const res = await fetch('/api/generate-gifts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...params, isRandom })
      });
      const data = await res.json();
      if (data.ideas) {
        setIdeas(data.ideas);
      }
    } catch (e) {
      console.error(e);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pb-20">
      {/* Hero Section */}
      <section className="bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 pt-16 pb-20 px-4">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight text-balance">
            Find the perfect gift, <span className="text-indigo-600 dark:text-indigo-400">instantly.</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Stop stressing over what to buy. Our AI-powered gift generator gives you thoughtful, personalized ideas for any person, occasion, or budget.
          </p>
        </div>
      </section>

      {/* Generator Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-10">
        <GeneratorForm onGenerate={handleGenerate} isLoading={loading} />
      </section>

      {/* Results Section */}
      {ideas.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Your Gift Ideas</h2>
            <p className="text-slate-600 dark:text-slate-400">We found {ideas.length} great matches for you.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ideas.map((gift) => (
              <GiftCard 
                key={gift.id}
                gift={gift}
                isSaved={savedIdeas.some(g => g.id === gift.id)}
                onSaveToggle={toggleSave}
                relationship={lastParams.relationship}
                occasion={lastParams.occasion}
              />
            ))}
          </div>
        </section>
      )}

      {/* Viral Categories Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-32">
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Popular Categories</h2>
          <p className="text-slate-600 dark:text-slate-400">Browse curated ideas for specific people and situations.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map(cat => (
            <Link 
              key={cat.slug} 
              to={`/${cat.slug}`}
              className="group bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 hover:border-indigo-100 dark:hover:border-indigo-500/30 hover:shadow-md transition-all flex flex-col"
            >
              <h3 className="font-semibold text-lg text-slate-900 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors mb-2">
                {cat.title}
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">{cat.description}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
