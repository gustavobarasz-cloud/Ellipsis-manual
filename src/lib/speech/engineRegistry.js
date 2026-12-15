import { webSpeechEngine } from "./webSpeechEngine.js";

/**
 * Pluggable SpeechEngine registry.
 *
 * Today only `web-speech` is registered. To add AI neural voices later
 * (e.g. an `AiAudioEngine` backed by `/api/tts` + Vercel Blob `<audio>`
 * with `supportsBackgroundAudio: true`), implement the `SpeechEngine`
 * contract from `./types.js` and call `registerSpeechEngine(aiAudioEngine)`.
 */

const engines = new Map([[webSpeechEngine.id, webSpeechEngine]]);

/**
 * @param {string} [id="web-speech"]
 * @returns {import("./types").SpeechEngine}
 */
export function getSpeechEngine(id = "web-speech") {
  return engines.get(id) || webSpeechEngine;
}

/**
 * @param {import("./types").SpeechEngine} engine
 */
export function registerSpeechEngine(engine) {
  if (!engine || !engine.id) return;
  engines.set(engine.id, engine);
}

/**
 * @returns {import("./types").SpeechEngine[]}
 */
export function listSpeechEngines() {
  return Array.from(engines.values());
}
