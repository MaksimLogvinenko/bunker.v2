"use client";
import React from "react";
import { HiArrowLeft, HiArrowRight } from "react-icons/hi";

const arrow =
  "absolute z-10 top-1/2 -translate-y-1/2 flex items-center justify-center w-12 h-12 rounded-full bg-dark/90 border border-white/20 text-2xl duration-200 hover:bg-primary hover:text-dark disabled:opacity-0 disabled:pointer-events-none md:hidden";

// Горизонтальна стрічка: на телефоні гортаємо пальцем, на комп'ютері стрілками
const Carousel = ({ label, children }) => {
  const ref = React.useRef(null);
  const [edge, setEdge] = React.useState({ start: true, end: true });

  React.useEffect(() => {
    const el = ref.current;
    const update = () =>
      setEdge({
        start: el.scrollLeft < 8,
        end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8,
      });
    update();
    el.addEventListener("scroll", update, { passive: true });
    const resize = new ResizeObserver(update);
    resize.observe(el);
    return () => {
      el.removeEventListener("scroll", update);
      resize.disconnect();
    };
  }, [children]);

  const move = (direction) => {
    const step = ref.current.firstElementChild.offsetWidth + 20;
    ref.current.scrollBy({ left: direction * step * 2, behavior: "smooth" });
  };

  return (
    <div className="relative">
      <button
        type="button"
        aria-label={`${label}: назад`}
        disabled={edge.start}
        onClick={() => move(-1)}
        className={`${arrow} left-5`}
      >
        <HiArrowLeft />
      </button>
      <ul
        ref={ref}
        tabIndex={0}
        aria-label={label}
        className="no-scrollbar carousel flex gap-5 overflow-x-auto overflow-y-hidden snap-x snap-mandatory"
      >
        {children}
      </ul>
      <button
        type="button"
        aria-label={`${label}: далі`}
        disabled={edge.end}
        onClick={() => move(1)}
        className={`${arrow} right-5`}
      >
        <HiArrowRight />
      </button>
    </div>
  );
};

export default Carousel;
