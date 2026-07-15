import { useState } from "react";

interface CounterProps {
  initial?: number;
  step?: number;
  min?: number;
  max?: number;
}

export function Counter({ initial = 0, step = 1, min, max }: CounterProps) {
  const [count, setCount] = useState(initial);

  const clamp = (value: number): number => {
    let next = value;
    if (typeof min === "number") next = Math.max(min, next);
    if (typeof max === "number") next = Math.min(max, next);
    return next;
  };

  return (
    <div className="counter">
      <button aria-label="decrement" onClick={() => setCount((c) => clamp(c - step))}>
        −
      </button>
      <span aria-label="count" role="status">
        {count}
      </span>
      <button aria-label="increment" onClick={() => setCount((c) => clamp(c + step))}>
        +
      </button>
      <button aria-label="reset" onClick={() => setCount(initial)}>
        Reset
      </button>
    </div>
  );
}
