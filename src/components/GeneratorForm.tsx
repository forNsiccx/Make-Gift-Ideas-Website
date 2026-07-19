import React, { useState } from 'react';
import { GeneratorParams } from '../types';
import { Sparkles, Loader2 } from 'lucide-react';

interface GeneratorFormProps {
  initialParams?: GeneratorParams;
  onGenerate: (params: GeneratorParams, isRandom: boolean) => Promise<void>;
  isLoading: boolean;
}

export function GeneratorForm({ initialParams, onGenerate, isLoading }: GeneratorFormProps) {
  const [params, setParams] = useState<GeneratorParams>(initialParams || {});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onGenerate(params, false);
  };

  const handleSurpriseMe = () => {
    onGenerate({}, true);
  };

  return (
    <div className="bg-white dark:bg-slate-900 p-6 md:p-8 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 max-w-2xl mx-auto w-full">
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Who is this for?</label>
            <input
              type="text"
              placeholder="e.g. Mom, Girlfriend, Coworker"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:focus:ring-indigo-500/40 focus:border-indigo-500 transition-all placeholder:text-slate-400 dark:placeholder:text-slate-500"
              value={params.relationship || ''}
              onChange={e => setParams({ ...params, relationship: e.target.value })}
              required
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Age (optional)</label>
            <input
              type="number"
              placeholder="e.g. 30"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:focus:ring-indigo-500/40 focus:border-indigo-500 transition-all placeholder:text-slate-400 dark:placeholder:text-slate-500"
              value={params.age || ''}
              onChange={e => setParams({ ...params, age: parseInt(e.target.value) || undefined })}
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex justify-between">
            <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Budget Limit</label>
            <span className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">
              {params.budget ? `$${params.budget}` : 'Any'}
            </span>
          </div>
          <input
            type="range"
            min="5"
            max="500"
            step="5"
            className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-600 dark:accent-indigo-500"
            value={params.budget || 500}
            onChange={e => setParams({ ...params, budget: parseInt(e.target.value) })}
          />
          <div className="flex justify-between text-xs text-slate-400 dark:text-slate-500">
            <span>$5</span>
            <span>$500+</span>
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Interests & Hobbies (optional)</label>
          <input
            type="text"
            placeholder="e.g. gaming, fitness, reading, coffee"
            className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:focus:ring-indigo-500/40 focus:border-indigo-500 transition-all placeholder:text-slate-400 dark:placeholder:text-slate-500"
            value={params.interests || ''}
            onChange={e => setParams({ ...params, interests: e.target.value })}
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Occasion (optional)</label>
          <select
            className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:focus:ring-indigo-500/40 focus:border-indigo-500 transition-all appearance-none"
            value={params.occasion || ''}
            onChange={e => setParams({ ...params, occasion: e.target.value })}
          >
            <option value="">Just because</option>
            <option value="Birthday">Birthday</option>
            <option value="Anniversary">Anniversary</option>
            <option value="Christmas">Christmas</option>
            <option value="Valentine's Day">Valentine's Day</option>
            <option value="Graduation">Graduation</option>
            <option value="Wedding">Wedding</option>
            <option value="Apology">Apology</option>
            <option value="Last-minute">Last-minute</option>
          </select>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-4">
          <button
            type="submit"
            disabled={isLoading}
            className="flex-1 bg-indigo-600 dark:bg-indigo-500 text-white py-3.5 px-6 rounded-xl font-semibold hover:bg-indigo-700 dark:hover:bg-indigo-600 transition-colors flex items-center justify-center gap-2 shadow-sm shadow-indigo-200 dark:shadow-none disabled:opacity-70"
          >
            {isLoading ? <Loader2 size={20} className="animate-spin" /> : <Sparkles size={20} />}
            <span>{isLoading ? 'Finding Ideas...' : 'Generate Gift Ideas'}</span>
          </button>
          
          <button
            type="button"
            onClick={handleSurpriseMe}
            disabled={isLoading}
            className="sm:w-auto w-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 py-3.5 px-6 rounded-xl font-medium hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors disabled:opacity-70"
          >
            Surprise Me
          </button>
        </div>
      </form>
    </div>
  );
}
