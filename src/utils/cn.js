/**
 * Join class names conditionally.
 * Falsy values (false, null, undefined, '') are skipped, so callers can
 * write: cn('btn', isActive && 'btn-active', className)
 *
 * @param {...(string|false|null|undefined)} classes
 * @returns {string}
 */
export function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}

export default cn;
