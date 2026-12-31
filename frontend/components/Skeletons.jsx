import React from "react";

const Line = ({ className }) => (
  <div className={`skeleton rounded-full ${className}`} />
);

export const CardSkeleton = ({ className = "" }) => (
  <div aria-hidden="true" className={className}>
    <div className="skeleton w-full aspect-square rounded-2xl mb-4" />
    <Line className="h-5 w-3/4 mb-3" />
    <Line className="h-3 w-full mb-2" />
    <Line className="h-3 w-2/3 mb-5" />
    <Line className="h-6 w-1/3" />
  </div>
);

export const MenuSkeleton = () => (
  <div role="status">
    <span className="sr-only">Завантаження...</span>
    <div
      aria-hidden="true"
      className="container flex gap-3 py-5 overflow-hidden"
    >
      {[260, 110, 180, 90, 110, 90, 160, 180].map((width, i) => (
        <div
          key={i}
          style={{ width }}
          className="skeleton shrink-0 h-11 rounded-full"
        />
      ))}
    </div>
    <div className="container pt-8 pb-24">
      <Line className="h-8 w-[260px] mb-7" />
      <div className="grid grid-cols-4 gap-5 lg:grid-cols-3 sm:grid-cols-2 sm:gap-3">
        {Array.from({ length: 12 }, (_, i) => (
          <CardSkeleton key={i} />
        ))}
      </div>
    </div>
  </div>
);
