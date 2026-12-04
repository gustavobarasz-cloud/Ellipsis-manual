import AtlasHomeClient from "../components/atlas/AtlasHomeClient";
import { loadDefaultCurriculum } from "../data/loadCurriculum";
import sanctuaryData from "../data/sanctuary.json";
import { getTotalRungsCount } from "../lib/rungs";

export default function HomePage() {
  const db = loadDefaultCurriculum();
  const totalRungs = getTotalRungsCount();
  const sanctuaryModules = (sanctuaryData.layers || []).reduce(
    (sum, l) => sum + (l.modules?.length || 0),
    0
  );

  return (
    <AtlasHomeClient
      telemetry={{
        modules: Object.keys(db.modules || {}).length,
        glossaryTerms: Object.keys(db.masterGlossary || {}).length,
        rungs: totalRungs,
        sanctuaryModules,
        pictorialModels: 28,
      }}
    />
  );
}
