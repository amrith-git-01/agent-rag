import type { JSX } from "react";

export function WorkingPageIllustration(): JSX.Element {
  return (
    <div className="ill-root" aria-hidden="true">
      <div
        className="ill-sheet surface-flush border border-[var(--pending)]"
        style={{
          left: "8%",
          top: "18%",
          width: "42%",
          height: "64%",
          transform: "rotate(-8deg)",
        }}
      />
      <div
        className="ill-sheet surface-flush border border-[var(--pending)]"
        style={{
          left: "14%",
          top: "14%",
          width: "44%",
          height: "66%",
          transform: "rotate(-4deg)",
        }}
      />
      <div
        className="ill-sheet ill-page surface-raised p-5"
        style={{ left: "28%", top: "10%", width: "52%", height: "72%" }}
      >
        <p className="text-[11px] leading-5 text-[var(--ink)]">
          The lease assigns the unit on 14 May. Subletting needs written
          consent.
        </p>
        <p className="mt-3 text-[11px] leading-5 text-[var(--pending)]">
          Quiet lines stay on the page. They were retrieved and dropped.
        </p>
        <div className="ill-slip surface-raised mt-4 px-3 py-2 text-[11px] leading-5">
          “written consent of the landlord”
        </div>
        <div className="ill-slip surface-raised mt-2 px-3 py-2 text-[11px] leading-5">
          “14 May assignment”
        </div>
        <div className="ill-slip surface-raised mt-2 px-3 py-2 text-[11px] leading-5">
          “unit 4B”
        </div>
        <div className="ill-stamp surface-inset mt-5 inline-block rounded-md px-3 py-1 text-[11px] tracking-wide text-[var(--insufficient)]">
          insufficient
        </div>
      </div>
    </div>
  );
}
