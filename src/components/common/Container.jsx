import { cn } from '../../utils/cn.js';

/**
 * Page container: centers content, caps width, and applies fluid
 * horizontal padding that grows with the viewport (mobile-first).
 *
 * @param {string} [className] extra classes merged onto the container
 * @param {React.ReactNode} children
 */
export default function Container({ className, children }) {
  return (
    <div
      className={cn(
        'mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8',
        className,
      )}
    >
      {children}
    </div>
  );
}
