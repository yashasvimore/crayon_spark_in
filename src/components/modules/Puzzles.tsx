import React, { useMemo, useState } from 'react';
import { Sparkles, RotateCcw, Star, Shuffle, CheckCircle2 } from 'lucide-react';
import { AgeGroup } from '../../types';
import { playPop, playSuccess, speak } from '../../utils/sound';

interface PuzzlesProps {
  ageGroup: AgeGroup;
  onEarnStar: () => void;
}

type PuzzleTab = 'shadow' | 'swap' | 'odd';

/* -------------------- 1. SHADOW MATCH -------------------- */
const SHADOW_ROUNDS = [
  [
    { id: 'elephant', name: 'Elephant', emoji: '🐘' },
    { id: 'peacock', name: 'Peacock', emoji: '🦚' },
    { id: 'lion', name: 'Lion', emoji: '🦁' },
    { id: 'mango', name: 'Mango', emoji: '🥭' },
  ],
  [
    { id: 'butterfly', name: 'Butterfly', emoji: '🦋' },
    { id: 'turtle', name: 'Turtle', emoji: '🐢' },
    { id: 'kite', name: 'Kite', emoji: '🪁' },
    { id: 'sun', name: 'Sun', emoji: '☀️' },
  ],
  [
    { id: 'rabbit', name: 'Rabbit', emoji: '🐰' },
    { id: 'fish', name: 'Fish', emoji: '🐠' },
    { id: 'umbrella', name: 'Umbrella', emoji: '☂️' },
    { id: 'flower', name: 'Flower', emoji: '🌻' },
  ],
];

/* -------------------- 2. PICTURE SWAP PUZZLE -------------------- */
interface SwapPuzzleSet {
  title: string;
  tiles: { id: number; emoji: string; bg: string; label: string }[];
}

const SWAP_SETS_EASY: SwapPuzzleSet[] = [
  {
    title: 'Jungle Friends',
    tiles: [
      { id: 0, emoji: '☀️', bg: 'bg-sky-100', label: 'Sun' },
      { id: 1, emoji: '☁️', bg: 'bg-sky-100', label: 'Cloud' },
      { id: 2, emoji: '🐘', bg: 'bg-emerald-100', label: 'Elephant' },
      { id: 3, emoji: '🌴', bg: 'bg-emerald-100', label: 'Tree' },
    ],
  },
  {
    title: 'Garden Party',
    tiles: [
      { id: 0, emoji: '🌈', bg: 'bg-indigo-100', label: 'Rainbow' },
      { id: 1, emoji: '🦋', bg: 'bg-pink-100', label: 'Butterfly' },
      { id: 2, emoji: '🌻', bg: 'bg-amber-100', label: 'Sunflower' },
      { id: 3, emoji: '🐸', bg: 'bg-lime-100', label: 'Frog' },
    ],
  },
];

const SWAP_SETS_HARD: SwapPuzzleSet[] = [
  {
    title: 'Daytime Park (3×3)',
    tiles: [
      { id: 0, emoji: '☁️', bg: 'bg-sky-100', label: 'Cloud' },
      { id: 1, emoji: '☀️', bg: 'bg-sky-100', label: 'Sun' },
      { id: 2, emoji: '🪁', bg: 'bg-sky-100', label: 'Kite' },
      { id: 3, emoji: '🌳', bg: 'bg-emerald-100', label: 'Tree' },
      { id: 4, emoji: '🦚', bg: 'bg-emerald-100', label: 'Peacock' },
      { id: 5, emoji: '🦋', bg: 'bg-emerald-100', label: 'Butterfly' },
      { id: 6, emoji: '🌻', bg: 'bg-amber-100', label: 'Flower' },
      { id: 7, emoji: '🐢', bg: 'bg-amber-100', label: 'Turtle' },
      { id: 8, emoji: '🍄', bg: 'bg-amber-100', label: 'Mushroom' },
    ],
  },
];

/* -------------------- 3. ODD ONE OUT -------------------- */
const ODD_ROUNDS = [
  {
    prompt: 'Which one is NOT a fruit?',
    items: [
      { emoji: '🍎', label: 'Apple', odd: false },
      { emoji: '🥭', label: 'Mango', odd: false },
      { emoji: '🚗', label: 'Car', odd: true },
      { emoji: '🍇', label: 'Grapes', odd: false },
    ],
    reason: 'Car! The others are yummy fruits.',
  },
  {
    prompt: 'Which one does NOT live in water?',
    items: [
      { emoji: '🐠', label: 'Fish', odd: false },
      { emoji: '🐙', label: 'Octopus', odd: false },
      { emoji: '🦁', label: 'Lion', odd: true },
      { emoji: '🐳', label: 'Whale', odd: false },
    ],
    reason: 'Lion! Lions live on land.',
  },
  {
    prompt: 'Which one CANNOT fly?',
    items: [
      { emoji: '🦋', label: 'Butterfly', odd: false },
      { emoji: '🐘', label: 'Elephant', odd: true },
      { emoji: '🦉', label: 'Owl', odd: false },
      { emoji: '🐝', label: 'Bee', odd: false },
    ],
    reason: 'Elephant! Elephants walk on land.',
  },
  {
    prompt: 'Which one is NOT a vehicle?',
    items: [
      { emoji: '🚌', label: 'Bus', odd: false },
      { emoji: '🚂', label: 'Train', odd: false },
      { emoji: '🚲', label: 'Bicycle', odd: false },
      { emoji: '🍉', label: 'Watermelon', odd: true },
    ],
    reason: 'Watermelon! It is a fruit.',
  },
];

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const Puzzles: React.FC<PuzzlesProps> = ({ ageGroup, onEarnStar }) => {
  const [tab, setTab] = useState<PuzzleTab>('shadow');

  // Shadow match state
  const [shadowRound, setShadowRound] = useState(0);
  const [selectedPiece, setSelectedPiece] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [wrongShadowId, setWrongShadowId] = useState<string | null>(null);

  const currentShadowItems = SHADOW_ROUNDS[shadowRound % SHADOW_ROUNDS.length];
  const shuffledChoices = useMemo(
    () => shuffleArray(currentShadowItems),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [shadowRound]
  );

  // Swap puzzle state
  const swapSets = ageGroup === '3-4' ? SWAP_SETS_EASY : SWAP_SETS_HARD;
  const [swapSetIdx, setSwapSetIdx] = useState(0);
  const currentSwapSet = swapSets[swapSetIdx % swapSets.length];
  const [board, setBoard] = useState<number[]>(() => {
    const ids = currentSwapSet.tiles.map((t) => t.id);
    const shuffled = shuffleArray(ids);
    return shuffled.every((v, i) => v === i) ? [...ids.slice(1), ids[0]] : shuffled;
  });
  const [pickedTileIdx, setPickedTileIdx] = useState<number | null>(null);
  const [swapSolved, setSwapSolved] = useState(false);

  // Odd one out state
  const [oddRound, setOddRound] = useState(0);
  const [oddFeedback, setOddFeedback] = useState<string | null>(null);
  const [oddSolved, setOddSolved] = useState(false);
  const currentOdd = ODD_ROUNDS[oddRound % ODD_ROUNDS.length];

  const handleShadowTap = (targetId: string) => {
    if (!selectedPiece || matchedIds.includes(targetId)) return;
    if (selectedPiece === targetId) {
      const next = [...matchedIds, targetId];
      setMatchedIds(next);
      setSelectedPiece(null);
      playPop(640);
      const item = currentShadowItems.find((i) => i.id === targetId);
      if (next.length === currentShadowItems.length) {
        playSuccess();
        speak(`Yay! You matched all ${currentShadowItems.length}!`);
        onEarnStar();
      } else if (item) {
        speak(item.name);
      }
    } else {
      playPop(260);
      setWrongShadowId(targetId);
      setTimeout(() => setWrongShadowId(null), 400);
    }
  };

  const nextShadowRound = () => {
    playPop(540);
    setShadowRound((r) => r + 1);
    setMatchedIds([]);
    setSelectedPiece(null);
  };

  const resetSwapBoard = (setIndex = swapSetIdx) => {
    const set = swapSets[setIndex % swapSets.length];
    const ids = set.tiles.map((t) => t.id);
    let shuffled = shuffleArray(ids);
    if (shuffled.every((v, i) => v === i)) {
      shuffled = [...ids.slice(1), ids[0]];
    }
    setBoard(shuffled);
    setPickedTileIdx(null);
    setSwapSolved(false);
  };

  const handleSwapTileTap = (idx: number) => {
    if (swapSolved) return;
    playPop(520);
    if (pickedTileIdx === null) {
      setPickedTileIdx(idx);
      return;
    }
    if (pickedTileIdx === idx) {
      setPickedTileIdx(null);
      return;
    }
    const next = [...board];
    [next[pickedTileIdx], next[idx]] = [next[idx], next[pickedTileIdx]];
    setBoard(next);
    setPickedTileIdx(null);

    if (next.every((val, i) => val === i)) {
      setSwapSolved(true);
      playSuccess();
      speak('Awesome! You completed the picture puzzle!');
      onEarnStar();
    }
  };

  const handleOddTap = (item: { label: string; odd: boolean }) => {
    if (oddSolved) return;
    if (item.odd) {
      setOddSolved(true);
      setOddFeedback(`Correct! ${currentOdd.reason}`);
      playSuccess();
      speak(`Correct! ${currentOdd.reason}`);
      onEarnStar();
    } else {
      playPop(260);
      setOddFeedback(`Try again! ${item.label} belongs with the group.`);
    }
  };

  return (
    <div className="space-y-4 animate-pop-in">
      {/* Puzzle Mode Tabs */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => {
            playPop(520);
            setTab('shadow');
          }}
          className={`px-4 py-2 rounded-2xl font-bold text-sm cursor-pointer transition-all ${
            tab === 'shadow'
              ? 'bg-sky-500 text-white shadow-md'
              : 'bg-white border-2 border-slate-200 text-slate-700 hover:bg-sky-50'
          }`}
        >
          🐾 Shadow Match
        </button>
        <button
          onClick={() => {
            playPop(560);
            setTab('swap');
          }}
          className={`px-4 py-2 rounded-2xl font-bold text-sm cursor-pointer transition-all ${
            tab === 'swap'
              ? 'bg-teal-500 text-white shadow-md'
              : 'bg-white border-2 border-slate-200 text-slate-700 hover:bg-teal-50'
          }`}
        >
          🧩 Picture Swap
        </button>
        <button
          onClick={() => {
            playPop(600);
            setTab('odd');
          }}
          className={`px-4 py-2 rounded-2xl font-bold text-sm cursor-pointer transition-all ${
            tab === 'odd'
              ? 'bg-amber-500 text-white shadow-md'
              : 'bg-white border-2 border-slate-200 text-slate-700 hover:bg-amber-50'
          }`}
        >
          🔎 Odd One Out
        </button>
      </div>

      {/* 1. SHADOW MATCH */}
      {tab === 'shadow' && (
        <div className="bg-white rounded-3xl border-4 border-sky-200 p-5 sm:p-6 shadow-md space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-display text-xl font-bold text-slate-800">
                Match Each Picture to its Shadow
              </h3>
              <p className="text-xs font-semibold text-slate-500">
                1. Tap a colorful picture below • 2. Tap its matching dark shadow!
              </p>
            </div>
            <button
              onClick={nextShadowRound}
              className="px-3 py-2 rounded-xl bg-sky-100 text-sky-800 font-bold text-xs flex items-center gap-1.5 cursor-pointer"
            >
              <Shuffle className="w-3.5 h-3.5" />
              New Set
            </button>
          </div>

          {/* Shadows row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {currentShadowItems.map((item) => {
              const matched = matchedIds.includes(item.id);
              const isWrong = wrongShadowId === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleShadowTap(item.id)}
                  className={`h-28 rounded-2xl border-3 flex flex-col items-center justify-center transition-all cursor-pointer ${
                    matched
                      ? 'bg-emerald-50 border-emerald-400 scale-102'
                      : isWrong
                      ? 'bg-rose-50 border-rose-400 animate-bounce'
                      : selectedPiece
                      ? 'bg-slate-100 border-dashed border-sky-400 hover:bg-sky-50'
                      : 'bg-slate-100 border-dashed border-slate-300'
                  }`}
                >
                  <span
                    className={`text-5xl transition-all ${
                      matched ? '' : 'brightness-0 opacity-75'
                    }`}
                  >
                    {item.emoji}
                  </span>
                  <span className="text-xs font-bold mt-1 text-slate-600">
                    {matched ? item.name : '?'}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Choices row */}
          <div className="pt-2 border-t-2 border-slate-100">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {shuffledChoices.map((item) => {
                const used = matchedIds.includes(item.id);
                const isSelected = selectedPiece === item.id;
                return (
                  <button
                    key={item.id}
                    disabled={used}
                    onClick={() => {
                      playPop(540);
                      setSelectedPiece(item.id);
                    }}
                    className={`h-24 rounded-2xl border-2 flex flex-col items-center justify-center transition-all ${
                      used
                        ? 'opacity-30 bg-slate-50 border-slate-200 cursor-default'
                        : isSelected
                        ? 'bg-sky-100 border-sky-500 ring-4 ring-sky-200 scale-105 cursor-pointer'
                        : 'bg-white border-slate-200 hover:bg-amber-50 cursor-pointer active:scale-95'
                    }`}
                  >
                    <span className="text-4xl">{item.emoji}</span>
                    <span className="text-xs font-bold text-slate-700 mt-1">{item.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {matchedIds.length === currentShadowItems.length && (
            <div className="flex flex-wrap items-center justify-between gap-3 bg-amber-50 border-2 border-amber-200 rounded-2xl p-3">
              <span className="font-bold text-amber-800 flex items-center gap-1.5">
                <Star className="w-5 h-5 fill-amber-400 text-amber-500" />
                All matched! +1 Star!
              </span>
              <button
                onClick={nextShadowRound}
                className="px-4 py-2 rounded-xl bg-amber-500 text-white font-bold text-sm cursor-pointer"
              >
                Next Round →
              </button>
            </div>
          )}
        </div>
      )}

      {/* 2. PICTURE SWAP */}
      {tab === 'swap' && (
        <div className="bg-white rounded-3xl border-4 border-teal-200 p-5 sm:p-6 shadow-md space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-xl font-bold text-slate-800">
                {currentSwapSet.title}
              </h3>
              <p className="text-xs font-semibold text-slate-500">
                Tap two tiles to swap them until every tile has a green check!
              </p>
            </div>
            <div className="flex gap-2">
              {swapSets.length > 1 && (
                <button
                  onClick={() => {
                    const nextIdx = (swapSetIdx + 1) % swapSets.length;
                    setSwapSetIdx(nextIdx);
                    resetSwapBoard(nextIdx);
                  }}
                  className="px-3 py-2 rounded-xl bg-teal-100 text-teal-800 font-bold text-xs cursor-pointer"
                >
                  Next Picture
                </button>
              )}
              <button
                onClick={() => resetSwapBoard()}
                className="px-3 py-2 rounded-xl bg-slate-100 text-slate-700 font-bold text-xs flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Shuffle
              </button>
            </div>
          </div>

          <div
            className={`grid gap-3 max-w-sm mx-auto ${
              currentSwapSet.tiles.length === 4 ? 'grid-cols-2' : 'grid-cols-3'
            }`}
          >
            {board.map((tileId, idx) => {
              const tile = currentSwapSet.tiles.find((t) => t.id === tileId)!;
              const isCorrectSpot = tileId === idx;
              const isPicked = pickedTileIdx === idx;
              return (
                <button
                  key={idx}
                  onClick={() => handleSwapTileTap(idx)}
                  className={`relative aspect-square rounded-2xl border-3 flex flex-col items-center justify-center transition-all cursor-pointer ${
                    tile.bg
                  } ${
                    isPicked
                      ? 'border-orange-500 ring-4 ring-orange-200 scale-105'
                      : isCorrectSpot
                      ? 'border-emerald-400'
                      : 'border-slate-200 hover:scale-102'
                  }`}
                >
                  <span className="text-4xl sm:text-5xl">{tile.emoji}</span>
                  {isCorrectSpot && (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 absolute top-1.5 right-1.5" />
                  )}
                </button>
              );
            })}
          </div>

          {swapSolved && (
            <div className="flex items-center justify-center gap-2 text-amber-800 bg-amber-100 rounded-2xl py-2.5 px-4 font-bold text-sm animate-bounce">
              <Sparkles className="w-4 h-4 text-amber-600" />
              Puzzle Complete! +1 Star!
            </div>
          )}
        </div>
      )}

      {/* 3. ODD ONE OUT */}
      {tab === 'odd' && (
        <div className="bg-white rounded-3xl border-4 border-amber-200 p-5 sm:p-6 shadow-md space-y-5 text-center">
          <div>
            <h3 className="font-display text-2xl font-bold text-slate-800">
              {currentOdd.prompt}
            </h3>
            <p className="text-xs font-semibold text-slate-500 mt-1">
              Tap the picture that does not belong
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-xl mx-auto">
            {currentOdd.items.map((item) => (
              <button
                key={item.label}
                onClick={() => handleOddTap(item)}
                className={`p-5 rounded-2xl border-2 flex flex-col items-center justify-center transition-all cursor-pointer active:scale-95 ${
                  oddSolved && item.odd
                    ? 'bg-emerald-100 border-emerald-500 scale-105 shadow-md'
                    : 'bg-amber-50/50 border-slate-200 hover:bg-amber-100'
                }`}
              >
                <span className="text-5xl mb-2">{item.emoji}</span>
                <span className="font-bold text-sm text-slate-800">{item.label}</span>
              </button>
            ))}
          </div>

          {oddFeedback && (
            <div
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-2xl font-bold text-sm ${
                oddSolved ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
              }`}
            >
              {oddFeedback}
            </div>
          )}

          {oddSolved && (
            <div>
              <button
                onClick={() => {
                  playPop(540);
                  setOddRound((r) => r + 1);
                  setOddFeedback(null);
                  setOddSolved(false);
                }}
                className="px-6 py-2.5 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-bold cursor-pointer shadow"
              >
                Next Question →
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
