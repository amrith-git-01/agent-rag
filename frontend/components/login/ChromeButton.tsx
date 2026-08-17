"use client";

import { useCallback, type PointerEvent } from "react";

export function ChromeButton({ children }: { children: string }) {
  const onPointerMove = useCallback(
    (event: PointerEvent<HTMLButtonElement>) => {
      const rect = event.currentTarget.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const y = ((event.clientY - rect.top) / rect.height) * 100;
      event.currentTarget.style.setProperty("--x", `${x}%`);
      event.currentTarget.style.setProperty("--y", `${y}%`);
    },
    [],
  );

  return (
    <button
      type="button"
      className="surface-chrome min-w-[13.5rem] rounded-full px-11 py-4"
      aria-label={children}
      onPointerMove={onPointerMove}
    >
      <span className="relative z-10">{children}</span>
    </button>
  );
}
