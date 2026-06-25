import { useEffect, useRef, useState } from "react";

const phrases = [
  "Transforming raw data into meaningful business insights",
  "Building intelligent data-driven solutions",
  "Creating impactful dashboards and analytics systems",
];

export function Typewriter() {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [del, setDel] = useState(false);
  const ref = useRef<number | null>(null);

  useEffect(() => {
    const current = phrases[i];
    const speed = del ? 30 : 55;
    ref.current = window.setTimeout(() => {
      if (!del) {
        const next = current.slice(0, text.length + 1);
        setText(next);
        if (next === current) {
          window.setTimeout(() => setDel(true), 1400);
        }
      } else {
        const next = current.slice(0, text.length - 1);
        setText(next);
        if (next === "") {
          setDel(false);
          setI((i + 1) % phrases.length);
        }
      }
    }, speed);
    return () => { if (ref.current) window.clearTimeout(ref.current); };
  }, [text, del, i]);

  return (
    <span className="inline-block">
      <span className="text-gradient-primary">{text}</span>
      <span className="animate-blink ml-1 inline-block h-6 w-[2px] translate-y-1 bg-accent" />
    </span>
  );
}
