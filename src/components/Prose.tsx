import { Fragment, type ReactNode } from "react";

import { Media } from "@/components/Media";
import { ProseGallery, Zoomable } from "@/components/ProseZoom";
import type { Media as MediaType } from "@/content/types";
import { mediaInfo, posterFor } from "@/lib/media";

/**
 * Renders the small set of formatting marks documented in `posts.ts`.
 *
 * Deliberately tiny — there's no markdown library here, so there's nothing to
 * break, and nothing unexpected can end up on the page.
 */
export function Prose({ text, className = "" }: { text: string; className?: string }) {
  // Every still picture in the text, in order, so a click can open it full screen.
  const pictures: MediaType[] = [];
  for (const line of text.split("\n")) {
    const match = line.trim().match(IMAGE_LINE);
    if (match && !isVideoSrc(match[2]) && !pictures.some((p) => p.src === match[2])) {
      pictures.push({ src: match[2], alt: match[1] });
    }
  }
  const indexOf = (src: string) => pictures.findIndex((p) => p.src === src);

  return (
    <ProseGallery items={pictures}>
      <div className={`prose ${className}`}>{renderBlocks(text, indexOf)}</div>
    </ProseGallery>
  );
}

const IMAGE_LINE = /^!\[([^\]]*)\]\(([^)]+)\)$/;

const isVideoSrc = (src: string) => /\.(mp4|webm)$/i.test(src);

/** Wraps a still picture so clicking it opens the full-screen viewer. */
function zoom(node: ReactNode, src: string, alt: string, indexOf: (src: string) => number) {
  const index = indexOf(src);
  if (isVideoSrc(src) || index < 0) return node;
  return (
    <Zoomable index={index} label={alt}>
      {node}
    </Zoomable>
  );
}

function renderBlocks(text: string, indexOf: (src: string) => number): ReactNode[] {
  const blocks = text.trim().split(/\n{2,}/);

  return blocks.map((raw, i) => {
    const block = raw.trim();
    const lines = block.split("\n").map((l) => l.trim());
    const key = `b${i}`;

    if (/^-{3,}$/.test(block)) return <hr key={key} />;

    if (block.startsWith("## ")) return <h2 key={key}>{inline(block.slice(3))}</h2>;
    if (block.startsWith("### ")) return <h3 key={key}>{inline(block.slice(4))}</h3>;

    // Several picture lines with no blank line between them sit side by side.
    if (lines.length > 1 && lines.every((l) => IMAGE_LINE.test(l))) {
      return (
        <div key={key} className="prose-row" style={{ gridTemplateColumns: `repeat(${lines.length}, minmax(0, 1fr))` }}>
          {lines.map((l, j) => {
            const [, alt, src] = l.match(IMAGE_LINE)!;
            const isVideo = /\.(mp4|webm)$/i.test(src);
            return (
              <figure key={j}>
                {zoom(
                  <Media
                    media={{ src, alt, poster: isVideo ? posterFor(src) : undefined }}
                    sizes={`(max-width: 900px) ${Math.round(100 / lines.length)}vw, ${Math.round(820 / lines.length)}px`}
                    fit="cover"
                    autoPlay={isVideo}
                    controls={isVideo}
                  />,
                  src,
                  alt,
                  indexOf
                )}
                {alt && <figcaption>{alt}</figcaption>}
              </figure>
            );
          })}
        </div>
      );
    }

    const image = block.match(IMAGE_LINE);
    if (image) {
      const src = image[2];
      const isVideo = /\.(mp4|webm)$/i.test(src);
      // A tall (portrait) picture or clip is narrowed and centred so it fits on screen.
      const { aspect } = mediaInfo({ src, alt: image[1], poster: isVideo ? posterFor(src) : undefined });
      const tall = aspect < 1 ? { maxWidth: `min(100%, calc(80vh * ${aspect}))`, marginInline: "auto" } : undefined;
      return (
        <figure key={key} style={tall}>
          {zoom(
            <Media
              media={{ src, alt: image[1], poster: isVideo ? posterFor(src) : undefined }}
              sizes="(max-width: 900px) 100vw, 820px"
              fit="cover"
              autoPlay={isVideo}
              controls={isVideo}
            />,
            src,
            image[1],
            indexOf
          )}
          {image[1] && <figcaption>{image[1]}</figcaption>}
        </figure>
      );
    }

    if (lines.every((l) => l.startsWith("> "))) {
      return <blockquote key={key}>{inline(lines.map((l) => l.slice(2)).join(" "))}</blockquote>;
    }

    if (lines.every((l) => l.startsWith("- "))) {
      return (
        <ul key={key}>
          {lines.map((l, j) => (
            <li key={j}>{inline(l.slice(2))}</li>
          ))}
        </ul>
      );
    }

    return <p key={key}>{inline(block.replace(/\n/g, " "))}</p>;
  });
}

/** **bold**, *italic* and [links](https://…) inside a line of text. */
function inline(text: string): ReactNode {
  const pattern = /(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g;
  const parts = text.split(pattern).filter((p) => p !== "");

  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith("*") && part.endsWith("*")) {
      return <em key={i}>{part.slice(1, -1)}</em>;
    }
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      const external = /^https?:\/\//.test(link[2]);
      return (
        <a
          key={i}
          href={link[2]}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {link[1]}
        </a>
      );
    }
    return <Fragment key={i}>{part}</Fragment>;
  });
}
