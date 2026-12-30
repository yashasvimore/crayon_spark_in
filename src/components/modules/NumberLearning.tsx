import React, { useState } from 'react';
import { Volume2, Star } from 'lucide-react';
import { AgeGroup } from '../../types';
import { playPop, playSuccess, speak } from '../../utils/sound';

interface NumberLearningProps {
  ageGroup: AgeGroup;
  onEarnStar: () => void;
}

const ITEMS = [
  { num: 1, word: 'One', emoji: '🌞' },
  { num: 2, word: 'Two', emoji: '🦋' },
  { num: 3, word: 'Three', emoji: '🥭' },
  { num: 4, word: 'Four', emoji: '🎈' },
  { num: 5, word: 'Five', emoji: '⭐' },
  { num: 6, word: 'Six', emoji: '🌼' },
  { num: 7, word: 'Seven', emoji: '🍓' },
  { num: 8, word: 'Eight', emoji: '🐢' },
  { num: 9, word: 'Nine', emoji: '🪁' },
  { num: 10, word: 'Ten', emoji: '🍭' },
];

function buildNumberSpeech(num: number, word: string): string {
  const spelled = word.toUpperCase().split('').join(', ');
  return `Number ${num}. ${spelled}, ${word}!`;
}

export const NumberLearning: React.FC<NumberLearningProps> = ({ ageGroup, onEarnStar }) => {
  const [selected, setSelected] = useState(1);
  const [tappedCount, setTappedCount] = useState(0);

  const maxNum = ageGroup === '3-4' ? 5 : 10;
  const numbers = ITEMS.slice(0, maxNum);
  const active = numbers.find((n) => n.num === selected) ?? numbers[0];

  const handleSelect = (num: number, word: string) => {
    playPop(460 + num * 30);
    setSelected(num);
    setTappedCount(0);
    speak(`${buildNumberSpeech(num, word)} Tap each picture to count.`, 0.88);
  };

  const handleCountTap = () => {
    const next = Math.min(active.num, tappedCount + 1);
    setTappedCount(next);
    playPop(500 + next * 40);
    speak(`${next}`);
    if (next === active.num) {
      playSuccess();
      onEarnStar();
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {numbers.map((item) => (
          <button
            key={item.num}
            onClick={() => handleSelect(item.num, item.word)}
            className={`w-12 h-12 rounded-2xl font-display text-xl font-bold transition-all cursor-pointer ${
              selected === item.num
                ? 'bg-teal-500 text-white shadow-md scale-105'
                : 'bg-white border-2 border-slate-200 text-slate-700 hover:bg-teal-50'
            }`}
          >
            {item.num}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-3xl border-4 border-teal-200 p-6 shadow-md text-center">
        <div className="flex items-center justify-center gap-3 mb-4">
          <span className="text-6xl font-display font-bold text-teal-600">{active.num}</span>
          <div className="text-left">
            <div className="text-2xl font-bold text-slate-800">{active.word}</div>
            <button
              onClick={() => speak(buildNumberSpeech(active.num, active.word), 0.85)}
              className="text-xs font-bold text-teal-700 flex items-center gap-1 mt-0.5 cursor-pointer"
            >
              <Volume2 className="w-4 h-4" />
              Say it
            </button>
          </div>
        </div>

        <p className="text-sm font-bold text-slate-500 mb-4">
          Tap the pictures to count up to {active.num}: ({tappedCount}/{active.num})
        </p>

        <div className="flex flex-wrap justify-center gap-3 max-w-md mx-auto">
          {Array.from({ length: active.num }).map((_, idx) => {
            const counted = idx < tappedCount;
            return (
              <button
                key={idx}
                onClick={handleCountTap}
                className={`w-16 h-16 rounded-2xl text-4xl flex items-center justify-center transition-all cursor-pointer ${
                  counted
                    ? 'bg-teal-100 ring-4 ring-teal-400 scale-105'
                    : 'bg-slate-100 hover:bg-amber-50 active:scale-90'
                }`}
              >
                {active.emoji}
              </button>
            );
          })}
        </div>

        {tappedCount === active.num && (
          <div className="mt-5 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-amber-100 text-amber-800 font-bold text-sm">
            <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
            You counted to {active.num}! +1 Star!
          </div>
        )}
      </div>
    </div>
  );
};
