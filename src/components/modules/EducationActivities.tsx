import React, { useState } from 'react';
import { Volume2, Star, Sparkles } from 'lucide-react';
import { AgeGroup } from '../../types';
import { playPop, playSuccess, speak } from '../../utils/sound';

interface EducationActivitiesProps {
  ageGroup: AgeGroup;
  onEarnStar: () => void;
}

type ActivityTab = 'shapes' | 'india' | 'habits';

/* -------------------- 1. COLORS & SHAPES -------------------- */
interface ShapeQuestion {
  targetName: string;
  prompt: string;
  options: { id: string; label: string; color: string; shape: 'circle' | 'square' | 'triangle' | 'star' }[];
}

const SHAPE_QUESTIONS: ShapeQuestion[] = [
  {
    targetName: 'Red Circle',
    prompt: 'Tap the Red Circle!',
    options: [
      { id: 'Red Circle', label: 'Circle', color: '#EF4444', shape: 'circle' },
      { id: 'Blue Square', label: 'Square', color: '#3B82F6', shape: 'square' },
      { id: 'Yellow Star', label: 'Star', color: '#FACC15', shape: 'star' },
      { id: 'Green Triangle', label: 'Triangle', color: '#22C55E', shape: 'triangle' },
    ],
  },
  {
    targetName: 'Yellow Star',
    prompt: 'Find the Yellow Star!',
    options: [
      { id: 'Purple Square', label: 'Square', color: '#8B5CF6', shape: 'square' },
      { id: 'Yellow Star', label: 'Star', color: '#FACC15', shape: 'star' },
      { id: 'Orange Circle', label: 'Circle', color: '#F97316', shape: 'circle' },
      { id: 'Teal Triangle', label: 'Triangle', color: '#14B8A6', shape: 'triangle' },
    ],
  },
  {
    targetName: 'Green Triangle',
    prompt: 'Tap the Green Triangle!',
    options: [
      { id: 'Pink Circle', label: 'Circle', color: '#EC4899', shape: 'circle' },
      { id: 'Green Triangle', label: 'Triangle', color: '#22C55E', shape: 'triangle' },
      { id: 'Blue Star', label: 'Star', color: '#3B82F6', shape: 'star' },
      { id: 'Amber Square', label: 'Square', color: '#F59E0B', shape: 'square' },
    ],
  },
  {
    targetName: 'Blue Square',
    prompt: 'Find the Blue Square!',
    options: [
      { id: 'Red Star', label: 'Star', color: '#EF4444', shape: 'star' },
      { id: 'Green Circle', label: 'Circle', color: '#22C55E', shape: 'circle' },
      { id: 'Blue Square', label: 'Square', color: '#3B82F6', shape: 'square' },
      { id: 'Orange Triangle', label: 'Triangle', color: '#F97316', shape: 'triangle' },
    ],
  },
];

function renderShapeSvg(shape: 'circle' | 'square' | 'triangle' | 'star', color: string) {
  if (shape === 'circle') {
    return (
      <svg viewBox="0 0 100 100" className="w-16 h-16">
        <circle cx="50" cy="50" r="38" fill={color} stroke="#1E293B" strokeWidth="4" />
      </svg>
    );
  }
  if (shape === 'square') {
    return (
      <svg viewBox="0 0 100 100" className="w-16 h-16">
        <rect x="16" y="16" width="68" height="68" rx="10" fill={color} stroke="#1E293B" strokeWidth="4" />
      </svg>
    );
  }
  if (shape === 'triangle') {
    return (
      <svg viewBox="0 0 100 100" className="w-16 h-16">
        <polygon points="50,14 86,84 14,84" fill={color} stroke="#1E293B" strokeWidth="4" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 100 100" className="w-16 h-16">
      <polygon
        points="50,10 61,36 90,38 68,57 75,85 50,70 25,85 32,57 10,38 39,36"
        fill={color}
        stroke="#1E293B"
        strokeWidth="4"
      />
    </svg>
  );
}

/* -------------------- 2. MY INDIA EXPLORER -------------------- */
const INDIA_CARDS = [
  {
    id: 'diwali',
    emoji: '🪔',
    title: 'Diwali',
    shortFact: 'Diwali is the Festival of Lights! Families light clay diyas and share sweets.',
    extraFact: 'People also make colorful Rangoli patterns at their doorstep to welcome joy.',
  },
  {
    id: 'peacock',
    emoji: '🦚',
    title: 'Peacock',
    shortFact: 'The Peacock is the national bird of India. It loves to dance in the rain!',
    extraFact: 'A peacock has shimmering blue and green feathers with eye-like spots.',
  },
  {
    id: 'mango',
    emoji: '🥭',
    title: 'Mango',
    shortFact: 'Mango is the king of fruits in India! It is sweet, juicy, and golden yellow.',
    extraFact: 'Famous Indian mangoes include Alphonso, Kesar, and Dasheri.',
  },
  {
    id: 'lotus',
    emoji: '🪷',
    title: 'Lotus',
    shortFact: 'The Lotus is India’s national flower. It blooms beautifully on water ponds!',
    extraFact: 'Even though it grows in muddy water, lotus petals stay clean and bright.',
  },
  {
    id: 'holi',
    emoji: '🎨',
    title: 'Holi',
    shortFact: 'Holi is the Festival of Colors! Everyone celebrates spring with gulal and laughter.',
    extraFact: 'Families enjoy festive treats like gujiya and dance together.',
  },
  {
    id: 'tiger',
    emoji: '🐯',
    title: 'Bengal Tiger',
    shortFact: 'The Royal Bengal Tiger is India’s national animal. It has orange fur with black stripes!',
    extraFact: 'Every tiger has its own unique stripe pattern, just like human fingerprints.',
  },
];

/* -------------------- 3. GOOD HABITS QUIZ -------------------- */
const HABIT_QUESTIONS = [
  {
    emoji: '🧼',
    question: 'What should we do before eating food?',
    options: [
      { text: 'Wash our hands with soap', correct: true },
      { text: 'Play in the mud', correct: false },
    ],
    feedback: 'Always wash your hands with soap before eating to stay healthy!',
  },
  {
    emoji: '🪥',
    question: 'When should we brush our teeth?',
    options: [
      { text: 'Only on Sundays', correct: false },
      { text: 'Every morning and night', correct: true },
    ],
    feedback: 'Brushing every morning and night keeps our teeth strong and shiny!',
  },
  {
    emoji: '🤝',
    question: 'What magic word do we say when someone shares a toy?',
    options: [
      { text: 'Thank you!', correct: true },
      { text: 'Go away!', correct: false },
    ],
    feedback: 'Saying Thank you makes everyone feel happy and respected!',
  },
  {
    emoji: '💧',
    question: 'What should we do after turning on a water tap?',
    options: [
      { text: 'Leave it running', correct: false },
      { text: 'Turn it off tightly to save water', correct: true },
    ],
    feedback: 'Saving water helps our planet, plants, and animals!',
  },
];

export const EducationActivities: React.FC<EducationActivitiesProps> = ({ ageGroup, onEarnStar }) => {
  const [tab, setTab] = useState<ActivityTab>('shapes');

  // Shapes state
  const [shapeIdx, setShapeIdx] = useState(0);
  const [shapeSolved, setShapeSolved] = useState(false);
  const [shapeMsg, setShapeMsg] = useState<string | null>(null);
  const currentShapeQ = SHAPE_QUESTIONS[shapeIdx % SHAPE_QUESTIONS.length];

  // India explorer state
  const [selectedIndiaId, setSelectedIndiaId] = useState(INDIA_CARDS[0].id);
  const activeIndia = INDIA_CARDS.find((c) => c.id === selectedIndiaId) ?? INDIA_CARDS[0];

  // Habits state
  const [habitIdx, setHabitIdx] = useState(0);
  const [habitSolved, setHabitSolved] = useState(false);
  const [habitMsg, setHabitMsg] = useState<string | null>(null);
  const currentHabit = HABIT_QUESTIONS[habitIdx % HABIT_QUESTIONS.length];

  const handleShapeOption = (optId: string) => {
    if (shapeSolved) return;
    if (optId === currentShapeQ.targetName) {
      setShapeSolved(true);
      setShapeMsg(`Yay! That is the ${currentShapeQ.targetName}!`);
      playSuccess();
      speak(`Yay! That is the ${currentShapeQ.targetName}!`);
      onEarnStar();
    } else {
      playPop(260);
      setShapeMsg(`Oops, that's ${optId}. Try finding the ${currentShapeQ.targetName}!`);
    }
  };

  const handleHabitOption = (opt: { text: string; correct: boolean }) => {
    if (habitSolved) return;
    if (opt.correct) {
      setHabitSolved(true);
      setHabitMsg(currentHabit.feedback);
      playSuccess();
      speak(currentHabit.feedback);
      onEarnStar();
    } else {
      playPop(260);
      setHabitMsg('Not quite! Try the other choice.');
    }
  };

  return (
    <div className="space-y-4 animate-pop-in">
      {/* Sub-tabs */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => {
            playPop(520);
            setTab('shapes');
          }}
          className={`px-4 py-2 rounded-2xl font-bold text-sm cursor-pointer transition-all ${
            tab === 'shapes'
              ? 'bg-lime-600 text-white shadow-md'
              : 'bg-white border-2 border-slate-200 text-slate-700 hover:bg-lime-50'
          }`}
        >
          🎨 Colors &amp; Shapes
        </button>
        <button
          onClick={() => {
            playPop(560);
            setTab('india');
          }}
          className={`px-4 py-2 rounded-2xl font-bold text-sm cursor-pointer transition-all ${
            tab === 'india'
              ? 'bg-orange-500 text-white shadow-md'
              : 'bg-white border-2 border-slate-200 text-slate-700 hover:bg-orange-50'
          }`}
        >
          🇮🇳 My India
        </button>
        <button
          onClick={() => {
            playPop(600);
            setTab('habits');
          }}
          className={`px-4 py-2 rounded-2xl font-bold text-sm cursor-pointer transition-all ${
            tab === 'habits'
              ? 'bg-emerald-600 text-white shadow-md'
              : 'bg-white border-2 border-slate-200 text-slate-700 hover:bg-emerald-50'
          }`}
        >
          🌟 Good Habits
        </button>
      </div>

      {/* 1. COLORS & SHAPES */}
      {tab === 'shapes' && (
        <div className="bg-white rounded-3xl border-4 border-lime-200 p-5 sm:p-6 shadow-md text-center space-y-5">
          <div className="flex items-center justify-center gap-3">
            <h3 className="font-display text-2xl font-bold text-slate-800">
              {currentShapeQ.prompt}
            </h3>
            <button
              onClick={() => speak(currentShapeQ.prompt)}
              className="p-2 rounded-xl bg-lime-100 text-lime-800 hover:bg-lime-200 cursor-pointer"
              aria-label="Listen to question"
            >
              <Volume2 className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-xl mx-auto">
            {currentShapeQ.options.map((opt) => (
              <button
                key={opt.id}
                onClick={() => handleShapeOption(opt.id)}
                className={`p-4 rounded-2xl border-2 flex flex-col items-center justify-center gap-2 transition-all cursor-pointer active:scale-95 ${
                  shapeSolved && opt.id === currentShapeQ.targetName
                    ? 'bg-emerald-50 border-emerald-500 scale-105 shadow-md'
                    : 'bg-slate-50 border-slate-200 hover:bg-lime-50'
                }`}
              >
                {renderShapeSvg(opt.shape, opt.color)}
                <span className="font-bold text-xs text-slate-700">
                  {ageGroup === '5-7' ? opt.id : opt.label}
                </span>
              </button>
            ))}
          </div>

          {shapeMsg && (
            <div
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-2xl font-bold text-sm ${
                shapeSolved ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
              }`}
            >
              {shapeSolved && <Star className="w-4 h-4 fill-amber-400 text-amber-500" />}
              {shapeMsg}
            </div>
          )}

          {shapeSolved && (
            <div>
              <button
                onClick={() => {
                  playPop(540);
                  setShapeIdx((i) => i + 1);
                  setShapeSolved(false);
                  setShapeMsg(null);
                }}
                className="px-6 py-2.5 rounded-2xl bg-lime-600 hover:bg-lime-700 text-white font-bold cursor-pointer shadow"
              >
                Next Shape →
              </button>
            </div>
          )}
        </div>
      )}

      {/* 2. MY INDIA EXPLORER */}
      {tab === 'india' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {INDIA_CARDS.map((card) => (
              <button
                key={card.id}
                onClick={() => {
                  playPop(540);
                  setSelectedIndiaId(card.id);
                  speak(
                    ageGroup === '5-7'
                      ? `${card.title}. ${card.shortFact} ${card.extraFact}`
                      : `${card.title}. ${card.shortFact}`
                  );
                }}
                className={`px-4 py-2 rounded-2xl font-bold text-sm flex items-center gap-2 transition-all cursor-pointer ${
                  selectedIndiaId === card.id
                    ? 'bg-orange-500 text-white shadow-md scale-105'
                    : 'bg-white border-2 border-slate-200 text-slate-700 hover:bg-orange-50'
                }`}
              >
                <span>{card.emoji}</span>
                {card.title}
              </button>
            ))}
          </div>

          <div className="bg-white rounded-3xl border-4 border-orange-200 p-6 shadow-md text-center max-w-xl mx-auto">
            <div className="text-7xl mb-3 animate-float-slow">{activeIndia.emoji}</div>
            <h3 className="font-display text-3xl font-bold text-orange-600 mb-2">
              {activeIndia.title}
            </h3>
            <p className="text-slate-700 text-lg font-semibold leading-relaxed">
              {activeIndia.shortFact}
            </p>
            {ageGroup === '5-7' && (
              <p className="text-slate-500 text-sm mt-2">{activeIndia.extraFact}</p>
            )}
            <button
              onClick={() => {
                speak(
                  ageGroup === '5-7'
                    ? `${activeIndia.title}. ${activeIndia.shortFact} ${activeIndia.extraFact}`
                    : `${activeIndia.title}. ${activeIndia.shortFact}`
                );
                onEarnStar();
              }}
              className="mt-5 px-5 py-2.5 rounded-2xl bg-orange-100 hover:bg-orange-200 text-orange-800 font-bold inline-flex items-center gap-2 cursor-pointer"
            >
              <Volume2 className="w-5 h-5" />
              Listen &amp; Earn Star
            </button>
          </div>
        </div>
      )}

      {/* 3. GOOD HABITS QUIZ */}
      {tab === 'habits' && (
        <div className="bg-white rounded-3xl border-4 border-emerald-200 p-5 sm:p-6 shadow-md text-center space-y-5 max-w-xl mx-auto">
          <div className="text-6xl animate-float-slow">{currentHabit.emoji}</div>
          <div className="flex items-center justify-center gap-2">
            <h3 className="font-display text-2xl font-bold text-slate-800">
              {currentHabit.question}
            </h3>
            <button
              onClick={() => speak(currentHabit.question)}
              className="p-2 rounded-xl bg-emerald-100 text-emerald-800 cursor-pointer shrink-0"
              aria-label="Read question"
            >
              <Volume2 className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {currentHabit.options.map((opt) => (
              <button
                key={opt.text}
                onClick={() => handleHabitOption(opt)}
                className={`p-4 rounded-2xl border-2 font-bold text-base transition-all cursor-pointer active:scale-95 ${
                  habitSolved && opt.correct
                    ? 'bg-emerald-100 border-emerald-500 text-emerald-900 shadow-md'
                    : 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-emerald-50'
                }`}
              >
                {opt.text}
              </button>
            ))}
          </div>

          {habitMsg && (
            <div
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-2xl font-bold text-sm ${
                habitSolved ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
              }`}
            >
              {habitSolved && <Sparkles className="w-4 h-4 text-emerald-600" />}
              {habitMsg}
            </div>
          )}

          {habitSolved && (
            <div>
              <button
                onClick={() => {
                  playPop(540);
                  setHabitIdx((i) => i + 1);
                  setHabitSolved(false);
                  setHabitMsg(null);
                }}
                className="px-6 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold cursor-pointer shadow"
              >
                Next Habit →
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
