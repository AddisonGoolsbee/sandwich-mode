import { useEffect, useState } from "react";

const CURVE = 3;

const posToFreq = (p) => 100 * Math.pow(p / 100, CURVE);
const freqToPos = (f) => 100 * Math.pow(f / 100, 1 / CURVE);

export function Popup() {
  const [pos, setPos] = useState(null);

  useEffect(() => {
    chrome.storage.local.get({ sandwichFrequency: 10 }, ({ sandwichFrequency }) => {
      setPos(freqToPos(sandwichFrequency));
    });
  }, []);

  function handleChange(e) {
    const newPos = Number(e.target.value);
    setPos(newPos);
    chrome.storage.local.set({ sandwichFrequency: posToFreq(newPos) });
  }

  return (
    <div className="pt-4 pb-2 px-4 w-64">
      <div className="flex justify-center">
        <img src="sandwich.webp" alt="Sandwich" className="w-full" />
      </div>
      <div className="flex justify-between mt-4">
        <label htmlFor="freq" className="font-medium">
          Frequency:
        </label>
        <span className="tabular-nums">
          {pos === null ? "" : `${Number(posToFreq(pos).toPrecision(2))}%`}
        </span>
      </div>
      <div className="flex">
        <input
          id="freq"
          type="range"
          min="0"
          max="100"
          step="1"
          value={pos ?? 0}
          disabled={pos === null}
          onChange={handleChange}
          className="w-full"
        />
      </div>
      <div className="text-center text-[0.5rem] text-gray-500 mt-2">
        an{" "}
        <a
          className="underline text-blue-300"
          target="_blank"
          href="https://addisongoolsbee.com"
        >
          Addison Goolsbee
        </a>{" "}
        production
      </div>
    </div>
  );
}
