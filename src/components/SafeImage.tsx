import { ImgHTMLAttributes, useState } from "react";

const PLACEHOLDER =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 80"><rect width="120" height="80" fill="#e5e7eb"/><path d="M30 56l18-22 14 16 10-12 18 18z" fill="#9ca3af"/><circle cx="42" cy="26" r="6" fill="#9ca3af"/></svg>`
  );

type Props = ImgHTMLAttributes<HTMLImageElement> & {
  /** Hide the image completely if it fails to load (e.g. marquee logos). */
  hideOnError?: boolean;
};

/**
 * <img> with sensible defaults for remote images:
 * lazy loading, no referrer (avoids hotlink blocking) and a fallback on error.
 */
export default function SafeImage({ hideOnError, onError, alt, ...rest }: Props) {
  const [failed, setFailed] = useState(false);

  if (failed && hideOnError) return null;

  return (
    <img
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      alt={alt ?? ""}
      {...rest}
      src={failed ? PLACEHOLDER : rest.src}
      onError={e => {
        if (!failed) setFailed(true);
        onError?.(e);
      }}
    />
  );
}