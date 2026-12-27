import { useEffect, useRef, useState } from "react";

export const CopyButton = ({ text, label }: { text: string; label: string }) => {
  const [state, setState] = useState<"idle" | "done" | "failed">("idle");
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setState("done");
    } catch {
      setState("failed");
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState("idle"), 2500);
  };

  return (
    <button type="button" onClick={copy} className="text-link cursor-pointer whitespace-nowrap" aria-live="polite">
      {state === "done" ? "Copied" : state === "failed" ? "Open it and select the text" : label}
    </button>
  );
};

export default CopyButton;
