import { loadDefaultCurriculum } from "../../data/loadCurriculum";
import { INITIAL_PIT_CODEX } from "../../data/pitAddendum";
import PitIndexClient from "../../components/pit/PitIndexClient";

export default function PitIndexPage() {
  const db = loadDefaultCurriculum();
  const mods = Object.values(db.modules);
  const claims = { T1: 0, T2: 0, T3: 0 };
  let l2Count = 0;
  let l3Count = 0;

  for (const m of mods) {
    for (const c of m.pass1?.epistemicAudit?.gradedClaims || []) {
      claims[c.tier] = (claims[c.tier] || 0) + 1;
    }
    l2Count += Object.keys(m.pass2?.calibrationLabs || {}).length;
    l3Count += Object.keys(m.pass2?.epistemicDrawers || {}).length;
  }

  return (
    <PitIndexClient
      tiers={db.tiers}
      modules={db.modules}
      stats={{
        moduleCount: mods.length,
        claims,
        l2Count,
        l3Count,
        codexCount: INITIAL_PIT_CODEX.length,
      }}
    />
  );
}
