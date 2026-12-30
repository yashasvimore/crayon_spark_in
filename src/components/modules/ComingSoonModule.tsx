import React from 'react';
import { Sparkles, ArrowLeft } from 'lucide-react';

interface ComingSoonModuleProps {
  title: string;
  emoji: string;
  description: string;
  ideas: string[];
  onBack: () => void;
}

export const ComingSoonModule: React.FC<ComingSoonModuleProps> = ({
  title,
  emoji,
  description,
  ideas,
  onBack,
}) => {
  return (
    <div className="bg-white rounded-3xl border-4 border-sky-200 p-6 sm:p-8 text-center shadow-md max-w-xl mx-auto">
      <div className="text-6xl mb-3">{emoji}</div>
      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-sky-100 text-sky-700 text-xs font-bold uppercase tracking-wider mb-2">
        <Sparkles className="w-3.5 h-3.5" />
        Next Module to Build
      </span>
      <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-800 mb-2">{title}</h3>
      <p className="text-slate-600 mb-5">{description}</p>

      <div className="bg-sky-50 rounded-2xl p-4 text-left mb-6">
        <p className="text-xs font-bold uppercase text-sky-700 mb-2">Planned Activities:</p>
        <ul className="space-y-1.5 text-sm text-slate-700 font-medium">
          {ideas.map((idea) => (
            <li key={idea}>• {idea}</li>
          ))}
        </ul>
      </div>

      <button
        onClick={onBack}
        className="px-6 py-3 rounded-2xl bg-sky-500 hover:bg-sky-600 text-white font-bold inline-flex items-center gap-2 cursor-pointer shadow-md"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Activities
      </button>
    </div>
  );
};
