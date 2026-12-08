import { useEffect, useRef, useState } from "react";

const STOPS = [0, 0.01, 0.02, 0.05, 0.1, 0.2, 0.5, 1, 2, 5, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
const LAST = STOPS.length - 1;

function freqToPos(f) {
  const i = STOPS.findLastIndex((s) => s <= f);
  if (i === LAST) return LAST;
  return i + (f - STOPS[i]) / (STOPS[i + 1] - STOPS[i]);
}

const format = (f) => String(Number(f.toPrecision(4)));

export function Popup() {
  const [freq, setFreq] = useState(null);
  const [draft, setDraft] = useState(null);
  const cancelled = useRef(false);

  useEffect(() => {
    chrome.storage.local.get({ sandwichFrequency: 10 }, ({ sandwichFrequency }) => {
      setFreq(sandwichFrequency);
    });
  }, []);

  function save(f) {
    setFreq(f);
    chrome.storage.local.set({ sandwichFrequency: f });
  }

  function commitDraft() {
    const f = parseFloat(draft);
    if (!cancelled.current && !Number.isNaN(f)) save(Math.min(100, Math.max(0, f)));
    cancelled.current = false;
    setDraft(null);
  }

  function handleKey(e) {
    if (e.key === "Enter") e.currentTarget.blur();
    if (e.key === "Escape") {
      cancelled.current = true;
      e.currentTarget.blur();
    }
  }

  if (freq === null) return <div className="w-60 h-56" />;

  const pos = freqToPos(freq);

  return (
    <div className="w-60 px-5 pt-5 pb-3 flex flex-col gap-4">
      <img src="sandwich.webp" alt="" className="w-40 mx-auto" />
      <div className="flex flex-col gap-2.5">
        <div className="flex items-baseline justify-between">
          <label htmlFor="freq" className="text-xs uppercase tracking-wider text-neutral-500">
            Frequency
          </label>
          <div className="flex items-baseline text-lg font-medium tabular-nums">
            <input
              aria-label="Frequency percent"
              className="percent"
              inputMode="decimal"
              size={Math.max(1, (draft ?? format(freq)).length)}
              value={draft ?? format(freq)}
              onChange={(e) => setDraft(e.target.value)}
              onFocus={(e) => e.target.select()}
              onBlur={commitDraft}
              onKeyDown={handleKey}
            />
            <span className="text-neutral-400">%</span>
          </div>
        </div>
        <input
          id="freq"
          type="range"
          min="0"
          max={LAST}
          step="any"
          value={pos}
          style={{ "--fill": `${(pos / LAST) * 100}%` }}
          onChange={(e) => save(STOPS[Math.round(Number(e.target.value))])}
          onKeyDown={(e) => {
            const delta = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
            if (!delta) return;
            e.preventDefault();
            const i = delta > 0 ? Math.floor(pos) + 1 : Math.ceil(pos) - 1;
            save(STOPS[Math.min(LAST, Math.max(0, i))]);
          }}
        />
      </div>
      <a
        className="text-[0.625rem] text-center text-neutral-400 hover:text-neutral-600"
        target="_blank"
        href="https://addisongoolsbee.com"
      >
        by Addison Goolsbee
      </a>
    </div>
  );
}
