"use client";

import Image from "next/image";
import React, { useMemo, useState } from "react";
import defaultImage1 from "../../../public/person1.png";
import defaultImage2 from "../../../public/person2.png";
import defaultImage3 from "../../../public/person3.png";
import defaultImage4 from "../../../public/person4.png";

const Carousel = () => {
  const slides = useMemo(
    () => [
      {
        id: "creator-1",
        quote:
          "Creators like Jason rely on Setapp to stay\nfocused and move faster, turning complex\nworkflows into simple wins.",
        author: "Jason Staczek",
        image: defaultImage1,
      },
      {
        id: "designer-1",
        quote:
          "Designers use Setapp to cut through busywork\nand spend more time refining ideas that\nactually matter.",
        author: "Emily Carter",
        image: defaultImage2,
      },
      {
        id: "developer-1",
        quote:
          "Developers trust Setapp to streamline their\ntoolset, so they can build, test, and ship\nwithout friction.",
        author: "Mark Reynolds",
        image: defaultImage3,
      },
      {
        id: "writer-1",
        quote:
          "Writers choose Setapp to organize research\nand draft faster, leaving more room for\ncreative thinking.",
        author: "Sophia Nguyen",
        image: defaultImage4,
      },
    ],
    []
  );


  const [activeIndex, setActiveIndex] = useState(0);
  const active = slides[activeIndex];

  const goPrev = () =>
    setActiveIndex((i) => (i - 1 + slides.length) % slides.length);
  const goNext = () => setActiveIndex((i) => (i + 1) % slides.length);

  return (
    <section className="w-full">
      <div className="mx-auto w-full max-w-8xl px-4 md:px-10">
        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-(--sticker-pink)">
          <div className="relative grid min-h-105 grid-cols-1 md:min-h-130 md:grid-cols-2">
            <div className="relative z-10 flex flex-col justify-between p-8 md:p-12">
              <div>
                <p className="max-w-xl whitespace-pre-line text-lg leading-relaxed text-white md:text-xl">
                  {active.quote}
                </p>
                <p className="mt-5 text-xs tracking-wide text-white/70">
                  {active.author}
                </p>
              </div>

              <button
                type="button"
                aria-label="Play"
                className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-white text-black"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </button>
            </div>

            <div className="relative">
              <Image
                src={active.image}
                alt="Carousel slide"
                fill
                priority
                className="object-cover object-center"
              />
              <div className="pointer-events-none absolute inset-0 bg-linear-to-l from-transparent to-black/10" />
            </div>

            <div className="absolute right-4 top-4 z-20 flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous slide"
                onClick={goPrev}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/0 text-white/70 hover:bg-white/10 hover:text-white"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M15 18l-6-6 6-6" />
                </svg>
              </button>
              <button
                type="button"
                aria-label="Next slide"
                onClick={goNext}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/0 text-white/70 hover:bg-white/10 hover:text-white"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center gap-3 py-6">
          {slides.map((slide, i) => {
            const isActive = i === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                aria-label={`Go to slide ${i + 1}`}
                onClick={() => setActiveIndex(i)}
                className={`h-2.5 w-2.5 rounded-full ${isActive ? "bg-white" : "bg-white/30"
                  }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Carousel;