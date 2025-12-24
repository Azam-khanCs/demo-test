import React from "react";

import ProjectLogo from '../../../public/setapp.svg'
import Image from "next/image";

const stickers = [
  {
    id: "work-with-pics",
    label: "WORK\nWITH\nPICS",
    className:
      "bg-[var(--sticker-peach)] text-[var(--sticker-ink)] rotate-[-12deg]",
    style: { top: "12%", left: "4%" },
  },
  {
    id: "security",
    label: "STAY\nSECURE",
    className:
      "bg-[var(--sticker-mint)] text-[var(--sticker-ink)] rotate-[14deg]",
    style: { top: "56%", left: "3%" },
  },
  {
    id: "boost-teamwork",
    label: "BOOST\nTEAMWORK",
    className:
      "bg-[var(--sticker-blue)] text-[var(--sticker-ink)] rotate-[-6deg]",
    style: { top: "44%", left: "12%" },
  },
  {
    id: "plan-day",
    label: "PLAN\nYOUR\nDAY",
    className:
      "bg-[var(--sticker-sky)] text-[var(--sticker-ink)] rotate-[9deg]",
    style: { top: "18%", right: "9%" },
  },
  {
    id: "fix-wifi",
    label: "FIX WIFI",
    className:
      "bg-[var(--sticker-sand)] text-[var(--sticker-ink)] rotate-[12deg]",
    style: { top: "9%", right: "3%" },
  },
  {
    id: "manage-mac",
    label: "MANAGE\nYOUR MAC",
    className:
      "bg-[var(--sticker-pink)] text-[var(--sticker-ink)] rotate-[-8deg]",
    style: { top: "52%", right: "6%" },
  },
  {
    id: "code-easier",
    label: "CODE\nEASIER",
    className:
      "bg-[var(--sticker-peach)] text-[var(--sticker-ink)] rotate-[8deg]",
    style: { top: "71%", right: "8%" },
  },
];

function BrandBadge() {
  return (
    <div className="mx-auto mb-10 flex h-20 w-20 p-3 items-center justify-center rounded-2xl bg-black/70">
      <Image src={ProjectLogo} alt="Setapp Logo" className="h-full w-full" />
    </div>
  );
}

function Sticker({ label, className, style }) {
  return (
    <div
      className={`pointer-events-none absolute hidden select-none whitespace-pre text-center text-xs font-extrabold tracking-wide md:block ${className} rounded-2xl px-5 py-4`}
      style={style}
    >
      {label}
    </div>
  );
}

const HeroSection = () => {
  return (
    <section className="w-full">
      <div className="w-full max-w-8xl mx-auto">
        <div className="relative mx-auto flex min-h-155 w-full items-center justify-center overflow-hidden bg-background">
          {stickers.map((sticker) => (
            <Sticker
              key={sticker.id}
              label={sticker.label}
              className={sticker.className}
              style={sticker.style}
            />
          ))}

          <div className="pointer-events-none absolute left-[6%] top-[28%] hidden h-24 w-24 rounded-full border-2 border-white/80 md:block">
            <div className="absolute inset-2 rounded-full border border-white/50" />
            <div className="absolute inset-0 flex items-center justify-center text-[10px] font-black tracking-widest text-white/90">
              VPN · AD BLOCKER
            </div>
          </div>

          <div className="pointer-events-none absolute right-[4%] top-[34%] hidden h-28 w-28 rounded-full bg-white/90 md:block">
            <div className="absolute inset-2 rounded-full border border-(--sticker-ink)/60" />
            <div className="absolute inset-0 flex items-center justify-center text-[10px] font-black tracking-widest text-(--sticker-ink)">
              CONQUER · THE · TO DO
            </div>
          </div>

          <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center px-6 text-center">
            <BrandBadge />

            <h1 className="text-balance text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl">
              Dozens of apps.
              <br />
              One subscription.
            </h1>

            <div className="mt-4 text-5xl font-semibold tracking-tight text-white sm:text-6xl">
              $9.99
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <button className="pointer-events-auto rounded-md bg-white px-5 py-3 text-sm font-medium text-black">
                Try free for 7 days
              </button>
              <button
                aria-label="Continue with Apple"
                className="pointer-events-auto flex h-11 w-11 items-center justify-center rounded-md bg-white text-lg font-black text-black"
              >
                
              </button>
              <button
                aria-label="Continue with Google"
                className="pointer-events-auto flex h-11 w-11 items-center justify-center rounded-md bg-white text-base font-black text-black"
              >
                G
              </button>
            </div>

            <p className="mt-8 max-w-md text-sm leading-relaxed text-white/70">
              Power up your workflow with Setapp, a smart way to get apps.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;