import { useEffect, useRef, useState } from "react";
export default function CopyButton({ value, label = "Copy", copiedLabel = "Copied!", className = "", iconOnly = false, ariaLabel = "Copy to clipboard" }) {
  const fallbackRef = useRef(null);
  const resetTimer = useRef(null);
  const [state, setState] = useState("idle");
  useEffect(() => () => window.clearTimeout(resetTimer.current), []);
  async function handleCopy() {
    try {
      if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(value);
      else {
        const field = fallbackRef.current;
        if (!field) throw new Error("Clipboard fallback unavailable");
        field.focus(); field.select(); field.setSelectionRange(0, field.value.length);
        if (!document.execCommand("copy")) throw new Error("Clipboard copy failed");
      }
      setState("copied");
    } catch { setState("failed"); }
    window.clearTimeout(resetTimer.current);
    resetTimer.current = window.setTimeout(() => setState("idle"), 2000);
  }
  const buttonText = state === "copied" ? copiedLabel : state === "failed" ? "Copy failed" : label;
  return (
    <>
      <button type="button" className={className + (state === "copied" ? " is-copied" : "")} onClick={handleCopy}
        aria-label={state === "copied" ? "Copied to clipboard" : ariaLabel} title={buttonText}>
        {iconOnly ? (state === "copied" ?
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 4 4L19 6" /></svg> :
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="8" y="8" width="13" height="13" rx="2" /><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3" /></svg>
        ) : buttonText}
        {iconOnly && <span className="hero-copy-text">{buttonText}</span>}
      </button>
      <textarea ref={fallbackRef} className="clipboard-fallback" value={value} readOnly tabIndex={-1} aria-hidden="true" />
      <span className="sr-only" aria-live="polite">{state === "copied" ? "Copied to clipboard" : state === "failed" ? "Copy failed" : ""}</span>
    </>
  );
}