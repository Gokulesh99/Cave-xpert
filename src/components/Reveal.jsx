import { useInView } from '../hooks/useInView';

/**
 * Reveal — wraps children in a scroll-triggered fade+slide animation.
 *
 * Props:
 *   delay    {number}  – extra CSS delay in seconds (stagger siblings)
 *   y        {number}  – starting translateY offset in px (default 36)
 *   duration {number}  – animation duration in seconds (default 0.85)
 *   className {string} – extra class names
 */
export default function Reveal({
  children,
  delay = 0,
  y = 36,
  duration = 0.85,
  className = '',
  style = {},
}) {
  const [ref, inView] = useInView(0.12);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : `translateY(${y}px)`,
        transition: `opacity ${duration}s ease ${delay}s, transform ${duration}s ease ${delay}s`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}
