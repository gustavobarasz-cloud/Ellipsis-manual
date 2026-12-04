import { notFound } from "next/navigation";
import { loadDefaultCurriculum } from "../../../data/loadCurriculum";
import PitModuleReader from "../../../components/pit/PitModuleReader";

export default function PitModulePage({ params }) {
  const db = loadDefaultCurriculum();
  const modId = (params?.moduleId || "").toUpperCase();
  const mod = db.modules[modId];
  if (!mod) {
    notFound();
  }

  const ordered = Object.values(db.modules);
  const idx = ordered.findIndex((m) => m.id === mod.id);
  const prev = idx > 0 ? ordered[idx - 1] : null;
  const next = idx < ordered.length - 1 ? ordered[idx + 1] : null;

  return (
    <PitModuleReader
      moduleData={mod}
      prevModule={prev ? { id: prev.id, title: prev.title } : null}
      nextModule={next ? { id: next.id, title: next.title } : null}
      masterGlossary={db.masterGlossary}
    />
  );
}
