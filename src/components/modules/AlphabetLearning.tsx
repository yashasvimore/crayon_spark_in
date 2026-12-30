import React, { useRef, useState } from 'react';
import { Volume2, RotateCcw, Star } from 'lucide-react';
import { AgeGroup } from '../../types';
import { playPop, playSuccess, speak } from '../../utils/sound';

interface AlphabetLearningProps {
  ageGroup: AgeGroup;
  onEarnStar: () => void;
}

const LETTERS = [
  { letter: 'A', word: 'Apple', emoji: '🍎', phonetic: 'A for Apple. Ah, ah, Apple!' },
  { letter: 'B', word: 'Ball', emoji: '⚽', phonetic: 'B for Ball. Buh, buh, Ball!' },
  { letter: 'C', word: 'Cat', emoji: '🐱', phonetic: 'C for Cat. Kuh, kuh, Cat!' },
  { letter: 'D', word: 'Dog', emoji: '🐶', phonetic: 'D for Dog. Duh, duh, Dog!' },
  { letter: 'E', word: 'Elephant', emoji: '🐘', phonetic: 'E for Elephant. Eh, eh, Elephant!' },
  { letter: 'F', word: 'Fish', emoji: '🐠', phonetic: 'F for Fish. Fuh, fuh, Fish!' },
  { letter: 'G', word: 'Grapes', emoji: '🍇', phonetic: 'G for Grapes. Guh, guh, Grapes!' },
  { letter: 'H', word: 'House', emoji: '🏠', phonetic: 'H for House. Huh, huh, House!' },
  { letter: 'I', word: 'Ice Cream', emoji: '🍦', phonetic: 'I for Ice Cream!' },
  { letter: 'J', word: 'Jug', emoji: '🏺', phonetic: 'J for Jug. Juh, juh, Jug!' },
  { letter: 'K', word: 'Kite', emoji: '🪁', phonetic: 'K for Kite. Kuh, kuh, Kite!' },
  { letter: 'L', word: 'Lion', emoji: '🦁', phonetic: 'L for Lion. Lll, Lion!' },
  { letter: 'M', word: 'Mango', emoji: '🥭', phonetic: 'M for Mango. Mmm, Mango!' },
  { letter: 'N', word: 'Nest', emoji: '🪹', phonetic: 'N for Nest. Nnn, Nest!' },
  { letter: 'O', word: 'Orange', emoji: '🍊', phonetic: 'O for Orange. Oh, oh, Orange!' },
  { letter: 'P', word: 'Peacock', emoji: '🦚', phonetic: 'P for Peacock. Puh, puh, Peacock!' },
  { letter: 'Q', word: 'Queen', emoji: '👑', phonetic: 'Q for Queen. Kwuh, Queen!' },
  { letter: 'R', word: 'Rabbit', emoji: '🐰', phonetic: 'R for Rabbit. Rrr, Rabbit!' },
  { letter: 'S', word: 'Sun', emoji: '☀️', phonetic: 'S for Sun. Sss, Sun!' },
  { letter: 'T', word: 'Tiger', emoji: '🐯', phonetic: 'T for Tiger. Tuh, tuh, Tiger!' },
  { letter: 'U', word: 'Umbrella', emoji: '☂️', phonetic: 'U for Umbrella. Uh, uh, Umbrella!' },
  { letter: 'V', word: 'Van', emoji: '🚐', phonetic: 'V for Van. Vvv, Van!' },
  { letter: 'W', word: 'Watch', emoji: '⌚', phonetic: 'W for Watch. Wuh, Watch!' },
  { letter: 'X', word: 'Xylophone', emoji: '🎶', phonetic: 'X for Xylophone!' },
  { letter: 'Y', word: 'Yak', emoji: '🐃', phonetic: 'Y for Yak. Yuh, yuh, Yak!' },
  { letter: 'Z', word: 'Zebra', emoji: '🦓', phonetic: 'Z for Zebra. Zzz, Zebra!' },
];

export const AlphabetLearning: React.FC<AlphabetLearningProps> = ({ ageGroup, onEarnStar }) => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [tracedOnce, setTracedOnce] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);

  const visibleLetters = ageGroup === '3-4' ? LETTERS.slice(0, 12) : LETTERS;
  const current = visibleLetters[selectedIdx] ?? visibleLetters[0];

  const getPos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const startDraw = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    canvas.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;
    const { x, y } = getPos(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.strokeStyle = '#FF6B35';
    ctx.lineWidth = 14;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
  };

  const moveDraw = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const { x, y } = getPos(e);
    ctx.lineTo(x, y);
    ctx.stroke();
    if (!tracedOnce) {
      setTracedOnce(true);
      playSuccess();
      onEarnStar();
    }
  };

  const endDraw = () => {
    isDrawingRef.current = false;
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setTracedOnce(false);
    playPop(400);
  };

  return (
    <div className="space-y-4 animate-pop-in">
      <div className="flex flex-wrap gap-1.5 sm:gap-2">
        {visibleLetters.map((item, idx) => (
          <button
            key={item.letter}
            onClick={() => {
              playPop(540);
              setSelectedIdx(idx);
              clearCanvas();
              speak(item.phonetic);
            }}
            className={`w-10 h-10 sm:w-11 sm:h-11 rounded-2xl font-display text-lg sm:text-xl font-bold transition-all cursor-pointer active:scale-90 ${
              selectedIdx === idx
                ? 'bg-violet-500 text-white shadow-md scale-105'
                : 'bg-white border-2 border-slate-200 text-slate-700 hover:bg-violet-50'
            }`}
          >
            {item.letter}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="bg-white rounded-3xl border-4 border-violet-200 p-6 flex flex-col items-center justify-center text-center shadow-md">
          <div className="text-7xl mb-3 animate-float-slow">{current.emoji}</div>
          <div className="text-5xl font-display font-bold text-violet-600">
            {current.letter}
            <span className="text-violet-300 mx-1">/</span>
            {current.letter.toLowerCase()}
          </div>
          <div className="text-2xl font-bold text-slate-800 mt-1">{current.word}</div>
          <button
            onClick={() => speak(current.phonetic)}
            className="mt-4 px-5 py-2.5 rounded-2xl bg-violet-100 text-violet-800 font-bold flex items-center gap-2 hover:bg-violet-200 active:scale-95 transition-transform cursor-pointer"
          >
            <Volume2 className="w-5 h-5" />
            Listen Again
          </button>
        </div>

        <div className="bg-white rounded-3xl border-4 border-amber-200 p-4 flex flex-col items-center shadow-md">
          <div className="w-full flex items-center justify-between mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
              Trace &quot;{current.letter}&quot; with your finger
            </span>
            <button
              onClick={clearCanvas}
              className="px-3 py-1.5 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Clear
            </button>
          </div>

          <div className="relative w-full max-w-[280px] aspect-square rounded-2xl bg-amber-50/70 border-2 border-dashed border-amber-300 overflow-hidden select-none">
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <span className="font-display text-[150px] font-bold text-amber-200/80 leading-none">
                {current.letter}
              </span>
            </div>
            <canvas
              ref={canvasRef}
              width={280}
              height={280}
              onPointerDown={startDraw}
              onPointerMove={moveDraw}
              onPointerUp={endDraw}
              onPointerCancel={endDraw}
              className="relative z-10 w-full h-full touch-none cursor-crosshair"
            />
          </div>

          {tracedOnce && (
            <div className="mt-2 text-xs font-bold text-amber-700 flex items-center gap-1 animate-bounce">
              <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
              Great tracing! +1 Star
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
