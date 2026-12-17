import { useState } from "react";

const STEP_OPTIONS = [1, 5, 10];

export default function App() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);

  function increaseCount() {
    setCount((currentCount) => currentCount + step);
  }

  function decreaseCount() {
    setCount((currentCount) => currentCount - step);
  }

  function resetCount() {
    setCount(0);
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
        <fieldset className="step-picker">
          <legend>Step size</legend>
          <div className="step-options">
            {STEP_OPTIONS.map((option) => (
              <label key={option} className="step-option">
                <input
                  type="radio"
                  name="step"
                  value={option}
                  checked={step === option}
                  onChange={() => setStep(option)}
                />
                <span>{option}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <div className="button-row">
          <button className="button secondary" onClick={decreaseCount}>− Decrease by {step}</button>
          <button className="button primary" onClick={increaseCount}>+ Increase by {step}</button>
        </div>
        <button className="button reset" onClick={resetCount}>Reset counter</button>
        <p className="status">
          {count === 0 ? "Your counter is ready." : count > 0 ? "You're counting up!" : "Your counter is below zero."}
        </p>
      </section>
      <footer>Built with React + Vite · Learning project</footer>
    </main>
  );
}
