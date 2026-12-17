import { useState } from "react";

function parseLimit(value) {
  if (value.trim() === "") return null;
  const number = Number(value);
  return Number.isFinite(number) ? number : null;
}

function clampToLimits(value, min, max) {
  if (min !== null && value < min) return min;
  if (max !== null && value > max) return max;
  return value;
}

export default function App() {
  const [count, setCount] = useState(0);
  const [minInput, setMinInput] = useState("");
  const [maxInput, setMaxInput] = useState("");

  const parsedMin = parseLimit(minInput);
  const parsedMax = parseLimit(maxInput);
  const limitsInvalid = parsedMin !== null && parsedMax !== null && parsedMin > parsedMax;
  const minLimit = limitsInvalid ? null : parsedMin;
  const maxLimit = limitsInvalid ? null : parsedMax;
  const atMin = minLimit !== null && count <= minLimit;
  const atMax = maxLimit !== null && count >= maxLimit;

  function updateLimits(nextMinInput, nextMaxInput) {
    setMinInput(nextMinInput);
    setMaxInput(nextMaxInput);
    const nextMin = parseLimit(nextMinInput);
    const nextMax = parseLimit(nextMaxInput);
    if (nextMin !== null && nextMax !== null && nextMin > nextMax) return;
    setCount((currentCount) => clampToLimits(currentCount, nextMin, nextMax));
  }

  function increaseCount() {
    setCount((currentCount) => clampToLimits(currentCount + 1, minLimit, maxLimit));
  }

  function decreaseCount() {
    setCount((currentCount) => clampToLimits(currentCount - 1, minLimit, maxLimit));
  }

  function resetCount() {
    setCount(clampToLimits(0, minLimit, maxLimit));
  }

  return (
    <main className="page">
      <section className="counter-card">
        <p className="eyebrow">REACT BEGINNER PROJECT 01</p>
        <h1>Counter App</h1>
        <p className="subtitle">
          A simple app to practice React state and click events.
        </p>
        <div className="counter-display" aria-live="polite">{count}</div>
        <div className="button-row">
          <button className="button secondary" onClick={decreaseCount} disabled={atMin}>− Decrease</button>
          <button className="button primary" onClick={increaseCount} disabled={atMax}>+ Increase</button>
        </div>
        <button className="button reset" onClick={resetCount}>Reset counter</button>
        <fieldset className="limits">
          <legend>Limits (optional)</legend>
          <div className="limits-row">
            <label className="limit-field">
              <span>Min</span>
              <input
                type="number"
                inputMode="numeric"
                placeholder="None"
                value={minInput}
                aria-invalid={limitsInvalid}
                aria-describedby={limitsInvalid ? "limits-error" : undefined}
                onChange={(event) => updateLimits(event.target.value, maxInput)}
              />
            </label>
            <label className="limit-field">
              <span>Max</span>
              <input
                type="number"
                inputMode="numeric"
                placeholder="None"
                value={maxInput}
                aria-invalid={limitsInvalid}
                aria-describedby={limitsInvalid ? "limits-error" : undefined}
                onChange={(event) => updateLimits(minInput, event.target.value)}
              />
            </label>
          </div>
          {limitsInvalid && (
            <p id="limits-error" className="limits-error" role="alert">
              Min can&apos;t be greater than max. Limits are paused until fixed.
            </p>
          )}
        </fieldset>
        <p className="status">
          {count === 0 ? "Your counter is ready." : count > 0 ? "You're counting up!" : "Your counter is below zero."}
        </p>
      </section>
      <footer>Built with React + Vite · Learning project</footer>
    </main>
  );
}
