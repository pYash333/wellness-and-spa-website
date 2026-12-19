import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '../../utils/cn.js';

const VARIANTS = {
  primary: {
    base: 'bg-forest-600 text-ivory-50 shadow-lift hover:bg-forest-700',
    badge: 'bg-ivory-50 text-forest-700',
  },
  champagne: {
    base: 'bg-champagne-400 text-forest-950 shadow-lift hover:bg-champagne-300',
    badge: 'bg-forest-950 text-champagne-300',
  },
  light: {
    base: 'bg-ivory-50 text-forest-900 shadow-lift hover:bg-white',
    badge: 'bg-forest-600 text-ivory-50',
  },
  secondary: {
    base: 'bg-white text-forest-800 ring-1 ring-sand-200 hover:bg-ivory-100 hover:ring-sand-300',
    badge: 'bg-forest-600 text-ivory-50',
  },
  outline: {
    base: 'bg-transparent text-forest-800 ring-1 ring-forest-300 hover:bg-forest-600 hover:text-ivory-50 hover:ring-forest-600',
    badge: 'bg-forest-600 text-ivory-50 group-hover:bg-ivory-50 group-hover:text-forest-700',
  },
  outlineLight: {
    base: 'bg-transparent text-ivory-50 ring-1 ring-white/35 hover:bg-ivory-50 hover:text-forest-900 hover:ring-ivory-50',
    badge: 'bg-ivory-50 text-forest-800 group-hover:bg-forest-600 group-hover:text-ivory-50',
  },
  ghost: {
    base: 'bg-transparent text-forest-800 hover:text-champagne-700',
    badge: 'bg-sage-100 text-forest-700 group-hover:bg-forest-600 group-hover:text-ivory-50',
  },
};

/** Padding differs when the circular badge occupies the leading edge. */
const SIZES = {
  sm: { plain: 'px-5 py-2.5 text-xs', iconned: 'py-1.5 pr-5 pl-1.5 text-xs', badge: 'h-8 w-8', glyph: 'h-3.5 w-3.5' },
  md: { plain: 'px-7 py-3.5 text-sm', iconned: 'py-1.5 pr-6 pl-1.5 text-sm', badge: 'h-10 w-10', glyph: 'h-4 w-4' },
  lg: { plain: 'px-8 py-4 text-sm', iconned: 'py-2 pr-7 pl-2 text-sm', badge: 'h-11 w-11', glyph: 'h-4.5 w-4.5' },
};

const BASE_CLASSES =
  'group relative isolate inline-flex cursor-pointer items-center justify-center overflow-hidden rounded-full text-center font-bold tracking-[0.01em] transition-all duration-400 disabled:pointer-events-none disabled:opacity-50';

/**
 * Primary site button. Renders a React Router `<Link>` when `to` is set,
 * an `<a>` when `href` is set, otherwise a `<button>`.
 *
 * Set `icon` to lead with the circular badge used across the site; pass a
 * Lucide component to swap the default arrow glyph.
 *
 * @param {'primary'|'champagne'|'light'|'secondary'|'outline'|'outlineLight'|'ghost'} [variant='primary']
 * @param {'sm'|'md'|'lg'} [size='md']
 * @param {boolean|React.ElementType} [icon=false] leading circular badge
 * @param {string} [to] route path, renders a router Link
 * @param {string} [href] url, renders an anchor
 * @param {'button'|'submit'|'reset'} [type='button']
 */
export default function Button({
  variant = 'primary',
  size = 'md',
  icon = false,
  to,
  href,
  type = 'button',
  className,
  children,
  ...props
}) {
  const style = VARIANTS[variant] ?? VARIANTS.primary;
  const sizing = SIZES[size] ?? SIZES.md;
  const Glyph = typeof icon === 'function' || typeof icon === 'object' ? icon : ArrowUpRight;

  const classes = cn(
    BASE_CLASSES,
    style.base,
    icon ? `gap-3 ${sizing.iconned}` : `gap-2.5 ${sizing.plain}`,
    className,
  );

  const content = (
    <>
      {icon ? (
        <span
          aria-hidden="true"
          className={cn(
            'flex shrink-0 items-center justify-center rounded-full transition-all duration-400 group-hover:rotate-45',
            style.badge,
            sizing.badge,
          )}
        >
          <Glyph className={sizing.glyph} strokeWidth={2.2} />
        </span>
      ) : null}
      <span className="relative inline-flex items-center justify-center gap-2.5">{children}</span>
      {/* Light sweeps across the face on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 -left-full -z-10 w-1/2 -skew-x-12 bg-white/18 transition-transform duration-700 ease-out group-hover:translate-x-[320%]"
      />
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {content}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {content}
      </a>
    );
  }
  return (
    <button type={type} className={classes} {...props}>
      {content}
    </button>
  );
}
