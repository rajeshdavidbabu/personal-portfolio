import { useState } from "react";
import { Check, Copy } from "lucide-react";

export const CopyPrompt = ({ text }: { text: string }) => {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="overflow-hidden rounded-xl border border-line bg-mist dark:border-d-line dark:bg-d-mist">
      <div className="flex items-center justify-between gap-4 border-b border-line px-4 py-2.5 dark:border-d-line">
        <span className="text-sm font-medium text-text-secondary dark:text-d-text-secondary">Paste into Claude Code or Codex</span>
        <button
          onClick={copy}
          className="inline-flex shrink-0 items-center whitespace-nowrap gap-1.5 rounded-md bg-background px-3 py-1.5 text-sm font-medium shadow-sm ring-1 ring-line transition hover:ring-primary dark:bg-d-background dark:ring-d-line"
        >
          {copied ? <Check size={15} className="text-secondary" /> : <Copy size={15} />}
          {copied ? "Copied" : "Copy prompt"}
        </button>
      </div>
      <pre className="max-h-80 overflow-auto whitespace-pre-wrap px-4 py-4 font-mono text-[13px] leading-relaxed">{text}</pre>
    </div>
  );
};

export default CopyPrompt;
