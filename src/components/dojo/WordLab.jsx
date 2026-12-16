"use client";
import React, { useEffect, useState } from "react";
import { useWorkstation } from "../../context/WorkstationContext";
import { FAMILIES, WORDS, DOUBLE, HANDLES, NEIGHBORS, SCENES } from "../../data/dojo/whiteBeltRebuild/wordLab";
import { classify, shuffle, nextCard, rate, emptyLab, mergeLab, buildSortDeck } from "../../lib/wordLab";

const LOCAL_KEY = "bi_wordlab_v1";
const MODES = [
  { id: "sort", n: 1, label: "Sort", hint: "Feeling, position or story?" },
  { id: "unhook", n: 2, label: "Unhook", hint: "Get from their story to your state." },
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

function FamilyPicker({ value, onPick, fits = [] }) {
  return (
    <div className="space-y-3">
      {FAMILIES.map((f) => (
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
  const s = order[i % order.length];
  const r = classify(word);
  const ok = r && (r.kind === "feeling" || r.kind === "handle");
  const reset = () => { setI(i + 1); setStep(0); setWord(""); setBodyNote([]); };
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
          <p className={body}>Where do you notice it? Tap any.</p>
          <div className="flex flex-wrap gap-2">
            {["jaw", "throat", "chest", "stomach", "shoulders", "face", "hands", "breath"].map((z) => (
              <button key={z} type="button" aria-pressed={bodyNote.includes(z)}
                onClick={() => setBodyNote((b) => (b.includes(z) ? b.filter((x) => x !== z) : [...b, z]))}
                className={`${chip} ${bodyNote.includes(z) ? on : idle}`}>{z}</button>
            ))}
          </div>
          <button type="button" className={primary} onClick={() => setStep(2)}>Name it</button>
        </>
      )}

      {step === 2 && (
        <>
          <p className={body}>One word for your state. Pick one, or type your own.</p>
          <input className={field} value={word} onChange={(e) => setWord(e.target.value)} placeholder="Type a word" aria-label="Your word" />
          <Verdict text={word} onPick={setWord} />
          <FamilyPicker value={word} onPick={setWord} />
          <button type="button" className={primary} disabled={!ok}
            onClick={() => { setWord(word.trim().toLowerCase().replace(/^(i am|i'm|i feel|feeling)\s+/, "")); setStep(3); save((l) => ({ ...l, unhooked: l.unhooked + 1 })); }}>
            That fits
          </button>
        </>
      )}

      {step === 3 && (
        <>
          <p className={body}>
            You named <b>{word.toLowerCase()}</b>{bodyNote.length ? ` and noticed it in your ${bodyNote.join(", ")}` : ""}. There is no single right answer here, because people differ. Others that often fit this moment: <b>{s.fits.join(", ")}</b>.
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

export function WordLab() {
  const [mode, setMode] = useState("sort");
  const [lab, save, authenticated] = useLab();
  const props = { lab, save, authenticated };
  const View = { sort: SortMode, unhook: UnhookMode, neighbors: NeighborsMode, words: WordsMode, mine: MineMode }[mode];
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
