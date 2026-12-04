"use client";

import { useRef, useState, type MouseEvent, type PointerEvent } from "react";

const bubbles = Array.from({ length: 21 }, (_, id) => ({
  id,
  shift: [0, 3, -2, 1, -3, 2, 0][id % 7],
  hue: [0, 8, -8, 15, -5, 4, 0][id % 7],
}));
const surprises = ["✦", "✧", "♡", "✳", "★", "⋆", "✿", "✦"];
function playPop(special: boolean) {
  try {
    const audio = new window.AudioContext();
    const now = audio.currentTime;
    const tone = (frequency: number, start: number, duration: number, volume: number, type: OscillatorType = "sine") => {
      const oscillator = audio.createOscillator();
      const gain = audio.createGain();
      oscillator.type = type;
      oscillator.frequency.setValueAtTime(frequency, now + start);
      oscillator.frequency.exponentialRampToValueAtTime(Math.max(40, frequency * 0.48), now + start + duration);
      gain.gain.setValueAtTime(0.001, now + start);
      gain.gain.linearRampToValueAtTime(volume, now + start + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.001, now + start + duration);
      oscillator.connect(gain);
      gain.connect(audio.destination);
      oscillator.start(now + start);
      oscillator.stop(now + start + duration + 0.02);
    };
    tone(special ? 880 : 620, 0, 0.075, 0.13);
    tone(special ? 1175 : 920, 0.025, 0.11, 0.055, "triangle");
    if (special) {
      tone(1046, 0.07, 0.23, 0.07);
      tone(1318, 0.15, 0.26, 0.06);
      tone(1568, 0.24, 0.32, 0.045);
    }
    window.setTimeout(() => { void audio.close(); }, 1000);
  } catch {
    // Popping remains available when a browser blocks audio.
  }
}

export function StressGame() {
  const [popped, setPopped] = useState<number[]>([]);
  const [bursts, setBursts] = useState<{ id: number; symbol: string; special: boolean }[]>([]);
  const poppedIds = useRef(new Set<number>());
  const lastTouchActivation = useRef(0);

  function popBubble(id: number) {
    if (poppedIds.current.has(id)) return;
    const nextCount = poppedIds.current.size + 1;
    const special = nextCount % 10 === 0;
    const burst = { id, symbol: special ? "★" : surprises[Math.floor(Math.random() * surprises.length)], special };
    poppedIds.current.add(id);
    setPopped(Array.from(poppedIds.current));
    setBursts((current) => [...current, burst]);
    playPop(special);
    window.setTimeout(() => setBursts((current) => current.filter((item) => item.id !== id)), 1100);
  }

  function refill() {
    poppedIds.current.clear();
    setPopped([]);
    setBursts([]);
  }

  function activateTouch(event: PointerEvent<HTMLButtonElement>, activate: () => void) {
    if (event.pointerType !== "touch" || !event.isPrimary) return;
    lastTouchActivation.current = performance.now();
    activate();
  }

  function activateClick(event: MouseEvent<HTMLButtonElement>, activate: () => void) {
    if (lastTouchActivation.current > 0 && event.detail > 0 && performance.now() - lastTouchActivation.current < 800) return;
    activate();
  }

  return (
    <section className="reset-card" aria-labelledby="reset-title">
      <div className="reset-card-heading">
        <div>
          <h2 id="reset-title">A tiny tension releaser <span aria-hidden="true">✧</span></h2>
          <p>A little pop of joy, just because.</p>
        </div>
        <button className="refill-button" type="button" onPointerUp={(event) => activateTouch(event, refill)} onClick={(event) => activateClick(event, refill)} aria-label="Refill the bubble wrap">Refill ↻</button>
      </div>
      <div className="bubble-stage">
        <div className="bubble-sheet" aria-label="Bubble popping game">
          <div className="bubble-sheet-glow" aria-hidden="true" />
          <div className="bubble-grid">
            {bubbles.map((bubble) => {
              const isPopped = popped.includes(bubble.id);
              const burst = bursts.find((item) => item.id === bubble.id);
              return (
                <div className="bubble-cell" key={bubble.id} style={{ transform: `translateY(${bubble.shift}px)` }}>
                  {isPopped ? (
                    <span className="bubble-popped" aria-label={`Bubble ${bubble.id + 1}, popped`} />
                  ) : (
                    <button className="bubble-wrap-button" type="button" aria-label={`Pop bubble ${bubble.id + 1}`} onPointerUp={(event) => activateTouch(event, () => popBubble(bubble.id))} onClick={(event) => activateClick(event, () => popBubble(bubble.id))} style={{ filter: `hue-rotate(${bubble.hue}deg)` }}>
                      <span className="bubble-highlight" aria-hidden="true" />
                      <span className="bubble-glint" aria-hidden="true" />
                      <span className="bubble-rim" aria-hidden="true" />
                    </button>
                  )}
                  {burst && <span className={`bubble-burst ${burst.special ? "is-special" : ""}`} aria-hidden="true" key={burst.id}>{burst.symbol}</span>}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
