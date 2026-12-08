import { useState, useEffect, useRef } from "react";

export default function FadeIn({
  children,
  delay = 0,
  direction = "up",
  className = "",
  mobileDelay = 0, // Separate delay for mobile
  threshold = 0.1, // Configurable threshold
  once = true, // Whether to animate only once
}) {
  const [visible, setVisible] = useState(false);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Check if it's mobile (viewport width < 768px)
    const isMobile = window.innerWidth < 768;
    const actualDelay =
      isMobile && mobileDelay !== undefined ? mobileDelay : delay;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && (!once || !hasAnimated)) {
          setTimeout(() => {
            setVisible(true);
            setHasAnimated(true);
          }, actualDelay);
          if (once) observer.disconnect();
        }
      },
      {
        threshold: threshold,
        // Better mobile performance
        rootMargin: "0px 0px -50px 0px",
      },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [delay, mobileDelay, threshold, once, hasAnimated]);

  // Direction offsets with mobile optimization
  const getOffsets = () => {
    const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
    const baseOffset = isMobile ? "6" : "8"; // Smaller offset on mobile
    const offsets = {
      up: `translate-y-${baseOffset}`,
      down: `-translate-y-${baseOffset}`,
      left: `translate-x-${baseOffset}`,
      right: `-translate-x-${baseOffset}`,
      none: "",
    };
    return offsets[direction] || offsets.up;
  };

  // Responsive opacity and transform classes
  const getVisibilityClasses = () => {
    if (visible) {
      return "opacity-100 translate-y-0 translate-x-0";
    }
    return `opacity-0 ${getOffsets()}`;
  };

  // Mobile-first responsive durations
  const durationClasses = "duration-500 sm:duration-700 ease-out";

  return (
    <div
      ref={ref}
      className={`transition-all ${durationClasses} ${getVisibilityClasses()} ${className}`}
      style={{
        willChange: "opacity, transform",
        // Reduce GPU memory usage on mobile
        transform: "translateZ(0)",
        backfaceVisibility: "hidden",
        WebkitFontSmoothing: "antialiased",
      }}
    >
      {children}
    </div>
  );
}
