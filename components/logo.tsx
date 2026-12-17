/** The Devella mark (app/icon.svg), for the navigation and the footer. */
export function Logo({ size = 36 }: { size?: number }) {
  // biome-ignore lint/performance/noImgElement: a static SVG; next/image adds nothing here
  return <img src="/icon.svg" alt="" width={size} height={size} />;
}
