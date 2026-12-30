import React, { useState } from 'react';
import { Volume2, Star, Grid, Calculator } from 'lucide-react';
import { AgeGroup } from '../../types';
import { playPop, playSuccess, speak } from '../../utils/sound';

interface NumberLearningProps {
  ageGroup: AgeGroup;
  onEarnStar: () => void;
}

const ITEMS_1_TO_10 = [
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

const ONES = [
  '',
  'One',
  'Two',
  'Three',
  'Four',
  'Five',
  'Six',
  'Seven',
  'Eight',
  'Nine',
  'Ten',
  'Eleven',
  'Twelve',
  'Thirteen',
  'Fourteen',
  'Fifteen',
  'Sixteen',
  'Seventeen',
  'Eighteen',
  'Nineteen',
];
const TENS = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

function numberToWords(n: number): string {
  if (n === 100) return 'One Hundred';
  if (n < 20) return ONES[n];
  const t = Math.floor(n / 10);
  const o = n % 10;
  return o === 0 ? TENS[t] : `${TENS[t]} ${ONES[o]}`;
}

function buildNumberSpeech(num: number): string {
  const word = numberToWords(num);
  if (num <= 10) {
    const spelled = word.toUpperCase().split('').join(', ');
    return `Number ${num}. ${spelled}, ${word}!`;
  }
  return `Number ${num}. ${word}!`;
}

export const NumberLearning: React.FC<NumberLearningProps> = ({ ageGroup, onEarnStar }) => {
  const [mode, setMode] = useState<'numbers' | 'tables'>('numbers');
  const [selected, setSelected] = useState(1);
  const [rangeStart, setRangeStart] = useState(1);
  const [tappedCount, setTappedCount] = useState(0);
  const [tableNum, setTableNum] = useState(2);

  const isOlder = ageGroup === '5-7';
  const activeRange = isOlder ? Array.from({ length: 10 }, (_, i) => rangeStart + i) : Array.from({ length: 10 }, (_, i) => i + 1);
  const activeWord = numberToWords(selected);
  const item10 = ITEMS_1_TO_10.find((n) => n.num === selected);

  const handleSelectNumber = (num: number) => {
    playPop(460 + (num % 10) * 30);
    setSelected(num);
    setTappedCount(0);
    if (num <= 10) {
      speak(`${buildNumberSpeech(num)} Tap each picture to count.`, 0.88);
    } else {
      speak(buildNumberSpeech(num), 0.9);
    }
  };

  const handleCountTap = () => {
    const next = Math.min(selected, tappedCount + 1);
    setTappedCount(next);
    playPop(500 + next * 40);
    speak(`${next}`);
    if (next === selected) {
      playSuccess();
      onEarnStar();
    }
  };

  const tensCount = Math.floor(selected / 10);
  const onesCount = selected % 10;

  return (
    <div className="space-y-4 animate-pop-in">
      {isOlder && (
        <div className="flex gap-2">
          <button
            onClick={() => {
              playPop(520);
              setMode('numbers');
            }}
            className={`px-4 py-2 rounded-2xl font-bold text-sm flex items-center gap-2 cursor-pointer transition-all ${
              mode === 'numbers'
                ? 'bg-teal-500 text-white shadow-md'
                : 'bg-white border-2 border-slate-200 text-slate-700 hover:bg-teal-50'
            }`}
          >
            <Grid className="w-4 h-4" />
            Numbers 1–100
          </button>
          <button
            onClick={() => {
              playPop(560);
              setMode('tables');
            }}
            className={`px-4 py-2 rounded-2xl font-bold text-sm flex items-center gap-2 cursor-pointer transition-all ${
              mode === 'tables'
                ? 'bg-indigo-500 text-white shadow-md'
                : 'bg-white border-2 border-slate-200 text-slate-700 hover:bg-indigo-50'
            }`}
          >
            <Calculator className="w-4 h-4" />
            Tables 1–10
          </button>
        </div>
      )}

      {(!isOlder || mode === 'numbers') && (
        <>
          {isOlder && (
            <div className="flex flex-wrap gap-1.5">
              {[1, 11, 21, 31, 41, 51, 61, 71, 81, 91].map((start) => (
                <button
                  key={start}
                  onClick={() => {
                    playPop(500);
                    setRangeStart(start);
                    setSelected(start);
                    setTappedCount(0);
                  }}
                  className={`px-3 py-1.5 rounded-xl font-bold text-xs cursor-pointer transition-all ${
                    rangeStart === start
                      ? 'bg-teal-600 text-white shadow-sm'
                      : 'bg-white border border-slate-200 text-slate-600 hover:bg-teal-50'
                  }`}
                >
                  {start}–{start + 9}
                </button>
              ))}
            </div>
          )}

          <div className="flex flex-wrap gap-2">
            {activeRange.map((num) => (
              <button
                key={num}
                onClick={() => handleSelectNumber(num)}
                className={`w-12 h-12 rounded-2xl font-display text-lg sm:text-xl font-bold transition-all cursor-pointer active:scale-90 ${
                  selected === num
                    ? 'bg-teal-500 text-white shadow-md scale-105'
                    : 'bg-white border-2 border-slate-200 text-slate-700 hover:bg-teal-50'
                }`}
              >
                {num}
              </button>
            ))}
          </div>

          <div className="bg-white rounded-3xl border-4 border-teal-200 p-6 shadow-md text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="text-6xl font-display font-bold text-teal-600">{selected}</span>
              <div className="text-left">
                <div className="text-2xl font-bold text-slate-800">{activeWord}</div>
                <button
                  onClick={() => speak(buildNumberSpeech(selected), 0.85)}
                  className="text-xs font-bold text-teal-700 flex items-center gap-1 mt-0.5 cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                  Say it
                </button>
              </div>
            </div>

            {selected <= 10 && item10 ? (
              <>
                <p className="text-sm font-bold text-slate-500 mb-4">
                  Tap the pictures to count up to {selected}: ({tappedCount}/{selected})
                </p>

                <div className="flex flex-wrap justify-center gap-3 max-w-md mx-auto">
                  {Array.from({ length: selected }).map((_, idx) => {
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
                        {item10.emoji}
                      </button>
                    );
                  })}
                </div>

                {tappedCount === selected && (
                  <div className="mt-5 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-amber-100 text-amber-800 font-bold text-sm animate-bounce">
                    <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
                    You counted to {selected}! +1 Star!
                  </div>
                )}
              </>
            ) : (
              <div className="space-y-3">
                <p className="text-sm font-bold text-slate-500">
                  {tensCount} {tensCount === 1 ? 'Ten' : 'Tens'} + {onesCount}{' '}
                  {onesCount === 1 ? 'One' : 'Ones'}
                </p>
                <div className="flex flex-wrap justify-center gap-2 max-w-lg mx-auto">
                  {Array.from({ length: tensCount }).map((_, idx) => (
                    <div
                      key={`t-${idx}`}
                      className="px-3 py-2 rounded-2xl bg-teal-100 text-teal-800 font-display font-bold text-sm border-2 border-teal-300"
                    >
                      🔟 10
                    </div>
                  ))}
                  {Array.from({ length: onesCount }).map((_, idx) => (
                    <div
                      key={`o-${idx}`}
                      className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 font-display font-bold text-sm border-2 border-amber-300 flex items-center justify-center"
                    >
                      1
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </>
      )}

      {isOlder && mode === 'tables' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((t) => (
              <button
                key={t}
                onClick={() => {
                  playPop(500 + t * 25);
                  setTableNum(t);
                  speak(`Table of ${t}`);
                }}
                className={`px-3.5 h-11 rounded-2xl font-display text-lg font-bold transition-all cursor-pointer active:scale-90 ${
                  tableNum === t
                    ? 'bg-indigo-500 text-white shadow-md scale-105'
                    : 'bg-white border-2 border-slate-200 text-slate-700 hover:bg-indigo-50'
                }`}
              >
                {t}×
              </button>
            ))}
          </div>

          <div className="bg-white rounded-3xl border-4 border-indigo-200 p-5 shadow-md">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display text-2xl font-bold text-indigo-700">
                Table of {tableNum}
              </h3>
              <button
                onClick={() => {
                  const full = Array.from({ length: 10 }, (_, i) => {
                    const m = i + 1;
                    return `${tableNum} times ${m} is ${tableNum * m}`;
                  }).join('. ');
                  speak(`Table of ${tableNum}. ${full}`, 0.85);
                  playSuccess();
                  onEarnStar();
                }}
                className="px-4 py-2 rounded-2xl bg-indigo-100 hover:bg-indigo-200 text-indigo-800 font-bold text-sm flex items-center gap-1.5 cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
                Read Full Table
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {Array.from({ length: 10 }, (_, i) => {
                const multiplier = i + 1;
                const result = tableNum * multiplier;
                return (
                  <button
                    key={multiplier}
                    onClick={() => {
                      playPop(480 + multiplier * 25);
                      speak(`${tableNum} times ${multiplier} equals ${result}`, 0.88);
                    }}
                    className="flex items-center justify-between px-4 py-3 rounded-2xl bg-indigo-50/70 hover:bg-indigo-100 border-2 border-indigo-100 font-display text-xl font-bold text-slate-800 transition-transform active:scale-95 cursor-pointer"
                  >
                    <span>
                      {tableNum} × {multiplier}
                    </span>
                    <span className="text-indigo-600">= {result}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
