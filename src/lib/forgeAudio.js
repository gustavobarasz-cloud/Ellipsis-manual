// Procedural Web Audio SFX, optional drop-in custom soundscapes, and spoken-math TTS
// for Wing 3 Cognitive Forge. Fully SSR-safe (no window access at import time).

import { pickDefaultVoice, rankVoices } from "./speech/webSpeechEngine.js";

export const AMBIENT_PRESETS = [
  {
    id: "off",
    label: "Silence",
    shortLabel: "Off",
    file: null,
  },
  {
    id: "alpha-pulse",
    label: "Atelier Alpha Focus (10Hz)",
    shortLabel: "Alpha",
    file: "/assets/mentalism/audio/atelier-focus.mp3",
    freqs: [110, 165, 220],
    beatHz: 10,
    gain: 0.045,
  },
  {
    id: "forge-rhythm",
    label: "Forge Minimal Pulse",
    shortLabel: "Pulse",
    file: "/assets/mentalism/audio/forge-pulse.mp3",
    freqs: [98, 146.83, 196],
    beatHz: 4,
    gain: 0.04,
  },
  {
    id: "palace-nocturne",
    label: "Palace Nocturne Drone",
    shortLabel: "Nocturne",
    file: "/assets/mentalism/audio/palace-nocturne.mp3",
    freqs: [130.81, 196, 246.94],
    beatHz: 1.5,
    gain: 0.04,
  },
  {
    id: "boss-tension",
    label: "Boss Gauntlet Tension",
    shortLabel: "Boss",
    file: "/assets/mentalism/audio/boss-gauntlet.mp3",
    freqs: [73.42, 110, 138.59],
    beatHz: 6,
    gain: 0.05,
  },
];

let sharedCtx = null;

function getAudioContext() {
  if (typeof window === "undefined") return null;
  const Ctor = window.AudioContext || window.webkitAudioContext;
  if (!Ctor) return null;
  if (!sharedCtx) {
    sharedCtx = new Ctor();
  }
  if (sharedCtx.state === "suspended") {
    sharedCtx.resume().catch(() => {});
  }
  return sharedCtx;
}

// Pentatonic marimba/chime scaled cleanly with combo streak
export function playHitChime(combo = 1) {
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    const scale = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66];
    const idx = Math.min(scale.length - 1, Math.max(0, (combo || 1) - 1));
    const freq = scale[idx];
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.11, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.28);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.3);
  } catch {}
}

export function playMissThud() {
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(165, now);
    osc.frequency.exponentialRampToValueAtTime(78, now + 0.16);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.12, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.22);
  } catch {}
}

// Crisp wooden Soroban bead tick for Flash Anzan steps
export function playAnzanTick(stepIdx = 0) {
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "square";
    osc.frequency.setValueAtTime(stepIdx % 2 === 0 ? 740 : 880, now);
    osc.frequency.exponentialRampToValueAtTime(320, now + 0.035);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.055, now + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.05);
  } catch {}
}

// Warm major-9th celebration chord swell for cleared gates, ranks & bosses
export function playCelebrationChord() {
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    const notes = [261.63, 329.63, 392.0, 493.88, 587.33];
    const now = ctx.currentTime;
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      const t0 = now + i * 0.055;
      osc.frequency.setValueAtTime(freq, t0);
      gain.gain.setValueAtTime(0.0005, t0);
      gain.gain.exponentialRampToValueAtTime(0.06, t0 + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0005, t0 + 1.05);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + 1.1);
    });
  } catch {}
}

class AmbientAudioController {
  constructor() {
    this._mode = "off";
    this._htmlAudio = null;
    this._synthNodes = [];
    this._masterGain = null;
    this._checkedFiles = new Map();
  }

  stop() {
    if (this._htmlAudio) {
      try {
        this._htmlAudio.pause();
        this._htmlAudio.currentTime = 0;
      } catch {}
      this._htmlAudio = null;
    }
    if (this._synthNodes.length > 0) {
      for (const n of this._synthNodes) {
        try {
          if (typeof n.stop === "function") n.stop();
          if (typeof n.disconnect === "function") n.disconnect();
        } catch {}
      }
      this._synthNodes = [];
    }
    if (this._masterGain) {
      try {
        this._masterGain.disconnect();
      } catch {}
      this._masterGain = null;
    }
    this._mode = "off";
  }

  async _fileExists(url) {
    if (!url || typeof window === "undefined") return false;
    if (this._checkedFiles.has(url)) return this._checkedFiles.get(url);
    try {
      const res = await fetch(url, { method: "HEAD" });
      const ok = res.ok;
      this._checkedFiles.set(url, ok);
      return ok;
    } catch {
      this._checkedFiles.set(url, false);
      return false;
    }
  }

  _startProcedural(preset) {
    const ctx = getAudioContext();
    if (!ctx) return;

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(420, ctx.currentTime);

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0005, ctx.currentTime);
    master.gain.exponentialRampToValueAtTime(preset.gain || 0.04, ctx.currentTime + 0.9);

    filter.connect(master);
    master.connect(ctx.destination);

    const nodes = [filter];
    (preset.freqs || [110, 165]).forEach((f, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx === 0 ? "sine" : "triangle";
      osc.frequency.setValueAtTime(f, ctx.currentTime);
      osc.detune.setValueAtTime(idx === 1 ? 3 : -2, ctx.currentTime);
      osc.connect(filter);
      osc.start();
      nodes.push(osc);
    });

    // Subtle LFO pulsing filter for meditative breathing rhythm
    if (preset.beatHz) {
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.type = "sine";
      lfo.frequency.setValueAtTime(Math.min(0.6, preset.beatHz / 20), ctx.currentTime);
      lfoGain.gain.setValueAtTime(120, ctx.currentTime);
      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);
      lfo.start();
      nodes.push(lfo, lfoGain);
    }

    this._synthNodes = nodes;
    this._masterGain = master;
  }

  async setMode(modeId) {
    this.stop();
    if (!modeId || modeId === "off") return;
    const preset = AMBIENT_PRESETS.find((p) => p.id === modeId);
    if (!preset) return;
    this._mode = modeId;

    // Prefer drop-in custom audio file if present; otherwise synthesize smooth Web Audio pad
    if (preset.file && (await this._fileExists(preset.file))) {
      if (this._mode !== modeId) return;
      try {
        const audio = new Audio(preset.file);
        audio.loop = true;
        audio.volume = 0.35;
        await audio.play();
        this._htmlAudio = audio;
        return;
      } catch {
        // Fall through to procedural pad if blocked or decode fails
      }
    }
    if (this._mode === modeId) {
      this._startProcedural(preset);
    }
  }
}

export const ambientAudio = new AmbientAudioController();

export function speakMathText(rawText, rate = 1.05) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  try {
    const clean = String(rawText || "")
      .replace(/−/g, " minus ")
      .replace(/×/g, " times ")
      .replace(/÷/g, " divided by ")
      .replace(/²/g, " squared ")
      .replace(/∛/g, " cube root of ")
      .replace(/(\d+)%/g, "$1 percent ")
      .replace(/\s+/g, " ")
      .trim();
    if (!clean) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(clean);
    const ranked = rankVoices(window.speechSynthesis.getVoices() || []);
    const picked = pickDefaultVoice(ranked);
    if (picked?._raw) utter.voice = picked._raw;
    utter.rate = Math.max(0.75, Math.min(1.5, rate));
    utter.pitch = 1;
    window.speechSynthesis.speak(utter);
  } catch {}
}

export function stopMathSpeech() {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  try {
    window.speechSynthesis.cancel();
  } catch {}
}
