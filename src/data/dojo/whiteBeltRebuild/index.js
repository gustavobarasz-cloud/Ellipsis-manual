// White Belt rebuild (Dec 2026). Each module file can override what the
// reader sees for that module. Every field is optional; a missing field
// falls back to the older content.
//
// {
//   module: { title, question, lead, deliverable },
//   partLabels: { P1, P2, P3, P4 },         // tab labels
//   essays: { P1, P2, P3, P4 },             // { title, sections: [{ heading?, paragraphs: [] }] }
//   rungs: { P1: [{ name, md }], P2, P3 },  // the nine practice steps per part
//   p4Practice: [{ title, task }],          // practice for Part 4
//   apply: { title, sections, drill, office, personal } // Apply tab
// }
import W1 from "./W1";
import W2 from "./W2";
import W3 from "./W3";
import W4 from "./W4";
import W5 from "./W5";
import W6 from "./W6";

export const WHITE_REBUILD = { W1, W2, W3, W4, W5, W6 };
