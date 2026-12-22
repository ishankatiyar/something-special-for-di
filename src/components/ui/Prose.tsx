import { Fragment } from "react";

interface Props {
  text: string;
  className?: string;
  paragraphClassName?: string;
}

/**
 * Renders multi-line text from the content file:
 * blank lines become paragraphs, single line breaks are kept.
 */
export function Prose({ text, className, paragraphClassName = "mb-4 last:mb-0" }: Props) {
  const paragraphs = text
    .trim()
    .split(/\n\s*\n/)
    .map((p) => p.split("\n"));

  return (
    <div className={className}>
      {paragraphs.map((lines, i) => (
        <p key={i} className={paragraphClassName}>
          {lines.map((line, j) => (
            <Fragment key={j}>
              {j > 0 && <br />}
              {line}
            </Fragment>
          ))}
        </p>
      ))}
    </div>
  );
}

/** Splits text into paragraphs (used where each paragraph animates on its own). */
export function toParagraphs(text: string) {
  return text.trim().split(/\n\s*\n/);
}
