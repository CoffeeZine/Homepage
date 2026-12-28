"use client";

import React, { useEffect, useState } from "react";
import { ANNOUNCEMENTS } from "../../data/storeData";
import { ChevronIcon, CloseIcon } from "./Icons";

const AnnouncementBar = () => {
  const [index, setIndex] = useState(0);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, []);

  if (dismissed) return null;

  return (
    <div className="bg-store-forest text-white text-xs sm:text-sm py-2 px-4 relative z-40">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() =>
            setIndex((prev) => (prev - 1 + ANNOUNCEMENTS.length) % ANNOUNCEMENTS.length)
          }
          aria-label="Previous announcement"
          className="p-1 text-white/80 hover:text-white transition-colors"
        >
          <ChevronIcon direction="left" className="w-3.5 h-3.5" />
        </button>

        <p className="text-center font-medium tracking-wide truncate">
          {ANNOUNCEMENTS[index]}
        </p>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length)}
            aria-label="Next announcement"
            className="p-1 text-white/80 hover:text-white transition-colors"
          >
            <ChevronIcon direction="right" className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setDismissed(true)}
            aria-label="Dismiss announcement"
            className="p-1 text-white/70 hover:text-white transition-colors ml-1"
          >
            <CloseIcon className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AnnouncementBar;
