/**
 * @file VideoPlayer.jsx
 * Inline video player for section content.  Displays immediately but does not
 * autoplay — the student must click to start.  Supports SRT subtitle files via
 * an HTML5 <track> element (Chrome and Firefox accept SRT directly; for widest
 * compatibility convert to WebVTT if needed).
 *
 * Video and subtitle files are served from /video/ (i.e. public/video/).
 * If the requested video cannot be loaded (e.g. the file has not yet been
 * recorded), the player automatically falls back to placeholder.mpg.
 *
 * Note on browser support: modern browsers (Chrome, Edge, Firefox) do not play
 * native MPEG-1/2 (.mpg/.mpeg).  If placeholder.mpg is truly MPEG-1/2 encoded
 * it will not play.  Re-encode it as MP4 (H.264) for universal support.
 * If it is actually an MP4 file with a .mpg extension, it will play fine because
 * the <source> element here carries no type attribute, so the browser reads the
 * actual container format rather than relying on the extension.
 */

import { useState, useEffect } from 'react';

const PLACEHOLDER = '/video/placeholder.mpg';

/**
 * @param {Object}      props
 * @param {string}      props.src         - Filename inside /public/video/ (e.g. "intro.mp4")
 * @param {string}      [props.subtitles] - SRT filename inside /public/video/ (e.g. "intro.srt")
 * @param {string}      [props.title]     - Optional caption displayed above the player
 */
export default function VideoPlayer({ src, subtitles, title }) {
  const [activeSrc, setActiveSrc]    = useState(src ? `/video/${src}` : PLACEHOLDER);
  const [usingFallback, setFallback] = useState(false);

  // Reset whenever the requested source changes (e.g. navigating between modules).
  useEffect(() => {
    setActiveSrc(src ? `/video/${src}` : PLACEHOLDER);
    setFallback(false);
  }, [src]);

  if (!src) return null;

  // The error event fires on <source> when a file cannot be fetched or decoded,
  // not on <video> — so the handler must be wired to the source element.
  const handleError = () => {
    if (!usingFallback) {
      setFallback(true);
      setActiveSrc(PLACEHOLDER);
    }
  };

  return (
    <div className="rounded-xl overflow-hidden border border-slate-200 bg-slate-900 shadow-sm">
      {title && (
        <p className="px-4 py-2.5 text-sm font-semibold text-slate-200 bg-slate-800 border-b border-slate-700">
          {title}
        </p>
      )}
      {/* key forces a DOM remount — and a reload — whenever activeSrc changes */}
      <video
        key={activeSrc}
        controls
        preload="metadata"
        className="w-full block"
        style={{ maxHeight: '400px' }}
      >
        {/*
          No type attribute: lets the browser inspect the actual file container
          rather than guessing from the extension. This is important for the
          placeholder, whose extension may not match its real encoding.
        */}
        <source src={activeSrc} onError={handleError} />
        {subtitles && !usingFallback && (
          <track
            kind="subtitles"
            src={`/video/${subtitles}`}
            srcLang="en"
            label="English"
            default
          />
        )}
        Your browser does not support video playback.
      </video>
    </div>
  );
}
