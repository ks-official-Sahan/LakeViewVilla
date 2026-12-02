"use client";

// Previous and next for a sideways scroll row, for visitors with a mouse and no trackpad.
export function ScrollButtons({ target, label }: { target: string; label: string }) {
  const go = (dir: number) => {
    const row = document.getElementById(target);
    row?.scrollBy({ left: dir * row.clientWidth * 0.9, behavior: "smooth" });
  };
  return (
    <div className="flex gap-3 max-sm:hidden">
      {([-1, 1] as const).map((dir) => (
        <button
          key={dir}
          type="button"
          className="btn w-12 px-0"
          aria-label={`${dir < 0 ? "Previous" : "Next"} ${label}`}
          onClick={() => go(dir)}
        >
          <svg viewBox="0 0 20 20" className="size-5" aria-hidden="true">
            <path
              d={dir < 0 ? "M12 4l-6 6 6 6" : "M8 4l6 6-6 6"}
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      ))}
    </div>
  );
}
