import { loadDefaultCurriculum } from "../../../data/loadCurriculum";
import PitDagClient from "../../../components/pit/PitDagClient";

export default function PitDagPage() {
  const db = loadDefaultCurriculum();
  return <PitDagClient tiers={db.tiers} modules={db.modules} />;
}
