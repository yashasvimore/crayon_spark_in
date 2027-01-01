import { ElevenLabsClient } from '@elevenlabs/elevenlabs-js';
import { createWriteStream, existsSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';

const VOICE_ID = 'EXAVITQu4vr4xnSDxMaL'; // Sarah (warm, soft pre-made voice)
const OUT_DIR = join(process.cwd(), 'public', 'audio');

const LETTERS = [
  ['A', 'Apple'],
  ['B', 'Ball'],
  ['C', 'Cat'],
  ['D', 'Dog'],
  ['E', 'Elephant'],
  ['F', 'Fish'],
  ['G', 'Grapes'],
  ['H', 'House'],
  ['I', 'Ice Cream'],
  ['J', 'Jug'],
  ['K', 'Kite'],
  ['L', 'Lion'],
  ['M', 'Mango'],
  ['N', 'Nest'],
  ['O', 'Orange'],
  ['P', 'Peacock'],
  ['Q', 'Queen'],
  ['R', 'Rabbit'],
  ['S', 'Sun'],
  ['T', 'Tiger'],
  ['U', 'Umbrella'],
  ['V', 'Van'],
  ['W', 'Watch'],
  ['X', 'Xylophone'],
  ['Y', 'Yak'],
  ['Z', 'Zebra'],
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

function numberToWords(n) {
  if (n === 100) return 'One Hundred';
  if (n < 20) return ONES[n];
  const t = Math.floor(n / 10);
  const o = n % 10;
  return o === 0 ? TENS[t] : `${TENS[t]} ${ONES[o]}`;
}

const ANIMAL_FACTS = [
  ['elephant', 'Elephants love splashing water with their long trunks!'],
  ['owl', 'Owls can turn their heads almost all the way around!'],
  ['fish', 'Fish breathe underwater using their gills!'],
  ['lion', 'A lion roar can be heard from 8 kilometers away!'],
  ['frog', 'Frogs drink water through their skin, not their mouths!'],
];

const STORIES = [
  [
    'firefly',
    'The Little Firefly Who Shared His Light. One warm evening in the mango garden, a tiny firefly named Jugnu met a baby squirrel who had lost his way home in the dark. Jugnu glowed brightly along the garden path, lighting up every leaf and pebble. Soon, the baby squirrel found his cozy nest and drifted off to sleep under the twinkling stars. Goodnight!',
  ],
  [
    'cloud',
    'The Sleepy Little Cloud. High above the rooftops, a playful little cloud named Badal loved floating around all day. When evening came, the golden sun tucked itself behind the hills. The moon waved hello, and the stars sang a quiet lullaby. Badal curled up on a soft blue pillow and closed his eyes for sweet dreams.',
  ],
  [
    'peacock',
    'Morni the Gentle Peacock. At the edge of a quiet village, Morni the peacock loved dancing in the afternoon rain. As night fell, Morni folded her shimmering blue and emerald feathers one by one. Listening to the gentle crickets, Morni took three slow, deep breaths, and drifted into peaceful sleep.',
  ],
];

const clips = [];

// 1. Alphabet A-Z
for (const [letter, word] of LETTERS) {
  const spelled = word
    .toUpperCase()
    .replace(/[^A-Z]/g, '')
    .split('')
    .join(', ');
  clips.push({
    id: `alpha-${letter}`,
    text: `${letter} for ${word}. ${spelled}, ${word}!`,
    modelId: 'eleven_v4',
  });
}

// 2. Animal Facts
for (const [id, fact] of ANIMAL_FACTS) {
  clips.push({
    id: `animal-${id}`,
    text: fact,
    modelId: 'eleven_v4',
  });
}

// 3. Bedtime Stories
for (const [id, text] of STORIES) {
  clips.push({
    id: `story-${id}`,
    text,
    modelId: 'eleven_v4',
  });
}

// 4. Numbers 1-100 (Flash v2.5 for fast, cost-efficient clear speech)
for (let n = 1; n <= 100; n++) {
  const word = numberToWords(n);
  const text =
    n <= 10
      ? `Number ${n}. ${word.toUpperCase().split('').join(', ')}, ${word}!`
      : `Number ${n}. ${word}!`;
  clips.push({
    id: `num-${n}`,
    text,
    modelId: 'eleven_flash_v2_5',
  });
}

// 5. Multiplication Tables 1-10 (full tables)
for (let t = 1; t <= 10; t++) {
  const lines = Array.from({ length: 10 }, (_, i) => `${t} times ${i + 1} is ${t * (i + 1)}`).join('. ');
  clips.push({
    id: `table-${t}`,
    text: `Table of ${t}. ${lines}.`,
    modelId: 'eleven_flash_v2_5',
  });
}

async function main() {
  const client = new ElevenLabsClient();
  let generated = 0;
  let skipped = 0;

  for (const clip of clips) {
    const outPath = join(OUT_DIR, `${clip.id}.mp3`);
    if (existsSync(outPath)) {
      skipped++;
      continue;
    }
    mkdirSync(dirname(outPath), { recursive: true });

    const audio = await client.textToSpeech.convert(VOICE_ID, {
      text: clip.text,
      modelId: clip.modelId,
      outputFormat: 'mp3_44100_64',
    });

    await pipeline(Readable.fromWeb(audio), createWriteStream(outPath));
    generated++;
    console.log(`[${generated + skipped}/${clips.length}] Generated ${clip.id}.mp3`);
  }

  console.log(`Done! Generated: ${generated}, Skipped existing: ${skipped}`);
}

main().catch((err) => {
  console.error('Audio generation failed:', err?.message || err);
  process.exit(1);
});
