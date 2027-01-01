let audioCtx: AudioContext | null = null;
let cachedBestVoice: SpeechSynthesisVoice | null = null;
let currentAudio: HTMLAudioElement | null = null;

function scoreVoice(voice: SpeechSynthesisVoice): number {
  const name = voice.name.toLowerCase();
  const lang = voice.lang.toLowerCase();
  if (!lang.startsWith('en')) return -100;

  let score = 0;
  if (name.includes('natural')) score += 60;
  if (name.includes('online')) score += 45;
  if (name.includes('neural')) score += 45;
  if (name.includes('google')) score += 40;
  if (name.includes('neerja')) score += 35;
  if (name.includes('samantha') || name.includes('karen') || name.includes('aria') || name.includes('jenny')) {
    score += 30;
  }
  if (name.includes('female') || name.includes('uk english female')) score += 15;
  if (lang === 'en-in') score += 20;
  else if (lang === 'en-gb' || lang === 'en-us') score += 10;
  if (name.includes('espeak') || name.includes('david') || name.includes('mark') || name.includes('zira')) {
    score -= 25;
  }
  return score;
}

function pickBestVoice(): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;

  let best: SpeechSynthesisVoice | null = null;
  let bestScore = -Infinity;
  for (const voice of voices) {
    const s = scoreVoice(voice);
    if (s > bestScore) {
      bestScore = s;
      best = voice;
    }
  }
  cachedBestVoice = best;
  return best;
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  pickBestVoice();
  window.speechSynthesis.onvoiceschanged = () => {
    pickBestVoice();
  };
}

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function playPop(freq = 520): void {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.35, ctx.currentTime + 0.08);
    gain.gain.setValueAtTime(0.12, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.11);
  } catch {
    // Ignore audio errors on restricted devices
  }
}

export function playSuccess(): void {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const start = ctx.currentTime + idx * 0.08;
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.12, start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.22);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.24);
    });
  } catch {
    // Ignore audio errors
  }
}

export function playAnimalSound(animal: 'elephant' | 'owl' | 'fish' | 'lion' | 'frog'): void {
  try {
    const ctx = getAudioContext();
    if (ctx) {
      const now = ctx.currentTime;
      if (animal === 'elephant') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.exponentialRampToValueAtTime(520, now + 0.25);
        osc.frequency.exponentialRampToValueAtTime(340, now + 0.65);
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.7);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.72);
      } else if (animal === 'owl') {
        [0, 0.32].forEach((offset, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(idx === 0 ? 440 : 392, now + offset);
          osc.frequency.exponentialRampToValueAtTime(340, now + offset + 0.22);
          gain.gain.setValueAtTime(0.16, now + offset);
          gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.25);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + offset);
          osc.stop(now + offset + 0.26);
        });
      } else if (animal === 'fish') {
        [0, 0.14, 0.28].forEach((offset, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          const base = 360 + i * 90;
          osc.frequency.setValueAtTime(base, now + offset);
          osc.frequency.exponentialRampToValueAtTime(base * 1.9, now + offset + 0.1);
          gain.gain.setValueAtTime(0.14, now + offset);
          gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.12);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + offset);
          osc.stop(now + offset + 0.13);
        });
      } else if (animal === 'lion') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(160, now);
        osc.frequency.linearRampToValueAtTime(110, now + 0.55);
        gain.gain.setValueAtTime(0.14, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.6);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.62);
      } else if (animal === 'frog') {
        [0, 0.22].forEach((offset) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(240, now + offset);
          osc.frequency.exponentialRampToValueAtTime(620, now + offset + 0.12);
          gain.gain.setValueAtTime(0.15, now + offset);
          gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.15);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + offset);
          osc.stop(now + offset + 0.16);
        });
      }
    }

    const phraseMap: Record<typeof animal, string> = {
      elephant: 'Pawoo! The elephant trumpets!',
      owl: 'Hoot hoot! Says the owl!',
      fish: 'Bloop bloop! Splash!',
      lion: 'Roar! Says the lion!',
      frog: 'Ribbit ribbit! Hop hop!',
    };
    setTimeout(() => speak(phraseMap[animal], 0.95), 450);
  } catch {
    // Ignore audio errors
  }
}

export function stopSpeaking(): void {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
    currentAudio = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore
    }
  }
}

export function speak(text: string, rate = 0.92): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    stopSpeaking();
    const utterance = new SpeechSynthesisUtterance(text);
    const voice = cachedBestVoice ?? pickBestVoice();
    if (voice) {
      utterance.voice = voice;
      utterance.lang = voice.lang;
    } else {
      utterance.lang = 'en-IN';
    }
    utterance.rate = rate;
    utterance.pitch = 1.02;
    window.speechSynthesis.speak(utterance);
  } catch {
    // Ignore speech synthesis errors
  }
}

export function playAudioClip(clipId: string, fallbackText?: string, rate = 0.9, onEnded?: () => void): void {
  if (typeof window === 'undefined') return;
  stopSpeaking();

  const audio = new Audio(`/audio/${clipId}.mp3`);
  currentAudio = audio;

  audio.onended = () => {
    if (currentAudio === audio) {
      currentAudio = null;
    }
    onEnded?.();
  };

  audio.onerror = () => {
    if (currentAudio === audio) {
      currentAudio = null;
    }
    if (fallbackText) {
      speak(fallbackText, rate);
    }
    onEnded?.();
  };

  audio.play().catch(() => {
    if (currentAudio === audio) {
      currentAudio = null;
    }
    if (fallbackText) {
      speak(fallbackText, rate);
    }
  });
}
