import { cn } from '../../utils/cn.js';

/**
 * Text set around a circle, the badge that rings the philosophy play button.
 *
 * The ring is static (not rotating) and the repeated text is sized with
 * `textLength` to fill the path circumference exactly (2π × r37 ≈ 232.5),
 * so each repeat sits perfectly centred at the top and bottom of the ring
 * with the separator dots evenly spaced, no squeezed or drifting glyphs.
 *
 * The text is decorative duplication of a nearby label, so it is hidden from
 * assistive technology.
 *
 * @param {string} text repeated around the ring; a separator is added between passes
 * @param {number} [repeat=2] how many times the text goes round
 * @param {string} [className] sizing for the outer square, e.g. 'h-32 w-32'
 */
export default function CircularText({ text, repeat = 2, className, pathId = 'circular-text-path' }) {
  const ring = Array.from({ length: repeat }, () => `${text} • `).join('');

  return (
    <span aria-hidden="true" className={cn('pointer-events-none block', className)}>
      <svg viewBox="0 0 100 100" className="h-full w-full">
        <defs>
          <path id={pathId} d="M 50,50 m -37,0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" fill="none" />
        </defs>
        <text
          className="font-sans"
          fill="currentColor"
          fontSize="8.8"
          fontWeight="700"
          letterSpacing="2"
        >
          <textPath href={`#${pathId}`} startOffset="0%" textLength="232.5" lengthAdjust="spacingAndGlyphs">
            {ring}
          </textPath>
        </text>
      </svg>
    </span>
  );
}
