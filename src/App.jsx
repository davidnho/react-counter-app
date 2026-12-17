import { useEffect, useEffectEvent, useState } from "react";

const INCREASE_KEYS = ["ArrowUp", "ArrowRight"];
const DECREASE_KEYS = ["ArrowDown", "ArrowLeft"];

function isTypingTarget(target) {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))
  );
}

export default function App() {
  const [count, setCount] = useState(0);

  function increaseCount() {
    setCount((currentCount) => currentCount + 1);
  }

  function decreaseCount() {
    setCount((currentCount) => currentCount - 1);
  }

  function resetCount() {
    setCount(0);
  }

  const handleShortcut = useEffectEvent((event) => {
    if (event.altKey || event.ctrlKey || event.metaKey || isTypingTarget(event.target)) return;

    if (INCREASE_KEYS.includes(event.key)) {
      event.preventDefault();
      increaseCount();
    } else if (DECREASE_KEYS.includes(event.key)) {
      event.preventDefault();
      decreaseCount();
    } else if (event.key.toLowerCase() === "r" && !event.repeat) {
      resetCount();
    }
  });

  useEffect(() => {
    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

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
        <p className="shortcut-hint">
          Shortcuts: <kbd aria-label="Arrow up">↑</kbd> <kbd aria-label="Arrow right">→</kbd> increase ·{" "}
          <kbd aria-label="Arrow down">↓</kbd> <kbd aria-label="Arrow left">←</kbd> decrease · <kbd>R</kbd> reset
        </p>
        <p className="status">
          {count === 0 ? "Your counter is ready." : count > 0 ? "You're counting up!" : "Your counter is below zero."}
        </p>
      </section>
      <footer>Built with React + Vite · Learning project</footer>
    </main>
  );
}
