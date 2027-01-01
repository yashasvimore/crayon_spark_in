import React, { useEffect, useState } from 'react';
import { Volume2, Square, Sparkles, Moon } from 'lucide-react';
import { AgeGroup } from '../../types';
import { playAudioClip, playPop, stopSpeaking } from '../../utils/sound';

interface BedtimeStoriesProps {
  childName: string;
  ageGroup: AgeGroup;
}

interface StoryTemplate {
  id: string;
  title: string;
  emoji: string;
  moral: string;
  buildText: (name: string, ageGroup: AgeGroup) => string;
}

const STORIES: StoryTemplate[] = [
  {
    id: 'firefly',
    title: 'The Little Firefly Who Shared His Light',
    emoji: '✨',
    moral: 'Kindness makes the night bright.',
    buildText: (name, ageGroup) =>
      ageGroup === '3-4'
        ? `Once upon a time, ${name} saw a tiny firefly in the garden. The firefly's name was Jugnu. Jugnu saw a little baby frog who was scared of the dark. So Jugnu glowed brightly—blink, blink, blink! ${name} smiled as the baby frog hopped happily home to sleep. Goodnight, ${name}.`
        : `One warm evening in the mango garden, ${name} met a tiny firefly named Jugnu. All the other bugs were ready for bed, but a baby squirrel had lost his way home in the dark. ${name} and Jugnu flew gently along the garden path, lighting up every leaf and pebble. Soon, the baby squirrel found his cozy nest, thanked ${name}, and drifted off to sleep under the twinkling stars.`,
  },
  {
    id: 'cloud',
    title: 'The Sleepy Little Cloud',
    emoji: '☁️',
    moral: 'Rest helps us shine tomorrow.',
    buildText: (name, ageGroup) =>
      ageGroup === '3-4'
        ? `High in the sky, a fluffy white cloud watched ${name} getting ready for bed. The cloud yawned a big, soft yawn. First the moon waved hello, then the stars sang a quiet lullaby. The sleepy cloud curled up on a soft blue pillow and closed its eyes, just like ${name}.`
        : `High above the rooftops, a playful little cloud named Badal loved floating around all day. When evening came, the golden sun tucked itself behind the hills. Badal looked down and saw ${name} yawning softly. "Time to rest," whispered the cool night breeze. So Badal turned into a cozy blanket of silver moonlight, promising ${name} a bright, joyful morning ahead.`,
  },
  {
    id: 'peacock',
    title: 'Morni the Gentle Peacock',
    emoji: '🦚',
    moral: 'Calm hearts sleep peacefully.',
    buildText: (name, ageGroup) =>
      ageGroup === '3-4'
        ? `In a quiet forest lived Morni the peacock. ${name} heard Morni's soft feathers rustle—shhh, shhh, shhh. Morni folded her pretty blue and green feathers, tucked her head, and went fast asleep. Goodnight Morni, goodnight ${name}.`
        : `At the edge of a quiet village, Morni the peacock loved dancing in the afternoon rain. As night fell, ${name} watched Morni fold her shimmering blue and emerald feathers one by one. Listening to the gentle crickets, Morni took three slow, deep breaths—in and out—and drifted into peaceful dreams. Sweet dreams, ${name}.`,
  },
];

export const BedtimeStories: React.FC<BedtimeStoriesProps> = ({ childName, ageGroup }) => {
  const [activeId, setActiveId] = useState(STORIES[0].id);
  const [isReading, setIsReading] = useState(false);

  const story = STORIES.find((s) => s.id === activeId) ?? STORIES[0];
  const content = story.buildText(childName, ageGroup);

  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, []);

  const handleRead = () => {
    playPop(500);
    setIsReading(true);
    playAudioClip(`story-${story.id}`, `${story.title}. ${content}`, 0.85, () => {
      setIsReading(false);
    });
  };

  const handleStop = () => {
    stopSpeaking();
    setIsReading(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {STORIES.map((s) => (
          <button
            key={s.id}
            onClick={() => {
              handleStop();
              playPop(480);
              setActiveId(s.id);
            }}
            className={`px-4 py-2 rounded-2xl font-bold text-sm flex items-center gap-2 transition-all cursor-pointer ${
              activeId === s.id
                ? 'bg-indigo-600 text-white shadow-md'
                : 'bg-white border-2 border-slate-200 text-slate-700 hover:bg-indigo-50'
            }`}
          >
            <span>{s.emoji}</span>
            {s.title}
          </button>
        ))}
      </div>

      <div className="bg-gradient-to-br from-indigo-950 via-slate-900 to-indigo-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl border-4 border-indigo-400/30">
        <div className="flex items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/30 text-indigo-200 text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            Personalized for {childName}
          </span>
          <Moon className="w-6 h-6 text-amber-300" />
        </div>

        <h3 className="font-display text-2xl sm:text-3xl font-bold text-amber-200 mb-4">
          {story.emoji} {story.title}
        </h3>

        <p className="text-indigo-100 text-lg leading-relaxed mb-6">{content}</p>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-indigo-700/60">
          <span className="text-xs font-semibold text-indigo-300">
            Moral: {story.moral}
          </span>

          {!isReading ? (
            <button
              onClick={handleRead}
              className="px-5 py-2.5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-900 font-bold flex items-center gap-2 cursor-pointer shadow-md"
            >
              <Volume2 className="w-5 h-5" />
              Read Aloud
            </button>
          ) : (
            <button
              onClick={handleStop}
              className="px-5 py-2.5 rounded-2xl bg-rose-500 hover:bg-rose-400 text-white font-bold flex items-center gap-2 cursor-pointer shadow-md"
            >
              <Square className="w-4 h-4 fill-white" />
              Stop Reading
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
