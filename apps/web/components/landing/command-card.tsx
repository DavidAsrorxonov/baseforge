import { CopyButton } from "./copy-button";
export const command = "npx @baseforge/create@latest";
export function CommandCard() {
  return (
    <div className="command">
      <span aria-hidden>$</span>
      <code>{command}</code>
      <CopyButton label="Copy command" text={command} />
    </div>
  );
}
