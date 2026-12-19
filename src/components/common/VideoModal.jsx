import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

/**
 * Accessible video dialog used by the philosophy play button.
 * Closes on Escape and backdrop click, locks page scroll while open and
 * moves focus to the close button. The video is a dummy placeholder , 
 * swap `src` for a real brand film when one is available.
 *
 * @param {boolean} open
 * @param {() => void} onClose
 * @param {string} title dialog heading
 * @param {string} [description] supporting line under the heading
 * @param {string} src video file URL (mp4)
 * @param {string} [poster] poster image URL
 */
export default function VideoModal({ open, onClose, title, description, src, poster }) {
  const closeRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    closeRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
      <button
        type="button"
        aria-label="Close video"
        onClick={onClose}
        className="absolute inset-0 cursor-default bg-forest-950/85 backdrop-blur-sm"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="video-modal-title"
        className="animate-rise relative w-full max-w-4xl overflow-hidden rounded-[1.75rem] bg-forest-950 shadow-2xl ring-1 ring-white/15"
      >
        <div className="flex items-start justify-between gap-4 p-5 sm:p-6">
          <div>
            <p className="text-[0.7rem] font-bold tracking-[0.28em] text-champagne-300 uppercase">
              Demo video
            </p>
            <h2 id="video-modal-title" className="mt-1.5 font-display text-2xl font-semibold tracking-[-0.02em] text-ivory-50 sm:text-3xl">
              {title}
            </h2>
            {description ? <p className="mt-1.5 text-sm text-sage-200">{description}</p> : null}
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close video"
            className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-ivory-50 ring-1 ring-white/25 transition-colors hover:bg-white/10"
          >
            <X aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>

        <div className="aspect-video w-full bg-black">
          <video
            key={src}
            className="h-full w-full object-cover"
            src={src}
            poster={poster}
            controls
            autoPlay
            muted
            playsInline
            preload="metadata"
          >
            Your browser does not support the video tag. The demo video is a blooming flower
            placeholder from MDN’s sample media library.
          </video>
        </div>

        <p className="p-5 text-sm leading-relaxed text-sage-200 sm:px-6">
          This is a dummy placeholder video for layout purposes, replace it with the real Verda
          brand film when available.
        </p>
      </div>
    </div>
  );
}
