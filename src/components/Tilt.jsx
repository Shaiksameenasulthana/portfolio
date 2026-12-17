import { useRef } from 'react';
import useReducedMotion from '../hooks/useReducedMotion';

/** Card that leans toward the cursor (3D tilt). Renders any tag via `as`. */
export default function Tilt({ as: Tag = 'div', className = '', children, ...rest }) {
  const ref = useRef(null);
  const rm = useReducedMotion();
  const move = (e) => {
    if (rm || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty('--ry', ((e.clientX - r.left) / r.width - 0.5) * 14 + 'deg');
    ref.current.style.setProperty('--rx', -((e.clientY - r.top) / r.height - 0.5) * 14 + 'deg');
  };
  const leave = () => {
    if (!ref.current) return;
    ref.current.style.setProperty('--rx', '0deg');
    ref.current.style.setProperty('--ry', '0deg');
  };
  return (
    <Tag ref={ref} className={`tilt ${className}`} onPointerMove={move} onPointerLeave={leave} {...rest}>
      {children}
    </Tag>
  );
}
