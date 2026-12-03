'use client';
import { useRef, useState } from 'react';
import Plant, { type Provider } from './Plant';

const families: { provider: Provider; name: string; lines: [string, string] }[] = [
  { provider: 'codex', name: 'Codex', lines: ['Cool ceramic. Rounded leaves.', 'A fresh, quietly curious nature.'] },
  { provider: 'claude', name: 'Claude Code', lines: ['Warm terracotta. Expressive branches.', 'A little wild, in the best way.'] },
];

/** Two cards side by side on desktop; on phones a swipeable row with dots, so it never widens the page. */
export default function Families() {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  function onScroll() {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setActive(max > 0 ? Math.round((el.scrollLeft / max) * (families.length - 1)) : 0);
  }

  function show(index: number) {
    const el = track.current;
    const cards = el?.children;
    if (!el || !cards?.[index]) return;
    const first = cards[0] as HTMLElement;
    const target = cards[index] as HTMLElement;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollTo({ left: target.offsetLeft - first.offsetLeft, behavior: reduce ? 'auto' : 'smooth' });
  }

  return <>
    <div className="family-grid" ref={track} onScroll={onScroll}>
      {families.map(({ provider, name, lines }) => <article key={provider} className={`family ${provider}-family`}>
        <Plant provider={provider}/>
        <div><h3>{name}</h3><p>{lines[0]}<br/>{' '}{lines[1]}</p></div>
      </article>)}
    </div>
    <div className="family-dots" role="group" aria-label="Plant families">
      {families.map(({ provider, name }, i) => <button key={provider} type="button" aria-label={`Show ${name}`}
        aria-current={active === i ? 'true' : undefined} onClick={() => show(i)}><span/></button>)}
    </div>
  </>;
}
