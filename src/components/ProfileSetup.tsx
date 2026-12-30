import React, { useState } from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';
import { AgeGroup, ChildProfile } from '../types';
import { playPop, playSuccess, speak } from '../utils/sound';

interface ProfileSetupProps {
  initialProfile?: ChildProfile | null;
  onComplete: (profile: ChildProfile) => void;
}

const AVATARS = [
  { emoji: '🐯', label: 'Tiger' },
  { emoji: '🐘', label: 'Elephant' },
  { emoji: '🦚', label: 'Peacock' },
  { emoji: '🐼', label: 'Panda' },
  { emoji: '🐰', label: 'Bunny' },
  { emoji: '🦁', label: 'Lion' },
];

export const ProfileSetup: React.FC<ProfileSetupProps> = ({ initialProfile, onComplete }) => {
  const [name, setName] = useState(initialProfile?.name ?? '');
  const [ageGroup, setAgeGroup] = useState<AgeGroup>(initialProfile?.ageGroup ?? '3-4');
  const [avatar, setAvatar] = useState(initialProfile?.avatar ?? '🐯');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalName = name.trim() || 'Little Artist';
    playSuccess();
    speak(`Welcome to Crayon Spark, ${finalName}! Let's play and learn.`);
    onComplete({
      name: finalName,
      ageGroup,
      avatar,
      stars: initialProfile?.stars ?? 0,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 via-[#FFFDF7] to-teal-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl border-4 border-amber-200 p-6 sm:p-8">
        <div className="flex flex-col items-center text-center mb-6">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-400 to-amber-500 flex items-center justify-center shadow-lg mb-3 animate-float-slow">
            <Sparkles className="w-9 h-9 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-slate-800 tracking-tight">
            Crayon <span className="text-orange-500">Spark</span>
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Guilt-free creative play &amp; learning for kids
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">
              Pick a Buddy
            </label>
            <div className="grid grid-cols-6 gap-2">
              {AVATARS.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => {
                    playPop(580);
                    setAvatar(item.emoji);
                  }}
                  aria-label={item.label}
                  className={`h-12 rounded-2xl text-2xl flex items-center justify-center transition-all cursor-pointer ${
                    avatar === item.emoji
                      ? 'bg-amber-100 ring-4 ring-orange-400 scale-105'
                      : 'bg-slate-100 hover:bg-slate-200'
                  }`}
                >
                  {item.emoji}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="child-name" className="block text-sm font-bold text-slate-700 mb-2">
              Child&apos;s Name
            </label>
            <input
              id="child-name"
              type="text"
              maxLength={18}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Aarav, Diya, Vivaan..."
              className="w-full px-4 py-3 rounded-2xl border-2 border-slate-200 focus:border-orange-400 focus:outline-none text-lg font-semibold text-slate-800 bg-slate-50"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">
              Age Group (AI adjusts difficulty)
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  playPop(480);
                  setAgeGroup('3-4');
                }}
                className={`p-3.5 rounded-2xl border-2 text-left transition-all cursor-pointer ${
                  ageGroup === '3-4'
                    ? 'border-orange-400 bg-orange-50 shadow-sm'
                    : 'border-slate-200 bg-white hover:bg-slate-50'
                }`}
              >
                <div className="text-lg font-bold text-slate-800">3 – 4 Years</div>
                <div className="text-xs text-slate-500 mt-0.5">
                  Big shapes, easy tapping &amp; phonics
                </div>
              </button>

              <button
                type="button"
                onClick={() => {
                  playPop(540);
                  setAgeGroup('5-7');
                }}
                className={`p-3.5 rounded-2xl border-2 text-left transition-all cursor-pointer ${
                  ageGroup === '5-7'
                    ? 'border-teal-400 bg-teal-50 shadow-sm'
                    : 'border-slate-200 bg-white hover:bg-slate-50'
                }`}
              >
                <div className="text-lg font-bold text-slate-800">5 – 7 Years</div>
                <div className="text-xs text-slate-500 mt-0.5">
                  Tracing, counting &amp; longer stories
                </div>
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-display text-xl font-bold shadow-lg shadow-orange-200 flex items-center justify-center gap-2 transition-transform active:scale-95 cursor-pointer"
          >
            Start Playing
            <ArrowRight className="w-6 h-6" />
          </button>
        </form>
      </div>
    </div>
  );
};
