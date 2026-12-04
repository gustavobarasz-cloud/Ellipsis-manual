// Canonical 5-Primitive Entity Type Styling Registry (Daylight Executive + Optional Evening)
export const ENTITY_STYLES = {
  "Signal/Indicator": {
    token: "cobalt",
    layer: "Sensor",
    hex: "#2563EB",
    badge:
      "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-800/60",
    dot: "bg-blue-600 dark:bg-blue-400",
    border: "border-blue-200 dark:border-blue-800/60",
    text: "text-blue-700 dark:text-blue-300",
  },
  "Internal State/Driver": {
    token: "amber",
    layer: "Interpreter",
    hex: "#D97706",
    badge:
      "bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800/60",
    dot: "bg-amber-600 dark:bg-amber-400",
    border: "border-amber-200 dark:border-amber-800/60",
    text: "text-amber-800 dark:text-amber-300",
  },
  "Cognitive Mechanism": {
    token: "indigo",
    layer: "Bridge",
    hex: "#4F46E5",
    badge:
      "bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800/60",
    dot: "bg-indigo-600 dark:bg-indigo-400",
    border: "border-indigo-200 dark:border-indigo-800/60",
    text: "text-indigo-700 dark:text-indigo-300",
  },
  "Tactical Lever": {
    token: "teal",
    layer: "Actuator",
    hex: "#0D9488",
    badge:
      "bg-teal-50 text-teal-800 border-teal-200 dark:bg-teal-950/60 dark:text-teal-300 dark:border-teal-800/60",
    dot: "bg-teal-600 dark:bg-teal-400",
    border: "border-teal-200 dark:border-teal-800/60",
    text: "text-teal-800 dark:text-teal-300",
  },
  "Failure Mode": {
    token: "crimson",
    layer: "Audit",
    hex: "#E11D48",
    badge:
      "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800/60",
    dot: "bg-rose-600 dark:bg-rose-400",
    border: "border-rose-200 dark:border-rose-800/60",
    text: "text-rose-700 dark:text-rose-300",
  },
};

export const VERDICT_STYLES = {
  REINFORCES: {
    label: "REINFORCES",
    badge:
      "bg-teal-50 text-teal-800 border-teal-200 dark:bg-teal-950/60 dark:text-teal-300 dark:border-teal-800/60",
  },
  REFINES_MECHANISM_DIFFERS: {
    label: "REFINES / MECHANISM DIFFERS",
    badge:
      "bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800/60",
  },
  REFUTES_SPECULATIVE: {
    label: "REFUTES / SPECULATIVE",
    badge:
      "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800/60",
  },
};
