import React, { useRef, useState } from 'react';
import { Volume2, RotateCcw, Star } from 'lucide-react';
import { AgeGroup } from '../../types';
import { playAudioClip, playPop, playSuccess } from '../../utils/sound';

interface AlphabetLearningProps {
  ageGroup: AgeGroup;
  onEarnStar: () => void;
}

const LETTERS = [
  { letter: 'A', word: 'Apple', emoji: '🍎' },
  { letter: 'B', word: 'Ball', emoji: '⚽' },
  { letter: 'C', word: 'Cat', emoji: '🐱' },
  { letter: 'D', word: 'Dog', emoji: '🐶' },
  { letter: 'E', word: 'Elephant', emoji: '🐘' },
  { letter: 'F', word: 'Fish', emoji: '🐠' },
  { letter: 'G', word: 'Grapes', emoji: '🍇' },
  { letter: 'H', word: 'House', emoji: '🏠' },
  { letter: 'I', word: 'Ice Cream', emoji: '🍦' },
  { letter: 'J', word: 'Jug', emoji: '🏺' },
  { letter: 'K', word: 'Kite', emoji: '🪁' },
  { letter: 'L', word: 'Lion', emoji: '🦁' },
  { letter: 'M', word: 'Mango', emoji: '🥭' },
  { letter: 'N', word: 'Nest', emoji: '🪹' },
  { letter: 'O', word: 'Orange', emoji: '🍊' },
  { letter: 'P', word: 'Peacock', emoji: '🦚' },
  { letter: 'Q', word: 'Queen', emoji: '👑' },
  { letter: 'R', word: 'Rabbit', emoji: '🐰' },
  { letter: 'S', word: 'Sun', emoji: '☀️' },
  { letter: 'T', word: 'Tiger', emoji: '🐯' },
  { letter: 'U', word: 'Umbrella', emoji: '☂️' },
  { letter: 'V', word: 'Van', emoji: '🚐' },
  { letter: 'W', word: 'Watch', emoji: '⌚' },
  { letter: 'X', word: 'Xylophone', emoji: '🎶' },
  { letter: 'Y', word: 'Yak', emoji: '🐃' },
  { letter: 'Z', word: 'Zebra', emoji: '🦓' },
];

function buildAlphabetSpeech(letter: string, word: string): string {
  const spelled = word
    .toUpperCase()
    .replace(/[^A-Z]/g, '')
    .split('')
    .join(', ');
  return `${letter} for ${word}. ${spelled}, ${word}!`;
}

export const AlphabetLearning: React.FC<AlphabetLearningProps> = ({ ageGroup, onEarnStar }) => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [traceLowercase, setTraceLowercase] = useState(false);
  const [tracedOnce, setTracedOnce] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);

  const current = LETTERS[selectedIdx] ?? LETTERS[0];
  const showBothCases = ageGroup === '5-7';
  const traceChar = showBothCases && traceLowercase ? current.letter.toLowerCase() : current.letter;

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
        {LETTERS.map((item, idx) => (
          <button
            key={item.letter}
            onClick={() => {
              playPop(540);
              setSelectedIdx(idx);
              clearCanvas();
              playAudioClip(`alpha-${item.letter}`, buildAlphabetSpeech(item.letter, item.word), 0.85);
            }}
            className={`h-10 sm:h-11 rounded-2xl font-display font-bold transition-all cursor-pointer active:scale-90 ${
              showBothCases ? 'px-2.5 sm:px-3 text-base sm:text-lg' : 'w-10 sm:w-11 text-lg sm:text-xl'
            } ${
              selectedIdx === idx
                ? 'bg-violet-500 text-white shadow-md scale-105'
                : 'bg-white border-2 border-slate-200 text-slate-700 hover:bg-violet-50'
            }`}
          >
            {showBothCases ? `${item.letter}${item.letter.toLowerCase()}` : item.letter}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="bg-white rounded-3xl border-4 border-violet-200 p-6 flex flex-col items-center justify-center text-center shadow-md">
          <div className="text-7xl mb-3 animate-float-slow">{current.emoji}</div>
          <div className="text-5xl font-display font-bold text-violet-600">
            {current.letter}
            {showBothCases && (
              <>
                <span className="text-violet-300 mx-1">/</span>
                {current.letter.toLowerCase()}
              </>
            )}
          </div>
          <div className="text-2xl font-bold text-slate-800 mt-1">{current.word}</div>
          <button
            onClick={() =>
              playAudioClip(`alpha-${current.letter}`, buildAlphabetSpeech(current.letter, current.word), 0.85)
            }
            className="mt-4 px-5 py-2.5 rounded-2xl bg-violet-100 text-violet-800 font-bold flex items-center gap-2 hover:bg-violet-200 active:scale-95 transition-transform cursor-pointer"
          >
            <Volume2 className="w-5 h-5" />
            Listen Again
          </button>
        </div>

        <div className="bg-white rounded-3xl border-4 border-amber-200 p-4 flex flex-col items-center shadow-md">
          <div className="w-full flex flex-wrap items-center justify-between gap-2 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
              Trace &quot;{traceChar}&quot; with your finger
            </span>
            <div className="flex items-center gap-1.5">
              {showBothCases && (
                <button
                  onClick={() => {
                    setTraceLowercase((v) => !v);
                    clearCanvas();
                  }}
                  className="px-2.5 py-1.5 rounded-xl bg-violet-100 text-violet-800 text-xs font-bold cursor-pointer"
                >
                  {traceLowercase ? 'Trace Capital' : 'Trace Small'}
                </button>
              )}
              <button
                onClick={clearCanvas}
                className="px-3 py-1.5 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Clear
              </button>
            </div>
          </div>

          <div className="relative w-full max-w-[280px] aspect-square rounded-2xl bg-amber-50/70 border-2 border-dashed border-amber-300 overflow-hidden select-none">
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <span className="font-display text-[150px] font-bold text-amber-200/80 leading-none">
                {traceChar}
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
