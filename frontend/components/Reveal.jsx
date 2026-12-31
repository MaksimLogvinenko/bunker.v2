"use client";
import React from "react";

// Поява блоку при прокрутці (як AOS, але без бібліотеки).
// effect: up | left | right | zoom, delay у мілісекундах.
// Ховаємо лише те, що нижче екрана і вже після запуску JS,
// тому без JS і для пошуковиків сторінка видна повністю.
let observer;
const callbacks = new WeakMap();

const watch = (el, show) => {
  observer ??= new IntersectionObserver(
    (entries) =>
      entries.forEach(({ isIntersecting, boundingClientRect, target }) => {
        // те, що вже прокрутили повз, теж показуємо
        if (isIntersecting || boundingClientRect.top < 0) {
          callbacks.get(target)?.forEach((show) => show());
          callbacks.delete(target);
          observer.unobserve(target);
        }
      }),
    { threshold: 0.1 },
  );
  // Картки стрічки показуємо разом з нею, щоб при гортанні не було порожнечі
  const target = el.closest(".carousel") ?? el;
  if (!callbacks.has(target)) callbacks.set(target, new Set());
  callbacks.get(target).add(show);
  observer.observe(target);
  return () => {
    const shows = callbacks.get(target);
    shows?.delete(show);
    if (shows?.size) return;
    callbacks.delete(target);
    observer.unobserve(target);
  };
};

const Reveal = ({
  as: Tag = "div",
  effect = "up",
  delay = 0,
  className = "",
  style,
  children,
  ...rest
}) => {
  const ref = React.useRef(null);
  const [state, setState] = React.useState("");

  React.useEffect(() => {
    const el = ref.current;
    if (
      matchMedia("(prefers-reduced-motion: reduce)").matches ||
      el.getBoundingClientRect().top < window.innerHeight
    ) {
      return;
    }
    setState("reveal-wait");
    return watch(el, () => setState("reveal-done"));
  }, []);

  return (
    <Tag
      ref={ref}
      className={`${className} ${state && `reveal-${effect} ${state}`}`}
      style={{ ...style, "--delay": `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  );
};

export default Reveal;
