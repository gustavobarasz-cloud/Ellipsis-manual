import { redirect } from "next/navigation";
import { LEGACY_MODULE_TO_DOJO_ROUTE } from "../../../data/dojo/chaseHughesIntegration";

export default function PitModuleRedirect({ params }) {
  const modId = (params?.moduleId || "").toUpperCase();
  const target = LEGACY_MODULE_TO_DOJO_ROUTE[modId]?.href || "/dojo";
  redirect(target);
}
