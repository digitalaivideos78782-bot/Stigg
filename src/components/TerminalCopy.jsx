import CopyButton from "./CopyButton.jsx";
const TERMINAL_COMMAND = "npx @stigg/terminal";
export default function TerminalCopy({ variant = "hero" }) {
  const footer = variant === "footer";
  return (
    <div className={footer ? "cta-terminal" : "hero-terminal"} role="group" aria-label="Install Stigg terminal">
      <code className={footer ? undefined : "hero-terminal-command"}>
        <span className={footer ? "cta-terminal-prompt" : "hero-terminal-prompt"} aria-hidden="true">$</span>
        {footer ? " " : null}
        <span className={footer ? undefined : "hero-terminal-command-text"}>npx @stigg/terminal</span>
      </code>
      <CopyButton value={TERMINAL_COMMAND} className={footer ? "cta-copy-button" : "hero-copy-button"}
        iconOnly={!footer} label="Copy" copiedLabel="Copied!" ariaLabel="Copy terminal command" />
    </div>
  );
}