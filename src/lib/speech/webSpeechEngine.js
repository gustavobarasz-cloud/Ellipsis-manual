import { splitIntoChunks } from "./textSanitizer.js";

const NOVELTY_VOICE_RE =
  /^(Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Good News|Jester|Organ|Superstar|Trinoids|Whisper|Wobble|Zarvox|Fred|Junior|Kathy|Princess|Ralph)$/i;

const RECOMMENDED_VOICE_RE =
  /Natural|Online|Enhanced|Premium|Neural|Google US English|Google UK English|Samantha|Ava|Allison|Daniel|Serena|Moira|Karen|Siri/i;

function isNoveltyVoice(voice) {
  const baseName = String(voice?.name || "")
    .replace(/\s*\([^)]*\)\s*$/, "")
    .trim();
  return NOVELTY_VOICE_RE.test(baseName);
}

/**
 * Ranks and groups native browser voices so natural/enhanced English voices
 * surface first, followed by other English, Spanish (useful for Brown Belt),
 * and remaining non-novelty voices.
 * @param {SpeechSynthesisVoice[]} rawVoices
 * @returns {Array<import("./types").SpeechVoice & { _raw: SpeechSynthesisVoice }>}
 */
export function rankVoices(rawVoices = []) {
  if (!Array.isArray(rawVoices) || rawVoices.length === 0) return [];

  const nonNovelty = rawVoices.filter((v) => !isNoveltyVoice(v));
  const pool = nonNovelty.length > 0 ? nonNovelty : rawVoices;

  const groupOrder = {
    Recommended: 0,
    English: 1,
    Spanish: 2,
    Other: 3,
  };

  const mapped = pool.map((v) => {
    const lang = String(v.lang || "");
    const name = String(v.name || "Voice");
    const isEn = /^en\b/i.test(lang);
    const isEs = /^es\b/i.test(lang);
    const recommended = isEn && RECOMMENDED_VOICE_RE.test(name);

    let group = "Other";
    if (recommended) group = "Recommended";
    else if (isEn) group = "English";
    else if (isEs) group = "Spanish";

    return {
      id: v.voiceURI || name,
      name,
      lang,
      recommended,
      group,
      localService: Boolean(v.localService),
      _raw: v,
    };
  });

  mapped.sort((a, b) => {
    const ga = groupOrder[a.group] ?? 9;
    const gb = groupOrder[b.group] ?? 9;
    if (ga !== gb) return ga - gb;

    // Prefer en-US within Recommended / English
    const aUs = /^en[-_]US$/i.test(a.lang) ? 0 : 1;
    const bUs = /^en[-_]US$/i.test(b.lang) ? 0 : 1;
    if (aUs !== bUs) return aUs - bUs;

    return a.name.localeCompare(b.name);
  });

  return mapped;
}

export function pickDefaultVoice(voices = []) {
  if (!Array.isArray(voices) || voices.length === 0) return null;
  const recUs = voices.find((v) => v.recommended && /^en[-_]US$/i.test(v.lang));
  if (recUs) return recUs;
  const rec = voices.find((v) => v.recommended);
  if (rec) return rec;
  const enUs = voices.find((v) => /^en[-_]US$/i.test(v.lang));
  if (enUs) return enUs;
  const en = voices.find((v) => /^en\b/i.test(v.lang));
  if (en) return en;
  return voices[0];
}

class WebSpeechEngine {
  constructor() {
    this.id = "web-speech";
    this.label = "Browser Voice";
    this.supportsBackgroundAudio = false;

    this._runId = 0;
    this._pendingTimer = null;
    this._activeUtterance = null;
    this._state = null; // { chunks, chunkIndex, options, callbacks }
    this._paused = false;
  }

  _getSynth() {
    if (typeof window === "undefined") return null;
    return window.speechSynthesis || null;
  }

  isSupported() {
    return Boolean(
      typeof window !== "undefined" &&
        window.speechSynthesis &&
        typeof window.SpeechSynthesisUtterance === "function"
    );
  }

  getVoices() {
    const synth = this._getSynth();
    if (!synth || typeof synth.getVoices !== "function") return [];
    return rankVoices(synth.getVoices());
  }

  onVoicesChanged(cb) {
    const synth = this._getSynth();
    if (!synth || typeof cb !== "function") return () => {};

    const notify = () => {
      cb(this.getVoices());
    };

    if (typeof synth.addEventListener === "function") {
      synth.addEventListener("voiceschanged", notify);
      return () => {
        synth.removeEventListener("voiceschanged", notify);
      };
    }

    const prev = synth.onvoiceschanged;
    synth.onvoiceschanged = () => {
      if (typeof prev === "function") prev();
      notify();
    };
    return () => {
      if (synth.onvoiceschanged) synth.onvoiceschanged = prev || null;
    };
  }

  _clearPendingTimer() {
    if (this._pendingTimer !== null) {
      clearTimeout(this._pendingTimer);
      this._pendingTimer = null;
    }
  }

  _resolveVoice(voiceId) {
    const voices = this.getVoices();
    if (voiceId) {
      const match = voices.find((v) => v.id === voiceId || v.name === voiceId);
      if (match) return match;
    }
    return pickDefaultVoice(voices);
  }

  _speakCurrentChunk(myRunId) {
    if (myRunId !== this._runId) return;
    const synth = this._getSynth();
    if (!synth || !this._state) return;

    const { chunks, chunkIndex, options, callbacks } = this._state;
    if (chunkIndex >= chunks.length) {
      this._state = null;
      this._activeUtterance = null;
      callbacks?.onEnd?.();
      return;
    }

    const text = chunks[chunkIndex];
    const Utterance = window.SpeechSynthesisUtterance;
    const utterance = new Utterance(text);
    this._activeUtterance = utterance;

    const rate = Math.min(2.5, Math.max(0.5, Number(options?.rate) || 1));
    utterance.rate = rate;

    const selectedVoice = this._resolveVoice(options?.voiceId);
    if (selectedVoice?._raw) {
      utterance.voice = selectedVoice._raw;
      if (selectedVoice.lang) utterance.lang = selectedVoice.lang;
    } else {
      utterance.lang = "en-US";
    }

    utterance.onstart = () => {
      if (myRunId !== this._runId) return;
      if (chunkIndex === 0) {
        callbacks?.onStart?.();
      }
    };

    utterance.onend = () => {
      if (myRunId !== this._runId) return;
      this._activeUtterance = null;
      if (!this._state) return;

      const nextChunkIndex = chunkIndex + 1;
      if (nextChunkIndex < this._state.chunks.length) {
        this._state.chunkIndex = nextChunkIndex;
        this._speakCurrentChunk(myRunId);
      } else {
        const doneCb = this._state.callbacks?.onEnd;
        this._state = null;
        doneCb?.();
      }
    };

    utterance.onerror = (ev) => {
      if (myRunId !== this._runId) return;
      this._activeUtterance = null;
      const errCode = ev?.error || "";
      if (errCode === "canceled" || errCode === "interrupted") return;
      const errCb = this._state?.callbacks?.onError;
      this._state = null;
      errCb?.(errCode ? `Speech error: ${errCode}` : "Speech playback failed");
    };

    try {
      synth.speak(utterance);
    } catch (err) {
      this._activeUtterance = null;
      this._state = null;
      callbacks?.onError?.(err?.message || "Could not start browser speech");
    }
  }

  /**
   * Speaks a block of text in sentence-aligned chunks.
   * Calls `synth.speak` synchronously when idle so iOS Safari's user-gesture
   * requirement is satisfied, and delays 60ms after `cancel()` when already
   * speaking to avoid Chromium's synchronous cancel+speak drop bug.
   */
  speak(text, options = {}, callbacks = {}) {
    const synth = this._getSynth();
    if (!synth || !this.isSupported()) {
      callbacks?.onError?.("Browser speech synthesis is not supported here.");
      return;
    }

    const chunks = splitIntoChunks(text, 220);
    if (chunks.length === 0) {
      callbacks?.onEnd?.();
      return;
    }

    this._clearPendingTimer();
    this._runId += 1;
    const myRunId = this._runId;
    this._paused = false;
    this._state = {
      chunks,
      chunkIndex: 0,
      options: { ...options },
      callbacks,
    };

    const needsCancel = Boolean(synth.speaking || synth.pending);
    if (needsCancel) {
      synth.cancel();
      this._pendingTimer = setTimeout(() => {
        this._pendingTimer = null;
        if (myRunId === this._runId) {
          this._speakCurrentChunk(myRunId);
        }
      }, 60);
    } else {
      this._speakCurrentChunk(myRunId);
    }
  }

  /**
   * Cancels active utterance while preserving chunk position for reliable
   * cross-browser/iOS resume (native `synth.pause()` hangs on mobile Safari).
   */
  pause() {
    const synth = this._getSynth();
    this._clearPendingTimer();
    this._runId += 1;
    this._activeUtterance = null;
    if (this._state) {
      this._paused = true;
    }
    if (synth) {
      synth.cancel();
    }
  }

  /**
   * Resumes from the remembered sentence chunk with optionally updated settings.
   */
  resume(overrideOptions = null) {
    const synth = this._getSynth();
    if (!synth || !this._state) return false;

    if (overrideOptions) {
      this._state.options = { ...this._state.options, ...overrideOptions };
    }
    this._paused = false;
    this._clearPendingTimer();
    this._runId += 1;
    const myRunId = this._runId;

    const needsCancel = Boolean(synth.speaking || synth.pending);
    if (needsCancel) {
      synth.cancel();
      this._pendingTimer = setTimeout(() => {
        this._pendingTimer = null;
        if (myRunId === this._runId) {
          this._speakCurrentChunk(myRunId);
        }
      }, 60);
    } else {
      this._speakCurrentChunk(myRunId);
    }
    return true;
  }

  /**
   * Restarts from the current chunk so mid-playback speed or voice changes
   * take effect immediately without losing paragraph progress.
   */
  restartCurrentChunk(overrideOptions = null) {
    if (!this._state) return;
    if (overrideOptions) {
      this._state.options = { ...this._state.options, ...overrideOptions };
    }
    if (this._paused) return;

    const synth = this._getSynth();
    if (!synth) return;

    this._clearPendingTimer();
    this._runId += 1;
    const myRunId = this._runId;

    if (synth.speaking || synth.pending) {
      synth.cancel();
      this._pendingTimer = setTimeout(() => {
        this._pendingTimer = null;
        if (myRunId === this._runId) {
          this._speakCurrentChunk(myRunId);
        }
      }, 60);
    } else {
      this._speakCurrentChunk(myRunId);
    }
  }

  stop() {
    const synth = this._getSynth();
    this._clearPendingTimer();
    this._runId += 1;
    this._state = null;
    this._paused = false;
    this._activeUtterance = null;
    if (synth) {
      synth.cancel();
    }
  }
}

export const webSpeechEngine = new WebSpeechEngine();
