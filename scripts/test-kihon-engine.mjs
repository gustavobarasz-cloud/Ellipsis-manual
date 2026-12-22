import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";
import {
  advanceKihonStep,
  createKihonSession,
  getCurrentItem,
  submitKihonAnswer,
} from "../src/lib/kihonEngine.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, "..");

const pack = JSON.parse(
  fs.readFileSync(path.join(REPO_ROOT, "src/data/kihon/kihon-white-m1.json"), "utf8")
);
const byPart = Object.fromEntries(pack.parts.map((p) => [p.partId, p]));

describe("Phase 4 Kihon Micro-Drill Engine", () => {
  it("loads all 4 W1 parts without answer-leaking option prefixes", () => {
    assert.equal(pack.moduleTitle, "The Body Under Fire");
    assert.deepEqual(Object.keys(byPart), ["W1-P1", "W1-P2", "W1-P3", "W1-P4"]);
    const raw = JSON.stringify(pack);
    assert.equal(/UNLOCKS AFTER 2s HOLD/i.test(raw), false);
    assert.equal(/"Pad early:/i.test(raw), false);
    assert.equal(/"Strip to Feeling:/i.test(raw), false);
    assert.equal(/"Story Word:/i.test(raw), false);
  });

  it("re-queues missed items until answered cleanly and advances across all 3 waves", () => {
    let sess = createKihonSession(byPart["W1-P1"], {
      shuffleItems: false,
      shuffleOptions: false,
    });
    const first = getCurrentItem(sess);
    assert.equal(sess.waveIndex, 0);
    const startLen = sess.queue.length;

    // Miss item #1 -> queue length stays same (removed front, appended back)
    sess = submitKihonAnswer(sess, { categoryId: "goal_or_prohibition" });
    assert.equal(sess.lastFeedback.correct, false);
    assert.equal(sess.lastFeedback.requeued, true);
    assert.equal(sess.queue.length, startLen);
    assert.equal(sess.queue[sess.queue.length - 1].id, first.id);

    sess = advanceKihonStep(sess);
    assert.equal(sess.lastFeedback, null);

    // Clear remaining items cleanly
    let sawWaveEndWithAnsweredItem = false;
    let guard = 0;
    while (!sess.finished && guard < 40) {
      guard += 1;
      const wave = sess.waves[sess.waveIndex];
      const item = getCurrentItem(sess);
      const wasLastInWave = sess.queue.length === 1;
      if (wave.template === "RapidClassifier") {
        sess = submitKihonAnswer(sess, { categoryId: item.correctCategory });
      } else {
        const right = item.options.find((o) => o.isCorrect);
        sess = submitKihonAnswer(sess, { optionId: right.id, elapsedMs: 2500 });
      }
      if (wasLastInWave && sess.queue.length === 0) {
        assert.equal(sess.lastFeedback.answeredItem?.id, item.id);
        sawWaveEndWithAnsweredItem = true;
      }
      sess = advanceKihonStep(sess);
    }

    assert.equal(sawWaveEndWithAnsweredItem, true);
    assert.equal(sess.finished, true);
    assert.ok(sess.receipt);
    assert.equal(sess.receipt.contradict, null); // no >=2 Wave 3 misses
  });

  it("enforces Hold-the-Gap 2s lock in W1-P3 Wave 3 (rejects premature tap & accepts full hold)", () => {
    let sess = createKihonSession(byPart["W1-P3"], {
      shuffleItems: false,
      shuffleOptions: false,
      startWaveIndex: 2,
    });
    const item = getCurrentItem(sess);
    const clean = item.options.find((o) => o.requiresFullHold);
    assert.ok(clean);

    // Premature tap at 800ms fails as incongruence and re-queues
    sess = submitKihonAnswer(sess, { optionId: clean.id, elapsedMs: 800 });
    assert.equal(sess.lastFeedback.correct, false);
    assert.equal(sess.lastFeedback.prematureHold, true);
    assert.equal(sess.lastFeedback.failureTag, "incongruence");

    sess = advanceKihonStep(sess);
    // Re-queue wait: tap valid option after 2,200ms succeeds
    const nextItem = getCurrentItem(sess);
    const nextClean = nextItem.options.find((o) => o.requiresFullHold);
    sess = submitKihonAnswer(sess, { optionId: nextClean.id, elapsedMs: 2200 });
    assert.equal(sess.lastFeedback.correct, true);
  });

  it("runs StoryHeatArena in W1-P2 Wave 3 with active classify(), lures, Beat 2 escalation, and Reflex Receipt contradict gate", () => {
    let sess = createKihonSession(byPart["W1-P2"], {
      shuffleItems: false,
      shuffleOptions: false,
      startWaveIndex: 2,
    });
    const item1 = getCurrentItem(sess);
    assert.equal(sess.waves[2].template, "StoryHeatArena");

    // 1. Typing a story word fails with othelloError and triggers Beat 2 escalation
    sess = submitKihonAnswer(sess, { word: "I feel disrespected" });
    assert.equal(sess.lastFeedback.correct, false);
    assert.equal(sess.lastFeedback.failureTag, "othelloError");
    assert.equal(sess.lastFeedback.beat2?.tone, "escalation");
    sess = advanceKihonStep(sess);

    // 2. Clicking a whisper lure fails with othelloError (2nd Wave 3 othelloError!)
    const item2 = getCurrentItem(sess);
    sess = submitKihonAnswer(sess, { lureId: item2.whisperLures[0].id });
    assert.equal(sess.lastFeedback.correct, false);
    assert.equal(sess.lastFeedback.beat2?.tone, "escalation");
    sess = advanceKihonStep(sess);

    // 3. Typing an unscripted valid Gendlin felt-sense handle ("sticky") succeeds!
    sess = submitKihonAnswer(sess, { word: "sticky" });
    assert.equal(sess.lastFeedback.correct, true);
    assert.equal(sess.lastFeedback.beat2?.tone, "grounded");
    sess = advanceKihonStep(sess);

    // Clear remaining items using first clean accepted feeling
    let guard = 0;
    while (!sess.finished && guard < 20) {
      guard += 1;
      const cur = getCurrentItem(sess);
      sess = submitKihonAnswer(sess, { word: cur.acceptedFeelings[0] });
      sess = advanceKihonStep(sess);
    }

    assert.equal(sess.finished, true);
    assert.equal(sess.receipt.topFailureTag, "othelloError");
    assert.ok(sess.receipt.contradict?.includes("othelloError"));
  });
});
