import { useState, useEffect, useRef } from "react";

// Extracts numeric part and suffix (e.g. "500+" -> 500, "+")
function parseValue(value) {
  const match = String(value).match(/^([\d,]+)(.*)$/);
  if (!match) return { num: 0, suffix: value };
  return { num: parseInt(match[1].replace(/,/g, ""), 10), suffix: match[2] };
}

export default function AnimatedCounter({ value, duration = 1500 }) {
  const { num, suffix } = parseValue(value);
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started) {
        setStarted(true);
      }
    }, { threshold: 0.3 });
    observer.observe(el);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    let startTime;
    const step = (ts) => {
      if (!startTime) startTime = ts;
      const progress = Math.min((ts - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      setCount(Math.floor(eased * num));
      if (progress < 1) requestAnimationFrame(step);
      else setCount(num);
    };
    requestAnimationFrame(step);
  }, [started, num, duration]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}
