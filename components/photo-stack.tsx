"use client";

import { useEffect, useRef, useState, type MouseEvent, type PointerEvent, type TouchEvent } from "react";

export function PhotoStack({ photos, label }: { photos: { src: string; alt: string }[]; label: string }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStart = useRef<{ x: number; startedOnButton: boolean } | null>(null);
  const lastTouchActivation = useRef(0);
  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => setActive((current) => (current + 1) % photos.length), 4600);
    return () => window.clearInterval(timer);
  }, [paused, photos.length]);
  function move(step: number) { setActive((current) => (current + step + photos.length) % photos.length); }
  function handleTouchStart(event: TouchEvent<HTMLDivElement>) {
    const x = event.changedTouches[0]?.clientX;
    touchStart.current = x === undefined ? null : { x, startedOnButton: (event.target as Element).closest("button") !== null };
  }
  function handleTouchEnd(event: TouchEvent<HTMLDivElement>) {
    const start = touchStart.current;
    const endX = event.changedTouches[0]?.clientX;
    touchStart.current = null;
    if (!start || start.startedOnButton || endX === undefined) return;
    const distance = endX - start.x;
    if (Math.abs(distance) >= 48) move(distance < 0 ? 1 : -1);
  }
  function activateTouch(event: PointerEvent<HTMLButtonElement>, step: number) {
    if (event.pointerType !== "touch" || !event.isPrimary) return;
    lastTouchActivation.current = performance.now();
    move(step);
  }
  function activateClick(event: MouseEvent<HTMLButtonElement>, step: number) {
    if (lastTouchActivation.current > 0 && event.detail > 0 && performance.now() - lastTouchActivation.current < 800) return;
    move(step);
  }
  return <div className="photo-stack" aria-label={label || "Photo gallery"} onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false); }}>
    {photos.map((photo, index) => <img key={photo.src} src={photo.src} alt={index === active ? photo.alt : ""} aria-hidden={index !== active} className={index === active ? "is-active" : index === (active + 1) % photos.length ? "is-next" : "is-rest"} />)}
    <div className={`photo-stack-controls${label ? "" : " photo-stack-controls-unlabeled"}`}>{label && <span>{label}</span>}<div><button type="button" onPointerUp={(event) => activateTouch(event, -1)} onClick={(event) => activateClick(event, -1)} aria-label="Previous photo">←</button><button type="button" onPointerUp={(event) => activateTouch(event, 1)} onClick={(event) => activateClick(event, 1)} aria-label="Next photo">→</button></div></div>
  </div>;
}
