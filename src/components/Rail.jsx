import { useRef } from 'react';

/** Netflix-style shelf: title, prev/next buttons and a scroll-snapping row. */
export default function Rail({ title, note, children, extra }) {
  const ref = useRef(null);
  const go = (d) => ref.current && ref.current.scrollBy({ left: d * 340, behavior: 'smooth' });
  return (
    <>
      <div className="wrap row">
        <h3>{title}{note && <span className="note"> · {note}</span>}</h3>
        <div className="arr">
          {extra}
          <button type="button" aria-label={`Previous in ${title}`} onClick={() => go(-1)}>‹</button>
          <button type="button" aria-label={`Next in ${title}`} onClick={() => go(1)}>›</button>
        </div>
      </div>
      <div className="rail" ref={ref} tabIndex={-1}>{children}</div>
    </>
  );
}
