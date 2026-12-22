"use client";
import React, { useEffect, useState } from "react";
import { useWorkstation } from "../../context/WorkstationContext";
import { FAMILIES, WORDS, DOUBLE, HANDLES, NEIGHBORS, SCENES } from "../../data/dojo/whiteBeltRebuild/wordLab";
import { classify, shuffle, nextCard, rate, emptyLab, mergeLab, buildSortDeck } from "../../lib/wordLab";
import { POCKET, BEATS, DIRECTIONS, TEN, POINTS_TO, KINDS_OF_WORD, UNHOOKS, WHY, TRAPS, WEEK, EXAMPLE } from "../../data/dojo/whiteBeltRebuild/namingSheet";
import { EvidenceFlag } from "./EvidenceFlag";

const LOCAL_KEY = "bi_wordlab_v1";
const MODES = [
  { id: "sheet", n: 0, label: "Cheat sheet", hint: "The whole method on one page. Read it first, come back to it any time." },
  { id: "sort", n: 1, label: "Sort", hint: "Feeling, position or story?" },
  { id: "unhook", n: 2, label: "Unhook", hint: "Get from their story to your state in three beats: body, family, word." },
  { id: "neighbors", n: 3, label: "Neighbors", hint: "Tell close words apart." },
  { id: "words", n: 4, label: "Words", hint: "Build the range before you need it." },
  { id: "mine", n: 5, label: "My moment", hint: "Run it on something real." },
];
const KINDS = [
  { id: "feeling", label: "Feeling", sub: "a state in me" },
  { id: "position", label: "Position", sub: "where I stand" },
  { id: "story", label: "Story", sub: "what they did" },
];

const card = "rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950";
const chip = "min-h-[40px] rounded-full border px-3.5 py-2 text-sm font-semibold transition";
const idle = "border-slate-200 bg-white text-slate-700 hover:border-teal-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200";
const on = "border-teal-600 bg-teal-600 text-white";
const off = "border-rose-500 bg-rose-600 text-white";
const primary = "min-h-[44px] rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-500 disabled:opacity-40";
const eyebrow = "font-mono text-[10px] font-bold uppercase tracking-widest text-teal-700 dark:text-teal-400";
const body = "text-sm leading-relaxed text-slate-700 dark:text-slate-300";
const field = "w-full rounded-xl border border-slate-200 bg-white p-3 text-base sm:text-sm dark:border-slate-700 dark:bg-slate-900";
const byWord = (w) => WORDS.find((x) => x.w === w);

function useLab() {
  const { authenticated, personalState, updatePersonalState } = useWorkstation();
  const [local, setLocal] = useState(emptyLab);
  useEffect(() => {
    try {
      setLocal(mergeLab(JSON.parse(localStorage.getItem(LOCAL_KEY))));
    } catch {}
  }, []);
  const lab = authenticated ? mergeLab(personalState?.whiteBelt?.wordLab) : local;
  const save = (fn) => {
    if (authenticated) {
      updatePersonalState((prev) => ({
        ...prev,
        whiteBelt: { ...prev.whiteBelt, wordLab: fn(mergeLab(prev.whiteBelt?.wordLab)) },
      }));
    } else {
      setLocal((prev) => {
        const next = fn(prev);
        try {
          localStorage.setItem(LOCAL_KEY, JSON.stringify(next));
        } catch {}
        return next;
      });
    }
  };
  return [lab, save, authenticated];
}

function WordDetail({ word }) {
  const d = byWord(word);
  if (!d) return null;
  return (
    <dl className={`${card} space-y-2`}>
      <div className="text-base font-bold capitalize text-slate-900 dark:text-slate-100">{d.w}</div>
      {[["Means", d.means], ["In the body", d.body], ["Not the same as", d.not], ["Points to", d.next]].map(([k, v]) => (
        <div key={k}>
          <dt className={eyebrow}>{k}</dt>
          <dd className={body}>{v}</dd>
        </div>
      ))}
    </dl>
  );
}

function FamilyPicker({ value, onPick, fits = [], first = null }) {
  const fams = first ? FAMILIES.filter((f) => f.id === first) : FAMILIES;
  const rest = first ? FAMILIES.filter((f) => f.id !== first) : [];
  return (
    <div className="space-y-3">
      {rest.length > 0 && (
        <p className={body}>
          <b>Right now I&apos;m ___.</b> Start in the {FAMILIES.find((f) => f.id === first)?.label.toLowerCase()} family.
        </p>
      )}
      {fams.map((f) => (
        <div key={f.id} className="space-y-1.5">
          <div className={eyebrow}>{f.label}</div>
          <div className="flex flex-wrap gap-2">
            {WORDS.filter((w) => w.f === f.id).map((w) => (
              <button key={w.w} type="button" aria-pressed={value === w.w} onClick={() => onPick(w.w)}
                className={`${chip} ${value === w.w ? on : idle} ${fits.includes(w.w) ? "ring-2 ring-teal-400" : ""}`}>
                {w.w}
              </button>
            ))}
          </div>
        </div>
      ))}
      {rest.length > 0 && (
        <details className={card}>
          <summary className="cursor-pointer text-sm font-semibold">Other families</summary>
          <div className="mt-3"><FamilyPicker value={value} onPick={onPick} fits={fits} /></div>
        </details>
      )}
    </div>
  );
}

function Verdict({ text, onPick }) {
  const r = classify(text);
  if (!r) return null;
  const clean = r.kind === "feeling" || r.kind === "handle";
  return (
    <div role="status" className={`rounded-xl border p-3.5 text-sm leading-relaxed ${clean
      ? "border-teal-300 bg-teal-50 text-teal-900 dark:border-teal-800 dark:bg-teal-950/40 dark:text-teal-200"
      : "border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200"}`}>
      {r.message}
      {onPick && r.suggest.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-2">
          {r.suggest.map((w) => (
            <button key={w} type="button" onClick={() => onPick(w)} className={`${chip} ${idle}`}>{w}</button>
          ))}
        </div>
      )}
    </div>
  );
}

function SortMode({ save }) {
  const [deck, setDeck] = useState(() => buildSortDeck());
  const [i, setI] = useState(0);
  const [pick, setPick] = useState(null);
  const [right, setRight] = useState(0);
  const item = deck[i];
  if (!item) {
    return (
      <div className="space-y-3">
        <p className={body}>You sorted {deck.length} words and matched {right} on the first try.</p>
        <button type="button" className={primary} onClick={() => { setDeck(buildSortDeck()); setI(0); setRight(0); }}>Sort a new set</button>
      </div>
    );
  }
  return (
    <div className="space-y-4">
      <div className={eyebrow}>Word {i + 1} of {deck.length}</div>
      <div className={`${card} text-center`}>
        {item.line && <p className={`${body} mb-2 italic`}>“{item.line}”</p>}
        <div className="text-3xl font-bold text-slate-900 dark:text-slate-100">{item.word}</div>
      </div>
      <p className={body}>The test: does the word need someone else as its cause?</p>
      <div className="grid grid-cols-3 gap-2">
        {KINDS.map((k) => (
          <button key={k.id} type="button" disabled={!!pick}
            onClick={() => {
              setPick(k.id);
              if (k.id === item.kind) setRight((n) => n + 1);
              save((l) => ({ ...l, sorted: l.sorted + 1 }));
            }}
            className={`min-h-[56px] rounded-xl border px-1 text-sm font-semibold ${pick && k.id === item.kind ? on : pick === k.id ? off : idle}`}>
            {k.label}
            <span className="block text-[11px] font-normal opacity-80">{k.sub}</span>
          </button>
        ))}
      </div>
      {pick && (
        <div role="status" className="space-y-3">
          <p className={body}><b>{pick === item.kind ? "Yes. " : `This one is a ${item.kind}. `}</b>{item.why}</p>
          <button type="button" className={primary} onClick={() => { setPick(null); setI(i + 1); }}>Next word</button>
        </div>
      )}
    </div>
  );
}

function UnhookMode({ save }) {
  const [order] = useState(() => shuffle(SCENES));
  const [i, setI] = useState(0);
  const [step, setStep] = useState(0);
  const [bodyNote, setBodyNote] = useState([]);
  const [word, setWord] = useState("");
  const [dir, setDir] = useState(null);
  const s = order[i % order.length];
  const r = classify(word);
  const ok = r && (r.kind === "feeling" || r.kind === "handle");
  const reset = () => { setI(i + 1); setStep(0); setWord(""); setBodyNote([]); setDir(null); };
  const d = DIRECTIONS.find((x) => x.id === dir);
  return (
    <div className="space-y-4">
      <div className={card}>
        <div className={eyebrow}>{s.where}</div>
        <p className="mt-1 text-lg font-semibold leading-snug text-slate-900 dark:text-slate-100">{s.line}</p>
      </div>

      {step === 0 && (
        <>
          <p className={body}>Picture it happening to you. Exhale once. Then continue.</p>
          <button type="button" className={primary} onClick={() => setStep(1)}>I&apos;ve exhaled</button>
        </>
      )}

      {step >= 1 && (
        <p className={body}>
          <b>The story on offer:</b> <span className="italic">{s.story}</span> Set it aside for now. It may be true, but it is not a feeling.
        </p>
      )}

      {step === 1 && (
        <>
          <p className={body}><b>Beat 1 · Body fact.</b> Where do you notice it? Tap any.</p>
          <div className="flex flex-wrap gap-2">
            {["jaw", "throat", "chest", "stomach", "shoulders", "face", "hands", "breath"].map((z) => (
              <button key={z} type="button" aria-pressed={bodyNote.includes(z)}
                onClick={() => setBodyNote((b) => (b.includes(z) ? b.filter((x) => x !== z) : [...b, z]))}
                className={`${chip} ${bodyNote.includes(z) ? on : idle}`}>{z}</button>
            ))}
          </div>
          <button type="button" className={primary} onClick={() => setStep(2)}>Next beat</button>
        </>
      )}

      {step === 2 && (
        <>
          <p className={body}>
            <b>Beat 2 · Family.</b> Do you want to push, flee or shrink? <EvidenceFlag flag="heuristic" className="ml-1" />
          </p>
          <div className="grid gap-2 sm:grid-cols-3">
            {DIRECTIONS.map((x) => (
              <button key={x.id} type="button" aria-pressed={dir === x.id} onClick={() => setDir(x.id)}
                className={`min-h-[56px] rounded-xl border px-3 py-2 text-left text-sm ${dir === x.id ? on : idle}`}>
                <span className="block font-semibold">{x.label} · {x.family}</span>
                <span className="block text-[12px] opacity-80">{x.meaning} {x.body}</span>
              </button>
            ))}
          </div>
          <p className={body}>Can&apos;t tell? Continue anyway and look across all the families.</p>
          <button type="button" className={primary} onClick={() => setStep(3)}>Name it</button>
        </>
      )}

      {step === 3 && (
        <>
          <p className={body}><b>Beat 3 · Word.</b> Finish the sentence “Right now I&apos;m ___.” Pick the closest word, or type your own.</p>
          <input className={field} value={word} onChange={(e) => setWord(e.target.value)} placeholder="Right now I'm…" aria-label="Your word" />
          <Verdict text={word} onPick={setWord} />
          <FamilyPicker value={word} onPick={setWord} first={d ? d.f : null} />
          <button type="button" className={primary} disabled={!ok}
            onClick={() => { setWord(word.trim().toLowerCase().replace(/^(right now,?\s+)?(i am|i['’]m|i feel|feeling)\s+/, "")); setStep(4); save((l) => ({ ...l, unhooked: l.unhooked + 1 })); }}>
            That fits
          </button>
        </>
      )}

      {step === 4 && (
        <>
          <p className={body}>
            Right now you&apos;re <b>{word.toLowerCase()}</b>{bodyNote.length ? ` and noticed it in your ${bodyNote.join(", ")}` : ""}. There is no single right answer here, because people differ. Others that often fit this moment: <b>{s.fits.join(", ")}</b>.
          </p>
          <WordDetail word={word.trim().toLowerCase()} />
          <button type="button" className={primary} onClick={reset}>Next moment</button>
        </>
      )}
    </div>
  );
}

function NeighborsMode({ save }) {
  const [order] = useState(() => shuffle(NEIGHBORS).map((n) => ({ ...n, options: shuffle(n.options) })));
  const [i, setI] = useState(0);
  const [pick, setPick] = useState(null);
  const q = order[i % order.length];
  return (
    <div className="space-y-4">
      <div className={card}><p className="text-base leading-relaxed text-slate-900 dark:text-slate-100">{q.scene}</p></div>
      <p className={body}>Which word is most exact?</p>
      <div className="flex flex-wrap gap-2">
        {q.options.map((o) => (
          <button key={o} type="button" disabled={!!pick}
            onClick={() => { setPick(o); save((l) => ({ ...l, compared: l.compared + 1 })); }}
            className={`${chip} ${pick && o === q.answer ? on : pick === o ? off : idle}`}>{o}</button>
        ))}
      </div>
      {pick && (
        <div role="status" className="space-y-3">
          <p className={body}><b>{pick === q.answer ? "Yes, " : "Closest is "}{q.answer}.</b> {q.why}</p>
          {q.options.map((o) => (
            <p key={o} className={body}><b className="capitalize">{o}:</b> {byWord(o).means} {byWord(o).body}</p>
          ))}
          <button type="button" className={primary} onClick={() => { setPick(null); setI(i + 1); }}>Next pair</button>
        </div>
      )}
    </div>
  );
}

function WordsMode({ lab, save }) {
  const [view, setView] = useState("recall");
  const [current, setCurrent] = useState(() => nextCard(lab.cards));
  const [shown, setShown] = useState(false);
  const [open, setOpen] = useState(null);
  const d = byWord(current);
  const known = WORDS.filter((w) => (lab.cards[w.w]?.box || 0) >= 3).length;
  const answer = (got) => {
    const cards = rate(lab.cards, current, got);
    save((l) => ({ ...l, cards: rate(l.cards, current, got) }));
    setCurrent(nextCard(cards, current));
    setShown(false);
  };
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {[["recall", "Recall"], ["map", "Word map"]].map(([id, label]) => (
          <button key={id} type="button" aria-pressed={view === id} onClick={() => setView(id)} className={`${chip} ${view === id ? on : idle}`}>{label}</button>
        ))}
      </div>

      {view === "recall" ? (
        <>
          <div className={eyebrow}>{known} of {WORDS.length} words holding</div>
          <div className={card}>
            <div className={eyebrow}>{FAMILIES.find((f) => f.id === d.f).label} family</div>
            <p className="mt-1 text-base text-slate-900 dark:text-slate-100">{d.means}</p>
            <p className={`${body} mt-1`}>{d.body}</p>
          </div>
          {!shown ? (
            <>
              <p className={body}>Say the word to yourself before you look.</p>
              <button type="button" className={primary} onClick={() => setShown(true)}>Show the word</button>
            </>
          ) : (
            <>
              <WordDetail word={current} />
              <div className="flex flex-wrap gap-2">
                <button type="button" className={primary} onClick={() => answer(true)}>I had it</button>
                <button type="button" className={`${chip} ${idle}`} onClick={() => answer(false)}>Not yet</button>
              </div>
            </>
          )}
        </>
      ) : (
        <>
          <p className={body}>Each family runs from mild to strong. Tap a word to open it.</p>
          {FAMILIES.map((f) => (
            <div key={f.id} className="space-y-2">
              <div className={eyebrow}>{f.label}: {f.gist}</div>
              <div className="flex flex-wrap items-center gap-2">
                {WORDS.filter((w) => w.f === f.id).sort((a, b) => a.heat - b.heat).map((w) => (
                  <button key={w.w} type="button" onClick={() => setOpen(open === w.w ? null : w.w)}
                    className={`${chip} ${open === w.w ? on : idle}`}>
                    {w.w} <span aria-label={`intensity ${w.heat} of 3`} className="opacity-60">{"•".repeat(w.heat)}</span>
                  </button>
                ))}
              </div>
              {byWord(open)?.f === f.id && <WordDetail word={open} />}
            </div>
          ))}
        </>
      )}
    </div>
  );
}

const blank = { what: "", first: "", word: "", before: 5, after: 5 };

function MineMode({ lab, save, authenticated }) {
  const [form, setForm] = useState(blank);
  const [done, setDone] = useState(false);
  const set = (k) => (v) => { setDone(false); setForm((f) => ({ ...f, [k]: v })); };
  const r = classify(form.word);
  const ok = r && (r.kind === "feeling" || r.kind === "handle");
  const counts = {};
  lab.log.forEach((e) => { counts[e.word] = (counts[e.word] || 0) + 1; });
  const top = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 3);
  return (
    <div className="space-y-4">
      <label className="block space-y-1.5">
        <span className={eyebrow}>What happened (only what a camera would record)</span>
        <textarea rows={2} className={field} value={form.what} onChange={(e) => set("what")(e.target.value)} />
      </label>
      <label className="block space-y-1.5">
        <span className={eyebrow}>The first word that came</span>
        <input className={field} value={form.first} onChange={(e) => set("first")(e.target.value)} />
      </label>
      <Verdict text={form.first} />
      <label className="block space-y-1.5">
        <span className={eyebrow}>Intensity before naming: {form.before}</span>
        <input type="range" min="0" max="10" className="w-full accent-teal-600" value={form.before} onChange={(e) => set("before")(Number(e.target.value))} />
      </label>
      <label className="block space-y-1.5">
        <span className={eyebrow}>The most exact word for your state</span>
        <input className={field} value={form.word} onChange={(e) => set("word")(e.target.value)} />
      </label>
      <Verdict text={form.word} onPick={set("word")} />
      <details className={card}>
        <summary className="cursor-pointer text-sm font-semibold">Show the word families</summary>
        <div className="mt-3"><FamilyPicker value={form.word} onPick={set("word")} /></div>
      </details>
      <div className="space-y-1.5">
        <p className={body}>No emotion word fits? Try a handle and see whether something loosens.</p>
        <div className="flex flex-wrap gap-2">
          {HANDLES.map((h) => (
            <button key={h} type="button" onClick={() => set("word")(h)} className={`${chip} ${form.word === h ? on : idle}`}>{h}</button>
          ))}
        </div>
      </div>
      <label className="block space-y-1.5">
        <span className={eyebrow}>Intensity after naming: {form.after}</span>
        <input type="range" min="0" max="10" className="w-full accent-teal-600" value={form.after} onChange={(e) => set("after")(Number(e.target.value))} />
      </label>
      <button type="button" className={primary} disabled={!ok || !form.what.trim()}
        onClick={() => {
          const entry = { ...form, word: form.word.trim().toLowerCase(), at: new Date().toISOString() };
          save((l) => ({ ...l, log: [entry, ...l.log].slice(0, 200) }));
          setForm(blank);
          setDone(true);
        }}>
        Save this moment
      </button>
      {done && <p role="status" className={body}>Saved{authenticated ? "." : " on this device only. Unlock Personal to sync it."}</p>}

      {lab.log.length > 0 && (
        <div className="space-y-2 border-t border-slate-200 pt-4 dark:border-slate-800">
          <div className={eyebrow}>Your words so far</div>
          <p className={body}>You reach most for: {top.map(([w, n]) => `${w} (${n})`).join(", ")}.</p>
          {lab.log.slice(0, 5).map((e) => (
            <div key={e.at} className={card}>
              <p className={body}>{e.what}</p>
              <p className="mt-1 text-xs text-slate-500">
                {new Date(e.at).toLocaleDateString()} · {e.first ? `${e.first} → ` : ""}<b>{e.word}</b> · {e.before} → {e.after}
              </p>
              <button type="button" className="mt-1 text-xs text-rose-600 underline"
                onClick={() => save((l) => ({ ...l, log: l.log.filter((x) => x.at !== e.at) }))}>Delete</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function SheetPart({ title, flag, open = false, children }) {
  return (
    <details open={open} className={`${card} group`}>
      <summary className="flex min-h-[40px] cursor-pointer list-none items-center justify-between gap-2 text-sm font-semibold text-slate-900 dark:text-slate-100">
        <span>
          {title}
          {flag && <EvidenceFlag flag={flag} className="ml-2 -translate-y-px" />}
        </span>
        <span aria-hidden="true" className="font-mono text-xs text-slate-400 transition group-open:rotate-90">›</span>
      </summary>
      <div className="mt-3 space-y-3">{children}</div>
    </details>
  );
}

function SheetMode() {
  return (
    <div className="space-y-3">
      <div className="rounded-xl border border-teal-300 bg-teal-50 p-4 dark:border-teal-800 dark:bg-teal-950/30">
        <div className={eyebrow}>Pocket version</div>
        <dl className="mt-2 space-y-1.5">
          {POCKET.map(([k, v]) => (
            <div key={k} className="grid grid-cols-[4.5rem_1fr] gap-2 text-sm leading-relaxed">
              <dt className="font-mono text-[11px] font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300">{k}</dt>
              <dd className="text-slate-800 dark:text-slate-200">{v}</dd>
            </div>
          ))}
        </dl>
      </div>

      <SheetPart title="The one question and the frame" open>
        <p className={body}>Step two asks one question: <b>What is happening inside me right now?</b> Three skills sit on top of it: telling a feeling from a story, picking the exact word inside a family, and knowing what to do when no word fits.</p>
        <p className={body}>Say the word inside a frame: <b>“Right now I&apos;m ___.”</b> A single word floats, and the mind supplies a context for it: a person, a scene, someone else&apos;s feeling. “Right now” keeps the word in the present. “I&apos;m” keeps it inside you. Start with the full frame every time; it shrinks on its own until the word comes alone.</p>
      </SheetPart>

      <SheetPart title="The three beats" open>
        <ol className="space-y-2">
          {BEATS.map((b) => (
            <li key={b.n} className="rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-900">
              <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">{b.n} · {b.name}: {b.ask}</div>
              <p className={`${body} mt-0.5`}><span className="italic">{b.example}</span> {b.note}</p>
            </li>
          ))}
        </ol>
      </SheetPart>

      <SheetPart title="Beat 2: find the family by direction" flag="heuristic">
        <p className={body}>Ask: <b>do I want to push, flee or shrink?</b> The direction names the family before you need a word.</p>
        {DIRECTIONS.map((d) => (
          <p key={d.id} className={body}><b>{d.label} = {d.family}.</b> {d.meaning} {d.body}</p>
        ))}
        <p className={body}>Body signs differ from person to person. Your Tell List replaces these with your own.</p>
      </SheetPart>

      <SheetPart title="Beat 3: the ten words">
        <p className={body}>Each family has its own sorting question. The Spanish pair is the closest match; use whichever language gives you the more exact word.</p>
        {TEN.map((g) => (
          <div key={g.f} className="space-y-1.5">
            <div className={eyebrow}>{FAMILIES.find((f) => f.id === g.f).label}: {g.ask}</div>
            <ul className="space-y-1">
              {g.words.map((w) => (
                <li key={w.w} className={body}>
                  <b className="capitalize">{w.w}</b> <span className="text-slate-500 dark:text-slate-400">({w.es})</span>: {w.means}
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div className="space-y-1 border-t border-slate-200 pt-3 dark:border-slate-800">
          <div className={eyebrow}>What each word tells you</div>
          {POINTS_TO.map(([k, v]) => (
            <p key={k} className={body}><b>{k}</b> {v}</p>
          ))}
        </div>
        <p className={body}><b>Closest word, not perfect.</b> The fit check is the body: a small settling, or a breath that comes on its own. If nothing shifts, try the neighbor word.</p>
      </SheetPart>

      <SheetPart title="Feeling, position or story: the you test">
        {KINDS_OF_WORD.map((k) => (
          <p key={k.kind} className={body}><b>{k.kind}.</b> {k.gist} <span className="italic">{k.eg}.</span></p>
        ))}
        <p className={body}><b>The you test:</b> does the word need someone doing something to you? Then it is a story. Strip the other person out until only your own state is left.</p>
        <ul className="space-y-1">
          {UNHOOKS.map(([from, to]) => (
            <li key={from} className={body}><span className="line-through decoration-slate-400">{from}</span> → <b>{to}</b></li>
          ))}
        </ul>
      </SheetPart>

      <SheetPart title="The English -ed trap">
        <p className={body}>In English, story words and feeling words often share the same -ed ending: <b>irritated</b> is a feeling, <b>ignored</b> is a story. The spelling won&apos;t tell you which is which; the you test will.</p>
        <p className={body}>Spanish often shows the difference in the grammar. <b>“Estoy molesto”</b> describes a state. <b>“Me ignoraron”</b> describes who did what to whom.</p>
      </SheetPart>

      <SheetPart title="When no word fits">
        <p className={body}>Sometimes there is only a murky, whole-body sense of the situation. Give it a handle word instead: heavy, tight, sticky, jittery, like being in a box. Try it like a key. When it fits, something loosens. A handle is a legitimate step two, and the emotion word often follows a few seconds later.</p>
      </SheetPart>

      <SheetPart title="Worked example">
        <p className={`${body} italic`}>{EXAMPLE.line}</p>
        {EXAMPLE.runs.map((r) => (
          <p key={r.who} className={body}><b>{r.who}:</b> {r.steps.join(" → ")} → <b>“Right now I&apos;m {r.word}.”</b></p>
        ))}
        <p className={body}>{EXAMPLE.close}</p>
      </SheetPart>

      <SheetPart title="Why naming works">
        {WHY.map((t) => <p key={t} className={body}>{t}</p>)}
      </SheetPart>

      <SheetPart title="Traps">
        {TRAPS.map(([k, v]) => <p key={k} className={body}><b>{k}.</b> {v}</p>)}
      </SheetPart>

      <SheetPart title="One-week practice">
        <ol className="list-decimal space-y-1 pl-5">
          {WEEK.map((t) => <li key={t} className={body}>{t}</li>)}
        </ol>
        <p className={body}>Step 5 of this lab, My moment, keeps the log for you.</p>
      </SheetPart>
    </div>
  );
}

export function WordLab() {
  const [mode, setMode] = useState("sheet");
  const [lab, save, authenticated] = useLab();
  const props = { lab, save, authenticated };
  const View = { sheet: SheetMode, sort: SortMode, unhook: UnhookMode, neighbors: NeighborsMode, words: WordsMode, mine: MineMode }[mode];
  return (
    <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div>
        <div className={eyebrow}>Module 1 Part 2 Practice · Word Lab</div>
        <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Name the feeling, not the story</h3>
        <p className={`${body} mt-1`}>No clock. Go in order the first time, then return to whichever step feels weakest.</p>
      </div>
      <div role="tablist" aria-label="Word Lab steps" className="flex flex-wrap gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
        {MODES.map((m) => (
          <button key={m.id} type="button" role="tab" aria-selected={mode === m.id} onClick={() => setMode(m.id)}
            className={`${chip} ${mode === m.id ? on : idle}`}>{m.n} · {m.label}</button>
        ))}
      </div>
      <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{MODES.find((m) => m.id === mode).hint}</p>
      <View {...props} />
      <p className="border-t border-slate-200 pt-3 font-mono text-[11px] text-slate-500 dark:border-slate-800">
        {lab.sorted} sorted · {lab.unhooked} unhooked · {lab.compared} compared · {lab.log.length} real moments
      </p>
    </section>
  );
}
