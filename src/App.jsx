import { useRef, useState } from "react";
import ChangeHistory from "./ChangeHistory.jsx";

const MAX_HISTORY = 8;

export default function App() {
  const [count, setCount] = useState(0);
  const [history, setHistory] = useState([]);
  const nextChangeId = useRef(0);

  function applyChange(label, nextCount) {
    if (nextCount === count) return;
    const change = { id: nextChangeId.current++, label, from: count, to: nextCount };
    setHistory((changes) => [change, ...changes].slice(0, MAX_HISTORY));
    setCount(nextCount);
  }

  function undoLastChange() {
    const [latest] = history;
    if (!latest) return;
    setCount(latest.from);
    setHistory((changes) => changes.slice(1));
  }

  function increaseCount() {
    applyChange("Increase", count + 1);
  }

  function decreaseCount() {
    applyChange("Decrease", count - 1);
  }

  function resetCount() {
    applyChange("Reset", 0);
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
          <button className="button secondary" onClick={decreaseCount}>− Decrease</button>
          <button className="button primary" onClick={increaseCount}>+ Increase</button>
        </div>
        <button className="button reset" onClick={resetCount}>Reset counter</button>
        <p className="status">
          {count === 0 ? "Your counter is ready." : count > 0 ? "You're counting up!" : "Your counter is below zero."}
        </p>
        <ChangeHistory changes={history} onUndo={undoLastChange} />
      </section>
      <footer>Built with React + Vite · Learning project</footer>
    </main>
  );
}
