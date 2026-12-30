import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Sparkles,
  Star,
  UserCheck,
  Palette,
  BookOpen,
  Hash,
  Moon,
  Puzzle,
  Pencil,
  GraduationCap,
} from 'lucide-react';
import { ActivityId, ChildProfile } from './types';
import { ProfileSetup } from './components/ProfileSetup';
import { AnimalColoring } from './components/modules/AnimalColoring';
import { AlphabetLearning } from './components/modules/AlphabetLearning';
import { NumberLearning } from './components/modules/NumberLearning';
import { BedtimeStories } from './components/modules/BedtimeStories';
import { FreeDrawing } from './components/modules/FreeDrawing';
import { ComingSoonModule } from './components/modules/ComingSoonModule';
import { playPop, stopSpeaking } from './utils/sound';

const STORAGE_KEY = 'crayon_spark_profile_v1';

interface ModuleCard {
  id: Exclude<ActivityId, 'home'>;
  title: string;
  subtitle: string;
  emoji: string;
  colorClass: string;
  badge: string;
  icon: React.ReactNode;
}

const MODULES: ModuleCard[] = [
  {
    id: 'coloring',
    title: 'Animal Coloring',
    subtitle: 'Tap & fill cute animals',
    emoji: '🐘',
    colorClass: 'from-orange-400 to-amber-500',
    badge: 'Live',
    icon: <Palette className="w-6 h-6 text-white" />,
  },
  {
    id: 'alphabet',
    title: 'Alphabet Learning',
    subtitle: 'Phonics A–Z & tracing',
    emoji: '🔤',
    colorClass: 'from-violet-500 to-purple-600',
    badge: 'Live',
    icon: <BookOpen className="w-6 h-6 text-white" />,
  },
  {
    id: 'numbers',
    title: 'Number Learning',
    subtitle: 'Count & tap with fun objects',
    emoji: '🔢',
    colorClass: 'from-teal-400 to-emerald-500',
    badge: 'Live',
    icon: <Hash className="w-6 h-6 text-white" />,
  },
  {
    id: 'stories',
    title: 'Bedtime Stories',
    subtitle: 'Personalized audio stories',
    emoji: '🌙',
    colorClass: 'from-indigo-500 to-blue-700',
    badge: 'Live',
    icon: <Moon className="w-6 h-6 text-white" />,
  },
  {
    id: 'drawing',
    title: 'Drawing & Tracing',
    subtitle: 'Freehand crayon canvas',
    emoji: '🖍️',
    colorClass: 'from-pink-500 to-rose-500',
    badge: 'Live',
    icon: <Pencil className="w-6 h-6 text-white" />,
  },
  {
    id: 'puzzle',
    title: 'Puzzles',
    subtitle: 'Shadow & shape matching',
    emoji: '🧩',
    colorClass: 'from-sky-400 to-cyan-500',
    badge: 'Next',
    icon: <Puzzle className="w-6 h-6 text-white" />,
  },
  {
    id: 'activities',
    title: 'Education Activities',
    subtitle: 'Colors, shapes & good habits',
    emoji: '🎓',
    colorClass: 'from-lime-500 to-green-600',
    badge: 'Next',
    icon: <GraduationCap className="w-6 h-6 text-white" />,
  },
];

export function App() {
  const [profile, setProfile] = useState<ChildProfile | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as ChildProfile) : null;
    } catch {
      return null;
    }
  });
  const [editingProfile, setEditingProfile] = useState(false);
  const [activeActivity, setActiveActivity] = useState<ActivityId>('home');

  useEffect(() => {
    if (profile) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
      } catch {
        // Ignore storage errors
      }
    }
  }, [profile]);

  const handleEarnStar = () => {
    setProfile((prev) => (prev ? { ...prev, stars: prev.stars + 1 } : prev));
  };

  const goHome = () => {
    stopSpeaking();
    playPop(440);
    setActiveActivity('home');
  };

  if (!profile || editingProfile) {
    return (
      <ProfileSetup
        initialProfile={profile}
        onComplete={(newProfile) => {
          setProfile(newProfile);
          setEditingProfile(false);
        }}
      />
    );
  }

  const activeModuleMeta = MODULES.find((m) => m.id === activeActivity);

  return (
    <div className="min-h-screen bg-[#FFFDF7] flex flex-col">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur border-b-2 border-amber-100">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
          {activeActivity === 'home' ? (
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-400 to-amber-500 flex items-center justify-center shadow">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="font-display text-xl font-bold text-slate-800 leading-none">
                  Crayon <span className="text-orange-500">Spark</span>
                </h1>
                <span className="text-[11px] font-bold text-slate-400">crayonspark.in</span>
              </div>
            </div>
          ) : (
            <button
              onClick={goHome}
              className="px-3.5 py-2 rounded-2xl bg-amber-100 hover:bg-amber-200 text-amber-900 font-bold text-sm flex items-center gap-1.5 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Home
            </button>
          )}

          {activeModuleMeta && (
            <h2 className="hidden sm:block font-display text-xl font-bold text-slate-800">
              {activeModuleMeta.emoji} {activeModuleMeta.title}
            </h2>
          )}

          <div className="flex items-center gap-2">
            <div className="px-3 py-1.5 rounded-full bg-amber-100 text-amber-800 font-bold text-sm flex items-center gap-1">
              <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
              {profile.stars}
            </div>
            <button
              onClick={() => {
                stopSpeaking();
                setEditingProfile(true);
              }}
              className="px-3 py-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm flex items-center gap-1.5 cursor-pointer"
              title="Switch or edit profile"
            >
              <span>{profile.avatar}</span>
              <span className="hidden xs:inline">{profile.name}</span>
              <UserCheck className="w-3.5 h-3.5 text-slate-400" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main
        className={
          activeActivity === 'drawing'
            ? 'flex-1 w-full mx-auto px-2 py-2 sm:px-4 sm:py-3'
            : 'flex-1 max-w-5xl w-full mx-auto px-4 py-5 sm:py-7'
        }
      >
        {activeActivity === 'home' && (
          <div className="space-y-6 animate-pop-in">
            {/* Personalized AI Spark Pick Banner */}
            <div className="rounded-3xl bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-400 p-5 sm:p-6 text-white shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-xs font-bold mb-2">
                  <Sparkles className="w-3.5 h-3.5" />
                  Spark Pick for {profile.name} (Age {profile.ageGroup})
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold">
                  {profile.ageGroup === '3-4'
                    ? 'Ready to color Hathi the Elephant? 🐘'
                    : 'Trace letters or hear a bedtime story! ✨'}
                </h2>
                <p className="text-white/90 text-sm mt-1">
                  Zero ads, zero mindless scrolling—just joyful learning.
                </p>
              </div>
              <button
                onClick={() => {
                  playPop(580);
                  setActiveActivity(profile.ageGroup === '3-4' ? 'coloring' : 'alphabet');
                }}
                className="px-6 py-3 rounded-2xl bg-white text-orange-600 font-display font-bold text-lg shadow hover:bg-amber-50 active:scale-95 transition-transform cursor-pointer shrink-0"
              >
                Play Now
              </button>
            </div>

            {/* 7 Activity Modules Grid */}
            <div>
              <h3 className="font-display text-xl font-bold text-slate-800 mb-3">
                Choose an Activity
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {MODULES.map((mod) => (
                  <button
                    key={mod.id}
                    onClick={() => {
                      playPop(560);
                      setActiveActivity(mod.id);
                    }}
                    className="group relative bg-white rounded-3xl border-2 border-slate-200 hover:border-orange-300 p-5 text-left shadow-sm hover:shadow-md transition-all active:scale-98 cursor-pointer flex items-center gap-4"
                  >
                    <div
                      className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${mod.colorClass} flex items-center justify-center shadow-md shrink-0 group-hover:scale-110 group-hover:-rotate-3 transition-transform`}
                    >
                      <span className="text-3xl group-hover:animate-bounce">{mod.emoji}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h4 className="font-display text-lg font-bold text-slate-800 truncate">
                          {mod.title}
                        </h4>
                        <span
                          className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full ${
                            mod.badge === 'Live'
                              ? 'bg-emerald-100 text-emerald-700'
                              : 'bg-sky-100 text-sky-700'
                          }`}
                        >
                          {mod.badge}
                        </span>
                      </div>
                      <p className="text-sm text-slate-500 mt-0.5">{mod.subtitle}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeActivity === 'coloring' && <AnimalColoring onEarnStar={handleEarnStar} />}
        {activeActivity === 'alphabet' && (
          <AlphabetLearning ageGroup={profile.ageGroup} onEarnStar={handleEarnStar} />
        )}
        {activeActivity === 'numbers' && (
          <NumberLearning ageGroup={profile.ageGroup} onEarnStar={handleEarnStar} />
        )}
        {activeActivity === 'stories' && (
          <BedtimeStories childName={profile.name} ageGroup={profile.ageGroup} />
        )}
        {activeActivity === 'drawing' && <FreeDrawing />}
        {activeActivity === 'puzzle' && (
          <ComingSoonModule
            title="Puzzles"
            emoji="🧩"
            description="Drag-and-drop animal shadow matching, 4-piece & 9-piece jigsaw puzzles tailored by age."
            ideas={[
              'Match the animal to its shadow (Age 3–4)',
              'Complete the 4-piece or 9-piece animal jigsaw (Age 5–7)',
              'Spot the odd one out',
            ]}
            onBack={goHome}
          />
        )}
        {activeActivity === 'activities' && (
          <ComingSoonModule
            title="Education Activities"
            emoji="🎓"
            description="Fun mini-games for Indian kids covering colors, shapes, fruits, festivals, and good habits."
            ideas={[
              'Color & Shape Sorting Basket',
              'Good Habits Quiz (Brushing, Sharing, Saying Thank You)',
              'Indian Fruits, Animals & Festivals Explorer',
            ]}
            onBack={goHome}
          />
        )}
      </main>
    </div>
  );
}

export default App;
