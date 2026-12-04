import { notFound } from "next/navigation";
import sanctuaryData from "../../../data/sanctuary.json";
import SanctuaryLayerClient from "../../../components/sanctuary/SanctuaryLayerClient";

export default function SanctuaryLayerPage({ params }) {
  const layerId = (params?.layerId || "").toUpperCase();
  const layer = (sanctuaryData.layers || []).find((l) => l.id === layerId);
  if (!layer) {
    notFound();
  }
  return <SanctuaryLayerClient layer={layer} />;
}
