import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  buildWitnessMirrorReport,
  classifyPressureBand,
  compareSandboxRuns,
  computeBayesianPosterior,
  isMechanicalOptimization,
} from "../src/lib/witnessMirrorEngine.js";

describe("Phase 4 Witness Mirror v2 (Anti-Barnum Engine)", () => {
  it("classifies BASELINE_CALM, CONTESTED, and THREAT_CRISIS accurately", () => {
    assert.equal(
      classifyPressureBand({ unitive_ground: 75, dynamic_friction: 20, mask_bleed: 0 }),
      "BASELINE_CALM"
    );
    assert.equal(
      classifyPressureBand({ unitive_ground: 55, dynamic_friction: 25, mask_bleed: 10 }),
      "CONTESTED"
    );
    assert.equal(
      classifyPressureBand({ unitive_ground: 25, dynamic_friction: 20, mask_bleed: 10 }),
      "THREAT_CRISIS"
    );
    assert.equal(
      classifyPressureBand({ unitive_ground: 70, dynamic_friction: 15, mask_bleed: 60 }),
      "THREAT_CRISIS"
    );
  });

  it("stays silent when fewer than 3 qualifying turns exist", () => {
    const session = {
      roomId: "pd03-siren",
      economy: { unitive_ground: 20, dynamic_friction: 65, mask_bleed: 60, mutual_vitality: 35 },
      turnLog: [
        {
          turnIndex: 0,
          maskId: "M07",
          stance: "low",
          pressureBand: "THREAT_CRISIS",
          groundDelta: -10,
          frictionDelta: 15,
          bleedDelta: 10,
          powerIntent: "receptive",
        },
        {
          turnIndex: 1,
          maskId: "M07",
          stance: "low",
          pressureBand: "THREAT_CRISIS",
          groundDelta: -12,
          frictionDelta: 15,
          bleedDelta: 10,
          powerIntent: "receptive",
        },
      ],
    };
    const report = buildWitnessMirrorReport({ session });
    assert.equal(report.card2.published, false);
    assert.match(report.card2.title, /Signal Still Gathering/i);
  });

  it("damps tactical 1-turn M00 & detriangle optimizations with 0.35x damper (never misdiagnosed)", () => {
    const turns = [
      { turnIndex: 0, maskId: "M00", stance: "neutral", beatRole: "WITHDRAW", pressureBand: "CONTESTED", detriangled: true },
      { turnIndex: 1, maskId: "M02", stance: "high", beatRole: "PRIME", pressureBand: "BASELINE_CALM" },
      { turnIndex: 2, maskId: "M01", stance: "low", beatRole: "STRIKE", pressureBand: "BASELINE_CALM" },
    ];
    assert.equal(isMechanicalOptimization(turns[0], 0, turns), true);

    const fullPosterior = computeBayesianPosterior([
      { lr: 2.9, weight: 1.0 },
      { lr: 2.9, weight: 1.0 },
      { lr: 2.9, weight: 1.0 },
    ]);
    const dampedPosterior = computeBayesianPosterior([
      { lr: 2.9, weight: 0.35 },
      { lr: 2.9, weight: 0.35 },
      { lr: 2.9, weight: 0.35 },
    ]);
    assert.ok(fullPosterior >= 0.75, `expected full posterior >= 0.75, got ${fullPosterior}`);
    assert.ok(dampedPosterior < 0.75, `expected damped posterior < 0.75, got ${dampedPosterior}`);

    const report = buildWitnessMirrorReport({
      session: { roomId: "pd12-gala", economy: { unitive_ground: 70, dynamic_friction: 20, mask_bleed: 0, mutual_vitality: 80 }, turnLog: turns },
    });
    assert.equal(report.card2.published, false);
  });

  it("publishes FAWN_REFLEX when >=3 THREAT_CRISIS fawns clear the 0.75 posterior bar with turn receipts", () => {
    const turns = [0, 1, 2].map((i) => ({
      turnIndex: i,
      turnId: `t${i}`,
      speakerName: "Camila",
      maskId: "M07",
      stance: "low",
      powerIntent: "receptive",
      pressureBand: "THREAT_CRISIS",
      groundDelta: -8,
      frictionDelta: 10,
      bleedDelta: 5,
      moveLabel: "Soften & agree",
    }));
    const report = buildWitnessMirrorReport({
      session: {
        roomId: "pd03-siren",
        economy: { unitive_ground: 22, dynamic_friction: 55, mask_bleed: 58, mutual_vitality: 40 },
        turnLog: turns,
      },
    });
    assert.equal(report.card2.published, true);
    assert.equal(report.card2.patternId, "FAWN_REFLEX");
    assert.ok(report.card2.posterior >= 0.75);
    assert.equal(report.card2.receipts.length, 3);
    assert.match(report.card3.deepLink.href, /module=W1&part=P2/);
  });

  it("publishes PWR_02 / PWR_03 patterns and compares Sandbox vs Baseline runs", () => {
    const turns = [0, 1, 2, 3].map((i) => ({
      turnIndex: i,
      turnId: `p${i}`,
      speakerName: "Viktor",
      maskId: "M02",
      stance: "high",
      inspectedCueCount: 0,
      bleedDelta: 12,
      bleedAfter: 65,
      pressureBand: "THREAT_CRISIS",
      groundDelta: -5,
      frictionDelta: 8,
      moveLabel: "Push hard unilateral",
    }));
    const session = {
      roomId: "pd09-mirror",
      economy: { unitive_ground: 45, dynamic_friction: 48, mask_bleed: 65, mutual_vitality: 52 },
      weakGateDelta: { maskCracks: 0 },
      turnLog: turns,
    };
    const report = buildWitnessMirrorReport({ session });
    assert.equal(report.card2.published, true);
    assert.ok(["PWR_02", "PWR_03"].includes(report.card2.patternId));
    assert.ok(report.card3.deepLink.href.includes("/dojo/white?module=W1"));

    const cmp = compareSandboxRuns(
      { mutual_vitality: 40, dynamic_friction: 60, unitive_ground: 35, mask_bleed: 70, maskCracks: 1, masksUsed: ["M00"], stancesUsed: ["low"] },
      session
    );
    assert.equal(cmp.hasBaseline, true);
    assert.equal(cmp.vitalityDelta, 12);
    assert.equal(cmp.frictionDelta, -12);
    assert.deepEqual(cmp.newMasksTried, ["M02"]);
    assert.deepEqual(cmp.newStancesTried, ["high"]);
  });
});
