"use client";

import { motion } from "motion/react";
import type { CSSProperties } from "react";

import { Media } from "@/components/Media";
import type { Figure, WorkSet } from "@/content/types";
import { mediaInfo } from "@/lib/media";

/**
 * A project shown as labelled groups (Character Design, Storyboard…) rather
 * than one grid. Every picture on a row is the same height: each takes a share
 * of the row's width that matches its own shape, so nothing is cropped.
 */

/** Rows of tall pictures are capped so they never grow taller than the screen. */
function rowCap(row: Figure[]) {
  const tallest = Math.min(...row.map((m) => mediaInfo(m).aspect));
  return tallest < 0.9 && row.length <= 3 ? 78 : 46;
}

function Row({
  row,
  start,
  open,
}: {
  row: Figure[];
  start: number;
  open: (index: number) => void;
}) {
  const total = row.reduce((sum, m) => sum + mediaInfo(m).aspect, 0);
  const cap = rowCap(row);

  return (
    <div
      className="mx-auto flex flex-col gap-6 sm:flex-row sm:gap-4 lg:gap-6"
      style={{ width: `min(100%, ${(total * cap).toFixed(2)}vh)` }}
    >
      {row.map((media, i) => (
        <motion.figure
          key={media.src}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: i * 0.06 }}
          className="min-w-0 sm:[flex:var(--share)_1_0%]"
          style={{ "--share": mediaInfo(media).aspect } as CSSProperties}
        >
          <button
            onClick={() => open(start + i)}
            aria-label={`Open ${media.alt}`}
            className="group block w-full cursor-zoom-in"
          >
            <div className="relative overflow-hidden bg-[#2a251f]/[0.05]">
              <Media
                media={media}
                sizes={`(max-width: 640px) 100vw, ${Math.ceil(100 / row.length)}vw`}
                autoPlayInView
                className="w-full transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035]"
              />
            </div>
          </button>
          {media.caption && (
            <figcaption className="mt-3 text-[13px] leading-snug text-[#57503f]">{media.caption}</figcaption>
          )}
        </motion.figure>
      ))}
    </div>
  );
}

export function ProjectSets({ sets, open }: { sets: WorkSet[]; open: (index: number) => void }) {
  // Where each row's first picture sits in the full list, for the lightbox.
  const starts: number[][][] = [];
  sets.reduce((count, set, s) => {
    starts[s] = [];
    return set.chapters.reduce((n, chapter, c) => {
      starts[s][c] = [];
      return chapter.rows.reduce((m, row, r) => {
        starts[s][c][r] = m;
        return m + row.length;
      }, n);
    }, count);
  }, 0);

  return (
    <div className="px-5 pb-8 sm:px-8 lg:px-10">
      {sets.map((set, s) => (
        <section
          key={s}
          className="mx-auto my-10 max-w-[110rem] rounded-sm bg-[#2a251f]/[0.04] px-5 py-12 sm:px-8 lg:my-14 lg:px-12 lg:py-16"
        >
          {(set.title || set.text) && (
            <div className="mb-12 max-w-[44rem] lg:mb-16">
              {set.title && (
                <h2 className="text-[clamp(1.8rem,3.6vw,3rem)] font-semibold leading-none tracking-[-0.04em] text-[#2a251f]">
                  {set.title}
                </h2>
              )}
              {set.text && (
                <p className={`${set.title ? "mt-5" : ""} text-[18px] leading-relaxed text-[#3d372c]`}>{set.text}</p>
              )}
            </div>
          )}

          {set.chapters.map((chapter, c) => (
            <div key={c} className="mb-14 last:mb-0 lg:mb-20">
              <div className="mb-6 lg:mb-8">
                <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#b4472e]">
                  {String(c + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 text-[clamp(1.4rem,2.4vw,2rem)] font-semibold leading-tight tracking-[-0.03em] text-[#2a251f]">
                  {chapter.heading}
                </h3>
                {chapter.text && (
                  <p className="mt-3 max-w-2xl text-[16px] leading-relaxed text-[#57503f]">{chapter.text}</p>
                )}
              </div>

              <div className="flex flex-col gap-8 lg:gap-10">
                {chapter.rows.map((row, r) => (
                  <Row key={r} row={row} start={starts[s][c][r]} open={open} />
                ))}
              </div>
            </div>
          ))}
        </section>
      ))}
    </div>
  );
}
