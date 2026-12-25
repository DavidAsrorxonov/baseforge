import { createHighlighterCore } from "shiki/core";
import { createJavaScriptRegexEngine } from "shiki/engine/javascript";
import { Terminal, FileCode } from "lucide-react";
import { CopyButton } from "../landing/copy-button";

const highlight = createHighlighterCore({
  engine: createJavaScriptRegexEngine(),
  langs: [
    import("shiki/langs/shellscript.mjs"),
    import("shiki/langs/dotenv.mjs"),
    import("shiki/langs/tsx.mjs"),
    import("shiki/langs/typescript.mjs"),
    import("shiki/langs/prisma.mjs"),
  ],
  themes: [
    {
      name: "forge",
      type: "dark",
      colors: {
        "editor.background": "#111111",
        "editor.foreground": "#dddddd",
      },
      settings: [
        {
          scope: [
            "keyword",
            "entity.name.function",
            "support.function",
            "storage",
            "variable.other.assignment",
          ],
          settings: { foreground: "#f5b757" },
        },
        { scope: ["string", "constant"], settings: { foreground: "#eee0c8" } },
        { scope: "comment", settings: { foreground: "#999999" } },
      ],
    },
  ],
});

export async function CodeBlock({
  children,
  language = "bash",
}: {
  children: string;
  language?: string;
}) {
  const shell = language === "bash";
  const Icon = shell ? Terminal : FileCode;
  const lines = (await highlight).codeToTokens(children, {
    lang: language === "txt" ? "text" : language,
    theme: "forge",
  }).tokens;
  return (
    <div className="snippet min-w-0 max-w-full">
      <div className="flex items-center gap-2 border-b px-4 py-1 font-mono text-xs">
        <Icon size={14} />
        {shell ? "Terminal" : language === "txt" ? "Project files" : language}
        <div className="ml-auto">
          <CopyButton text={children} />
        </div>
      </div>
      <pre
        className="overflow-x-auto p-4 text-xs sm:text-sm leading-6"
        tabIndex={0}
      >
        <code>
          {lines.map((line, i) => (
            <span className="block min-h-6" key={i}>
              {line.map((token) => (
                <span key={token.offset} style={{ color: token.color }}>
                  {token.content}
                </span>
              ))}
            </span>
          ))}
        </code>
      </pre>
    </div>
  );
}
