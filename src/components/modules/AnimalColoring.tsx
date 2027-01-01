import React, { useState } from 'react';
import { RotateCcw, Volume2, Star, Music } from 'lucide-react';
import { playAnimalSound, playAudioClip, playPop, playSuccess, speak } from '../../utils/sound';

interface AnimalColoringProps {
  onEarnStar: () => void;
}

const PALETTE = [
  { name: 'Orange', hex: '#FF7A33' },
  { name: 'Sunny', hex: '#FFD166' },
  { name: 'Leaf', hex: '#2EC4B6' },
  { name: 'Sky', hex: '#4EA8DE' },
  { name: 'Berry', hex: '#FF5D8F' },
  { name: 'Grape', hex: '#9B5DE5' },
  { name: 'Brown', hex: '#A47148' },
  { name: 'Grey', hex: '#94A3B8' },
  { name: 'White', hex: '#FFFFFF' },
];

type AnimalId = 'elephant' | 'owl' | 'fish' | 'lion' | 'frog';

const ANIMALS: {
  id: AnimalId;
  label: string;
  emoji: string;
  fact: string;
  partsTotal: number;
  animClass: string;
  actionText: string;
}[] = [
  {
    id: 'elephant',
    label: 'Hathi (Elephant)',
    emoji: '🐘',
    fact: 'Elephants love splashing water with their long trunks!',
    partsTotal: 6,
    animClass: 'animate-dance-wiggle',
    actionText: 'dancing happily!',
  },
  {
    id: 'owl',
    label: 'Ullu (Owl)',
    emoji: '🦉',
    fact: 'Owls can turn their heads almost all the way around!',
    partsTotal: 7,
    animClass: 'animate-dance-wiggle',
    actionText: 'flapping its wings!',
  },
  {
    id: 'fish',
    label: 'Machli (Fish)',
    emoji: '🐠',
    fact: 'Fish breathe underwater using their gills!',
    partsTotal: 7,
    animClass: 'animate-swim-glide',
    actionText: 'swimming in the sea!',
  },
  {
    id: 'lion',
    label: 'Sher (Lion)',
    emoji: '🦁',
    fact: 'A lion roar can be heard from 8 kilometers away!',
    partsTotal: 5,
    animClass: 'animate-happy-hop',
    actionText: 'bouncing with joy!',
  },
  {
    id: 'frog',
    label: 'Mendhak (Frog)',
    emoji: '🐸',
    fact: 'Frogs drink water through their skin, not their mouths!',
    partsTotal: 6,
    animClass: 'animate-happy-hop',
    actionText: 'hopping around!',
  },
];

export const AnimalColoring: React.FC<AnimalColoringProps> = ({ onEarnStar }) => {
  const [animal, setAnimal] = useState<AnimalId>('elephant');
  const [selectedColor, setSelectedColor] = useState<string>(PALETTE[0].hex);
  const [fills, setFills] = useState<Record<string, string>>({});
  const [completedAnimals, setCompletedAnimals] = useState<Record<string, boolean>>({});

  const activeAnimal = ANIMALS.find((a) => a.id === animal)!;
  const coloredCount = Object.keys(fills).filter((k) => k.startsWith(`${animal}-`)).length;
  const isCompleted = coloredCount >= activeAnimal.partsTotal || Boolean(completedAnimals[animal]);

  const paintPart = (partId: string) => {
    playPop(560);
    setFills((prev) => {
      const next = { ...prev, [`${animal}-${partId}`]: selectedColor };
      const countForAnimal = Object.keys(next).filter((k) => k.startsWith(`${animal}-`)).length;
      if (countForAnimal >= activeAnimal.partsTotal && !completedAnimals[animal]) {
        setCompletedAnimals((c) => ({ ...c, [animal]: true }));
        playSuccess();
        setTimeout(() => playAnimalSound(animal), 350);
        onEarnStar();
      }
      return next;
    });
  };

  const getFill = (partId: string, defaultFill = '#FFFFFF') =>
    fills[`${animal}-${partId}`] ?? defaultFill;

  const handleReset = () => {
    playPop(380);
    setFills((prev) => {
      const copy = { ...prev };
      Object.keys(copy).forEach((k) => {
        if (k.startsWith(`${animal}-`)) delete copy[k];
      });
      return copy;
    });
    setCompletedAnimals((c) => ({ ...c, [animal]: false }));
  };

  return (
    <div className="space-y-4 animate-pop-in">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-2 overflow-x-auto pb-1">
          {ANIMALS.map((a) => (
            <button
              key={a.id}
              onClick={() => {
                playPop(500);
                setAnimal(a.id);
                speak(a.label);
              }}
              className={`px-4 py-2 rounded-2xl font-bold text-sm flex items-center gap-2 transition-all cursor-pointer shrink-0 active:scale-95 ${
                animal === a.id
                  ? 'bg-orange-500 text-white shadow-md scale-105'
                  : 'bg-white text-slate-700 border-2 border-slate-200 hover:bg-orange-50'
              }`}
            >
              <span className="text-lg">{a.emoji}</span>
              {a.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => playAnimalSound(animal)}
            className="px-3.5 py-2 rounded-xl bg-amber-400 text-slate-900 font-bold text-sm flex items-center gap-1.5 hover:bg-amber-300 active:scale-95 transition-transform cursor-pointer shadow-sm"
          >
            <Music className="w-4 h-4" />
            Animal Sound
          </button>
          <button
            onClick={() => playAudioClip(`animal-${animal}`, activeAnimal.fact)}
            className="px-3 py-2 rounded-xl bg-teal-100 text-teal-800 font-bold text-sm flex items-center gap-1.5 hover:bg-teal-200 cursor-pointer"
          >
            <Volume2 className="w-4 h-4" />
            Fun Fact
          </button>
          <button
            onClick={handleReset}
            className="px-3 py-2 rounded-xl bg-slate-100 text-slate-700 font-bold text-sm flex items-center gap-1.5 hover:bg-slate-200 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            Clear
          </button>
        </div>
      </div>

      <div className="bg-white rounded-3xl border-4 border-amber-200 shadow-lg p-4 flex flex-col items-center">
        <div className="flex items-center justify-between w-full max-w-md mb-2">
          <p className="text-xs font-bold uppercase tracking-wider text-amber-600">
            Color all parts ({Math.min(coloredCount, activeAnimal.partsTotal)}/{activeAnimal.partsTotal})
          </p>
          <div className="w-28 h-2.5 bg-amber-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-orange-400 to-amber-500 transition-all duration-300"
              style={{
                width: `${Math.min(100, (coloredCount / activeAnimal.partsTotal) * 100)}%`,
              }}
            />
          </div>
        </div>

        {isCompleted && (
          <div className="mb-2 px-4 py-1.5 rounded-full bg-amber-100 text-amber-800 font-bold text-sm flex items-center gap-1.5 animate-bounce">
            <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
            Yay! Your {activeAnimal.label} is {activeAnimal.actionText} +1 Star!
          </div>
        )}

        <div
          className={`w-full max-w-xs aspect-square flex items-center justify-center transition-transform ${
            isCompleted ? activeAnimal.animClass : ''
          }`}
        >
          {animal === 'elephant' && (
            <svg viewBox="0 0 300 300" className="w-full h-full drop-shadow-sm">
              <ellipse
                cx="75"
                cy="135"
                rx="46"
                ry="62"
                fill={getFill('earL')}
                stroke="#1E293B"
                strokeWidth="5"
                className="cursor-pointer transition-colors"
                onClick={() => paintPart('earL')}
              />
              <ellipse
                cx="225"
                cy="135"
                rx="46"
                ry="62"
                fill={getFill('earR')}
                stroke="#1E293B"
                strokeWidth="5"
                className="cursor-pointer transition-colors"
                onClick={() => paintPart('earR')}
              />
              <ellipse
                cx="150"
                cy="210"
                rx="68"
                ry="58"
                fill={getFill('body')}
                stroke="#1E293B"
                strokeWidth="5"
                className="cursor-pointer transition-colors"
                onClick={() => paintPart('body')}
              />
              <circle
                cx="150"
                cy="125"
                r="58"
                fill={getFill('head')}
                stroke="#1E293B"
                strokeWidth="5"
                className="cursor-pointer transition-colors"
                onClick={() => paintPart('head')}
              />
              <path
                d="M136 142 Q136 205 170 205 Q186 205 186 188 Q186 176 173 176 Q162 176 162 142 Z"
                fill={getFill('trunk')}
                stroke="#1E293B"
                strokeWidth="5"
                className="cursor-pointer transition-colors"
                onClick={() => paintPart('trunk')}
              />
              <circle cx="128" cy="112" r="7" fill="#1E293B" />
              <circle cx="172" cy="112" r="7" fill="#1E293B" />
              <circle cx="130" cy="110" r="2.5" fill="#FFFFFF" />
              <circle cx="174" cy="110" r="2.5" fill="#FFFFFF" />
              <path
                d="M122 72 L134 48 L150 64 L166 48 L178 72 Z"
                fill={getFill('crown', '#FFFFFF')}
                stroke="#1E293B"
                strokeWidth="4"
                className="cursor-pointer transition-colors"
                onClick={() => paintPart('crown')}
              />
            </svg>
          )}

          {animal === 'owl' && (
            <svg viewBox="0 0 300 300" className="w-full h-full drop-shadow-sm">
              <ellipse
                cx="78"
                cy="175"
                rx="32"
                ry="58"
                fill={getFill('wingL')}
                stroke="#1E293B"
                strokeWidth="5"
                className="cursor-pointer"
                onClick={() => paintPart('wingL')}
              />
              <ellipse
                cx="222"
                cy="175"
                rx="32"
                ry="58"
                fill={getFill('wingR')}
                stroke="#1E293B"
                strokeWidth="5"
                className="cursor-pointer"
                onClick={() => paintPart('wingR')}
              />
              <ellipse
                cx="150"
                cy="165"
                rx="72"
                ry="85"
                fill={getFill('body')}
                stroke="#1E293B"
                strokeWidth="5"
                className="cursor-pointer"
                onClick={() => paintPart('body')}
              />
              <ellipse
                cx="150"
                cy="192"
                rx="46"
                ry="48"
                fill={getFill('belly')}
                stroke="#1E293B"
                strokeWidth="4"
                className="cursor-pointer"
                onClick={() => paintPart('belly')}
              />
              <circle
                cx="122"
                cy="115"
                r="26"
                fill={getFill('eyeL')}
                stroke="#1E293B"
                strokeWidth="4"
                className="cursor-pointer"
                onClick={() => paintPart('eyeL')}
              />
              <circle
                cx="178"
                cy="115"
                r="26"
                fill={getFill('eyeR')}
                stroke="#1E293B"
                strokeWidth="4"
                className="cursor-pointer"
                onClick={() => paintPart('eyeR')}
              />
              <circle cx="122" cy="115" r="10" fill="#1E293B" />
              <circle cx="178" cy="115" r="10" fill="#1E293B" />
              <polygon
                points="150,132 138,148 162,148"
                fill={getFill('beak', '#FFFFFF')}
                stroke="#1E293B"
                strokeWidth="4"
                className="cursor-pointer"
                onClick={() => paintPart('beak')}
              />
            </svg>
          )}

          {animal === 'fish' && (
            <svg viewBox="0 0 300 300" className="w-full h-full drop-shadow-sm">
              <polygon
                points="205,150 270,95 270,205"
                fill={getFill('tail')}
                stroke="#1E293B"
                strokeWidth="5"
                className="cursor-pointer"
                onClick={() => paintPart('tail')}
              />
              <path
                d="M110 92 Q140 42 175 94 Z"
                fill={getFill('finTop')}
                stroke="#1E293B"
                strokeWidth="5"
                className="cursor-pointer"
                onClick={() => paintPart('finTop')}
              />
              <ellipse
                cx="135"
                cy="150"
                rx="82"
                ry="60"
                fill={getFill('body')}
                stroke="#1E293B"
                strokeWidth="5"
                className="cursor-pointer"
                onClick={() => paintPart('body')}
              />
              <path d="M135 90 Q152 150 135 210" fill="none" stroke="#1E293B" strokeWidth="5" />
              <ellipse
                cx="145"
                cy="165"
                rx="24"
                ry="14"
                fill={getFill('finSide')}
                stroke="#1E293B"
                strokeWidth="4"
                className="cursor-pointer"
                onClick={() => paintPart('finSide')}
              />
              <circle cx="88" cy="135" r="14" fill="#FFFFFF" stroke="#1E293B" strokeWidth="4" />
              <circle cx="85" cy="135" r="6" fill="#1E293B" />
              <circle
                cx="34"
                cy="115"
                r="10"
                fill={getFill('bubble1', '#FFFFFF')}
                stroke="#38BDF8"
                strokeWidth="3"
                className="cursor-pointer"
                onClick={() => paintPart('bubble1')}
              />
              <circle
                cx="26"
                cy="82"
                r="14"
                fill={getFill('bubble2', '#FFFFFF')}
                stroke="#38BDF8"
                strokeWidth="3"
                className="cursor-pointer"
                onClick={() => paintPart('bubble2')}
              />
            </svg>
          )}

          {animal === 'lion' && (
            <svg viewBox="0 0 300 300" className="w-full h-full drop-shadow-sm">
              {/* Mane */}
              <circle
                cx="150"
                cy="125"
                r="76"
                fill={getFill('mane')}
                stroke="#1E293B"
                strokeWidth="5"
                strokeDasharray="18 8"
                className="cursor-pointer"
                onClick={() => paintPart('mane')}
              />
              {/* Ears */}
              <circle
                cx="96"
                cy="74"
                r="18"
                fill={getFill('earL')}
                stroke="#1E293B"
                strokeWidth="4"
                className="cursor-pointer"
                onClick={() => paintPart('earL')}
              />
              <circle
                cx="204"
                cy="74"
                r="18"
                fill={getFill('earR')}
                stroke="#1E293B"
                strokeWidth="4"
                className="cursor-pointer"
                onClick={() => paintPart('earR')}
              />
              {/* Body */}
              <ellipse
                cx="150"
                cy="225"
                rx="56"
                ry="48"
                fill={getFill('body')}
                stroke="#1E293B"
                strokeWidth="5"
                className="cursor-pointer"
                onClick={() => paintPart('body')}
              />
              {/* Face */}
              <circle
                cx="150"
                cy="125"
                r="50"
                fill={getFill('face')}
                stroke="#1E293B"
                strokeWidth="5"
                className="cursor-pointer"
                onClick={() => paintPart('face')}
              />
              <circle cx="132" cy="115" r="6" fill="#1E293B" />
              <circle cx="168" cy="115" r="6" fill="#1E293B" />
              <polygon points="150,128 140,140 160,140" fill="#1E293B" />
              <path d="M136 148 Q150 160 164 148" fill="none" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
            </svg>
          )}

          {animal === 'frog' && (
            <svg viewBox="0 0 300 300" className="w-full h-full drop-shadow-sm">
              {/* Hind legs */}
              <ellipse
                cx="78"
                cy="222"
                rx="34"
                ry="24"
                fill={getFill('legL')}
                stroke="#1E293B"
                strokeWidth="5"
                className="cursor-pointer"
                onClick={() => paintPart('legL')}
              />
              <ellipse
                cx="222"
                cy="222"
                rx="34"
                ry="24"
                fill={getFill('legR')}
                stroke="#1E293B"
                strokeWidth="5"
                className="cursor-pointer"
                onClick={() => paintPart('legR')}
              />
              {/* Body */}
              <ellipse
                cx="150"
                cy="185"
                rx="78"
                ry="62"
                fill={getFill('body')}
                stroke="#1E293B"
                strokeWidth="5"
                className="cursor-pointer"
                onClick={() => paintPart('body')}
              />
              {/* Belly */}
              <ellipse
                cx="150"
                cy="202"
                rx="50"
                ry="38"
                fill={getFill('belly')}
                stroke="#1E293B"
                strokeWidth="4"
                className="cursor-pointer"
                onClick={() => paintPart('belly')}
              />
              {/* Big Eyes */}
              <circle
                cx="106"
                cy="112"
                r="26"
                fill={getFill('eyeL')}
                stroke="#1E293B"
                strokeWidth="5"
                className="cursor-pointer"
                onClick={() => paintPart('eyeL')}
              />
              <circle
                cx="194"
                cy="112"
                r="26"
                fill={getFill('eyeR')}
                stroke="#1E293B"
                strokeWidth="5"
                className="cursor-pointer"
                onClick={() => paintPart('eyeR')}
              />
              <circle cx="106" cy="112" r="10" fill="#1E293B" />
              <circle cx="194" cy="112" r="10" fill="#1E293B" />
              <path d="M112 162 Q150 190 188 162" fill="none" stroke="#1E293B" strokeWidth="5" strokeLinecap="round" />
            </svg>
          )}
        </div>

        <div className="mt-4 flex flex-wrap justify-center gap-2.5">
          {PALETTE.map((c) => (
            <button
              key={c.name}
              onClick={() => {
                playPop(640);
                setSelectedColor(c.hex);
              }}
              aria-label={c.name}
              style={{ backgroundColor: c.hex }}
              className={`w-11 h-11 rounded-full border-4 transition-transform cursor-pointer ${
                selectedColor === c.hex
                  ? 'border-slate-900 scale-115 shadow-md'
                  : 'border-slate-200 hover:scale-105'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
