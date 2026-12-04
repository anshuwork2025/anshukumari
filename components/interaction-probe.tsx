"use client";

import { useEffect, useState } from "react";

type TraceRow = { type: string; target: string };

function targetName(target: EventTarget | null) {
  if (!(target instanceof Element)) return "no element";
  const button = target.closest("button");
  if (button) {
    const label = button.getAttribute("aria-label") || button.textContent?.trim() || "button";
    return `${label} (${button.className || "button"})`;
  }
  return `${target.tagName.toLowerCase()}${target.className && typeof target.className === "string" ? `.${target.className.split(" ").filter(Boolean).join(".")}` : ""}`;
}

function pageState() {
  const popped = document.querySelectorAll(".bubble-popped").length;
  const photos = Array.from(document.querySelectorAll<HTMLImageElement>(".photo-stack img.is-active"))
    .map((image) => image.getAttribute("src")?.split("/").pop() || "active photo");
  return `Bubbles popped: ${popped}/21 · Active photo: ${photos.join(", ") || "none on this page"}`;
}

export function InteractionProbe() {
  const [enabled, setEnabled] = useState(false);
  const [rows, setRows] = useState<TraceRow[]>([]);
  const [state, setState] = useState("Waiting for page…");

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("touchcheck") !== "1") return;
    setEnabled(true);
    setState(pageState());

    const trace = (event: Event) => {
      const name = event.type === "pointerdown" || event.type === "pointerup"
        ? `${event.type}${(event as PointerEvent).pointerType ? ` · ${(event as PointerEvent).pointerType}` : ""}`
        : event.type;
      setRows((current) => [...current, { type: name, target: targetName(event.target) }].slice(-5));
      window.setTimeout(() => setState(pageState()), 100);
    };

    const types = ["pointerdown", "pointerup", "touchstart", "touchend", "click"];
    types.forEach((type) => document.addEventListener(type, trace, true));
    const observer = new MutationObserver(() => setState(pageState()));
    observer.observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ["class"] });

    return () => {
      types.forEach((type) => document.removeEventListener(type, trace, true));
      observer.disconnect();
    };
  }, []);

  if (!enabled) return null;

  return (
    <aside aria-live="polite" style={{ position: "fixed", zIndex: 2147483647, right: 10, bottom: "max(10px, env(safe-area-inset-bottom))", left: 10, maxWidth: 460, marginInline: "auto", padding: "10px 12px", border: "1px solid #8da6bd", borderRadius: 12, background: "rgba(20, 31, 44, .94)", boxShadow: "0 4px 18px rgba(0,0,0,.28)", color: "#fff", font: "12px/1.4 system-ui, sans-serif", pointerEvents: "none" }}>
      <strong>Touch trace is on</strong>
      <div>{state}</div>
      <div style={{ marginTop: 5, color: "#d7e3ef" }}>
        {rows.length ? rows.map((row, index) => <div key={`${index}-${row.type}`}>{row.type} → {row.target}</div>) : "Tap a bubble, Refill, or a photo arrow on the phone."}
      </div>
    </aside>
  );
}
