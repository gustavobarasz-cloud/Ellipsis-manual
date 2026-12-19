import AtlasHomeClient from "../components/atlas/AtlasHomeClient";
import { loadDefaultCurriculum } from "../data/loadCurriculum";
import { NEW_GLOSSARY_TERMS, UNIFIED_CODEX_ADDITIONS } from "../data/dojo/chaseHughesIntegration";
import blackBeltData from "../data/dojo/blackBelt.json";
import { SANCTUARY_STAGES } from "../data/sanctuaryRebuild";
import { getTotalRungsCount } from "../lib/rungs";

export default function HomePage() {
  const db = loadDefaultCurriculum();
  const totalRungs = getTotalRungsCount();
  const sanctuaryModules = SANCTUARY_STAGES.reduce(
    (sum, s) => sum + Object.keys(s.data?.essays || {}).length,
    0
  );
  const glossaryTerms =
    Object.keys(db.masterGlossary || {}).length +
    Object.keys(NEW_GLOSSARY_TERMS || {}).length;
  const codexCount =
    (blackBeltData.initialCodex || []).length +
    (UNIFIED_CODEX_ADDITIONS || []).length;

  return (
    <AtlasHomeClient
      telemetry={{
        weeks: 24,
        simulators: Object.keys(db.modules || {}).filter((id) => id.startsWith("M")).length || 12,
        codexCount,
        glossaryTerms,
        rungs: totalRungs,
        sanctuaryModules,
        mentalismModules: Object.keys(db.modules || {}).filter((id) => id.startsWith("CM")).length || 13,
        pictorialModels: 28,
      }}
    />
  );
}
