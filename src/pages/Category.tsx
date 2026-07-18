import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { categories } from '../data';
import { GeneratorForm } from '../components/GeneratorForm';
import { GiftCard } from '../components/GiftCard';
import { GiftIdea } from '../types';
import { ArrowLeft } from 'lucide-react';

export function Category() {
  const { slug } = useParams();
  const category = categories.find(c => c.slug === slug);
  
  const [ideas, setIdeas] = useState<GiftIdea[]>([]);
  const [loading, setLoading] = useState(false);
  const [savedIdeas, setSavedIdeas] = useState<GiftIdea[]>([]);
  const [hasGeneratedOnce, setHasGeneratedOnce] = useState(false);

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

  const handleGenerate = async (params: any, isRandom: boolean) => {
    setLoading(true);
    try {
      const res = await fetch('/api/generate-gifts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...params, isRandom })
      });
      const data = await res.json();
      if (data.ideas) {
        setIdeas(data.ideas);
        setHasGeneratedOnce(true);
      }
    } catch (e) {
      console.error(e);
    }
    setLoading(false);
  };

  // Auto-generate on first load for category
  useEffect(() => {
    if (category && !hasGeneratedOnce && ideas.length === 0) {
      handleGenerate(category.preset, false);
    }
  }, [category, hasGeneratedOnce, ideas.length]);

  if (!category) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-4">
        <h1 className="text-3xl font-bold text-slate-800 mb-4">Category not found</h1>
        <Link to="/" className="text-indigo-600 hover:underline flex items-center gap-2">
          <ArrowLeft size={16} /> Go back home
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pb-20">
      {/* JSON-LD Schema Markup for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [
              {
                "@type": "Question",
                "name": `What are the best ${category.title.toLowerCase()}?`,
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": category.description
                }
              }
            ]
          })
        }}
      />

      <section className="bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 pt-12 pb-16 px-4">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <Link to="/" className="inline-flex items-center gap-2 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-colors mb-4">
            <ArrowLeft size={16} /> Back to all categories
          </Link>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {category.title}
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            {category.description}
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {ideas.map((gift) => (
            <GiftCard 
              key={gift.id}
              gift={gift}
              isSaved={savedIdeas.some(g => g.id === gift.id)}
              onSaveToggle={toggleSave}
              relationship={category.preset.relationship}
              occasion={category.preset.occasion}
            />
          ))}
          {loading && ideas.length === 0 && (
            <div className="col-span-full py-20 text-center text-slate-500 dark:text-slate-400 flex flex-col items-center gap-4">
              <div className="w-10 h-10 border-4 border-indigo-200 dark:border-indigo-900/50 border-t-indigo-600 dark:border-t-indigo-400 rounded-full animate-spin"></div>
              <p>Curating perfect gifts...</p>
            </div>
          )}
        </div>

        <div className="bg-indigo-50/50 dark:bg-indigo-950/30 rounded-3xl p-8 md:p-12 border border-indigo-100/50 dark:border-indigo-900/50 text-center max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Didn't find the perfect gift?</h2>
          <p className="text-slate-600 dark:text-slate-400 mb-8">Refine the generator to get exactly what you need.</p>
          <div className="text-left">
             <GeneratorForm 
              initialParams={category.preset} 
              onGenerate={handleGenerate} 
              isLoading={loading} 
            />
          </div>
        </div>
      </section>
      
      {/* FAQ Schema Markup space could be here */}
    </div>
  );
}
