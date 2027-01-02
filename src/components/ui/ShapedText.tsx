"use client";

import { Fragment, useEffect, useRef, useState } from "react";

/**
 * Wraps text so that each line is shorter than the one above and the last line keeps at least two
 * words. Where the words cannot do both, the shorter-than-above rule wins; where they can do
 * neither, the browser wraps as usual. Type shrinks a little (to 91% at most) where that is what it
 * takes to meet both. On phones, where shaping would leave much white space, the text runs through:
 * the browser fills each line. Renders inside the block element that sets the width.
 * Words in brackets get `asideClassName`.
 */
export function ShapedText({ text, maxLines, asideClassName }: { text: string; maxLines: number; asideClassName?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  // Indexes of the words that start a new line, as "3,7".
  const [breaks, setBreaks] = useState("");

  useEffect(() => {
    const box = ref.current!.parentElement!;
    const context = document.createElement("canvas").getContext("2d")!;

    const shape = () => {
      const style = getComputedStyle(box);
      const width = box.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
      if (width <= 0) return;
      context.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
      const text = ref.current!;
      text.style.fontSize = "";
      const words = [...text.querySelectorAll("span")].map((word) => word.getBoundingClientRect().width);
      const space = context.measureText(" ").width;
      const phone = window.innerWidth < 768;
      // At a smaller size the same words have proportionally more room.
      const fits = SCALES.map((scale) => ({ scale, ...findBreaks(words, space, width / scale, maxLines) }));
      let fit = fits.find((f) => f.clean) ?? fits.find((f) => f.starts) ?? fits[0];
      if (phone && fit.starts && !isFull(words, space, width, fit.scale, fit.starts)) {
        fit = { scale: 1, starts: undefined, clean: false };
      }
      text.style.fontSize = fit.scale === 1 ? "" : `${fit.scale}em`;
      setBreaks(fit.starts?.join() ?? "");
    };

    const observer = new ResizeObserver(shape);
    observer.observe(box);
    document.fonts.addEventListener("loadingdone", shape);
    return () => {
      observer.disconnect();
      document.fonts.removeEventListener("loadingdone", shape);
    };
  }, [text, maxLines]);

  const starts = breaks.split(",").map(Number);
  let depth = 0;

  return (
    <span ref={ref}>
      {text.split(" ").map((word, i) => {
        if (word.startsWith("(")) depth++;
        const aside = depth > 0;
        if (word.includes(")")) depth--;
        return (
          <Fragment key={i}>
            {i > 0 && (breaks && starts.includes(i) ? <br /> : " ")}
            <span className={aside ? asideClassName : undefined}>{word}</span>
          </Fragment>
        );
      })}
    </span>
  );
}

const SCALES = [1, 0.97, 0.94, 0.91];

/** Whether these breaks take no extra line and fill at least 80% of every line but the last. */
function isFull(words: number[], space: number, width: number, scale: number, starts: number[]) {
  let lines = 1;
  let length = -space;
  for (const word of words) {
    length += space + word;
    if (length > width) [lines, length] = [lines + 1, word];
  }
  return (
    starts.length < lines &&
    starts.every((end, i) => {
      const line = words.slice(starts[i - 1] ?? 0, end);
      return line.reduce((sum, word) => sum + word + space, -space) * scale >= width * 0.8;
    })
  );
}

/**
 * The best break points: a last line of two words or more first, then the fewest lines, then the
 * most even ones. Every line is at least a pixel shorter than the one above. `starts` is missing when
 * no breaks do that; `clean` says the last line also has two words or more.
 */
function findBreaks(words: number[], space: number, width: number, maxLines: number) {
  let best: number[] | undefined;
  let bestScore = Infinity;

  const walk = (start: number, above: number, starts: number[], slack: number) => {
    let length = -space;
    for (let end = start; end < words.length; end++) {
      length += space + words[end];
      if (length > width - 1 || length > above - 1) return;
      const total = slack + (width - length) ** 2;
      if (end === words.length - 1) {
        const orphan = starts.length > 0 && end === start;
        // The last line's slack is not counted: it is meant to be short.
        const score = (orphan ? 1e12 : 0) + starts.length * 1e9 + slack;
        if (score < bestScore) [best, bestScore] = [starts, score];
      } else if (starts.length + 1 < maxLines) {
        walk(end + 1, length, [...starts, end + 1], total);
      }
    }
  };

  walk(0, Infinity, [], 0);
  return { starts: best, clean: bestScore < 1e12 };
}
