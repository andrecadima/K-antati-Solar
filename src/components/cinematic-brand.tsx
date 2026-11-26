/** Render the official artwork unchanged; the SVG compositor keys its white matte.
 * Core brand pixels stay opaque and keep their original RGB values. */
function BrandArtwork({
  id,
  part,
}: {
  id: string;
  part: "mark" | "word" | "lockup";
}) {
  const box =
    part === "mark"
      ? "145 10 555 497"
      : part === "word"
        ? "9 535 826 105"
        : "9 10 826 630";
  const matrix = (channel: number) =>
    [0, 1, 2]
      .map(() => [0, 1, 2, 3, 4].map((i) => (i === channel ? 1 : 0)).join(" "))
      .join(" ") + " 0 0 0 1 0";
  return (
    <svg
      viewBox={box}
      aria-hidden="true"
      focusable="false"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <filter
          id={id}
          x="0"
          y="0"
          width="100%"
          height="100%"
          colorInterpolationFilters="sRGB"
        >
          <feColorMatrix in="SourceGraphic" values={matrix(0)} result="red" />
          <feColorMatrix in="SourceGraphic" values={matrix(1)} result="green" />
          <feColorMatrix in="SourceGraphic" values={matrix(2)} result="blue" />
          <feBlend in="red" in2="green" mode="darken" result="rg" />
          <feBlend in="rg" in2="blue" mode="darken" result="minimum" />
          <feColorMatrix
            in="minimum"
            values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 -7.142857 0 0 0 7"
            result="matte"
          />
          <feMorphology
            in="SourceGraphic"
            operator="erode"
            radius="1.2"
            result="bleed"
          />
          <feComposite in="bleed" in2="matte" operator="in" result="edge" />
          <feMorphology
            in="matte"
            operator="erode"
            radius="1.2"
            result="core"
          />
          <feComposite
            in="SourceGraphic"
            in2="core"
            operator="in"
            result="originalCore"
          />
          <feMerge>
            <feMergeNode in="edge" />
            <feMergeNode in="originalCore" />
          </feMerge>
        </filter>
      </defs>
      <image
        href="/brand/lockup.png"
        width="845"
        height="649"
        filter={"url(#" + id + ")"}
      />
    </svg>
  );
}
export function BrandFirma({
  id,
  labelled = true,
  priority = false,
}: {
  id: string;
  labelled?: boolean;
  priority?: boolean;
}) {
  return (
    <span
      className="cx-brand cx-brand--firma"
      role={labelled ? "img" : undefined}
      aria-label={labelled ? "K’antati Solar" : undefined}
    >
      {priority && (
        <link
          rel="preload"
          as="image"
          href="/brand/lockup.png"
          fetchPriority="high"
        />
      )}
      <span className="cx-brand-mark">
        <BrandArtwork id={id + "-mark"} part="mark" />
      </span>
      <span className="cx-brand-word">
        <BrandArtwork id={id + "-word"} part="word" />
      </span>
    </span>
  );
}
export function BrandLockup({
  id,
  alt = "K’antati Solar",
}: {
  id: string;
  alt?: string;
}) {
  return (
    <span className="cx-brand-lockup" role="img" aria-label={alt}>
      <BrandArtwork id={id + "-lockup"} part="lockup" />
    </span>
  );
}
