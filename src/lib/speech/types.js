/**
 * Shared SpeechEngine contract and Read-Aloud defaults.
 *
 * Designed so the browser's native Web Speech API (`web-speech`) can be
 * swapped or supplemented later with an AI neural audio engine (e.g. OpenAI,
 * Gemini TTS, or ElevenLabs cached in Vercel Blob) without changing UI or
 * curriculum integrations.
 */

export const SPEED_PRESETS = [0.75, 0.9, 1, 1.15, 1.25, 1.5, 1.75, 2];

export const PREFS_STORAGE_KEY = "bi_read_aloud_prefs_v1";

export const DEFAULT_PREFS = {
  rate: 1,
  voiceId: null,
  autoScroll: true,
};

/**
 * @typedef {Object} SpeechBlock
 * @property {number} index - Zero-based index inside the active reading root
 * @property {"heading" | "paragraph"} kind
 * @property {string} text - Sanitized plain text for speech synthesis
 * @property {HTMLElement} el - DOM element highlighted and scrolled during playback
 * @property {number} sectionIndex - Index of the enclosing heading block, or -1 if none
 * @property {string} sectionTitle - Heading text of the enclosing section
 */

/**
 * @typedef {Object} SpeechVoice
 * @property {string} id
 * @property {string} name
 * @property {string} lang
 * @property {boolean} recommended
 * @property {"Recommended" | "English" | "Spanish" | "Other"} group
 * @property {boolean} [localService]
 */

/**
 * @typedef {Object} SpeechOptions
 * @property {number} [rate]
 * @property {string | null} [voiceId]
 */

/**
 * @typedef {Object} SpeechCallbacks
 * @property {() => void} [onStart]
 * @property {() => void} [onEnd]
 * @property {(message: string) => void} [onError]
 */

/**
 * @typedef {Object} SpeechEngine
 * @property {string} id
 * @property {string} label
 * @property {boolean} supportsBackgroundAudio
 * @property {() => boolean} isSupported
 * @property {() => SpeechVoice[]} getVoices
 * @property {(cb: (voices: SpeechVoice[]) => void) => () => void} onVoicesChanged
 * @property {(text: string, options?: SpeechOptions, callbacks?: SpeechCallbacks) => void} speak
 * @property {() => void} pause
 * @property {(overrideOptions?: SpeechOptions) => boolean} resume
 * @property {(overrideOptions?: SpeechOptions) => void} [restartCurrentChunk]
 * @property {() => void} stop
 */
