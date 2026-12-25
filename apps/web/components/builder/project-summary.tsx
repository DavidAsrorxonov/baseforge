import type { BaseForgeConfig } from "@baseforge/schema";
import { FolderOpen, Layers } from "lucide-react";
import { Blueprint } from "@/components/landing/blueprint";

export function ProjectSummary({ config }: { config: BaseForgeConfig }) {
  const rows = [
    ["Framework", "Next.js"],
    ["Language", "TypeScript"],
    ["Styling", "Tailwind CSS"],
    ["UI", config.ui === "shadcn" ? "shadcn/ui" : "None"],
    ["Database", config.database === "postgres" ? "PostgreSQL" : "None"],
    ["ORM", config.orm === "prisma" ? "Prisma" : "None"],
    [
      "Auth",
      config.auth === "authjs-credentials" ? "Auth.js credentials" : "None",
    ],
    ["Docker", config.docker === "postgres" ? "PostgreSQL" : "None"],
    ["Package manager", config.packageManager],
  ];
  return (
    <aside className="build-summary panel" aria-label="Current selection">
      <div className="panel-top">
        <Layers size={16} />
        Current stack
      </div>
      <Blueprint
        layers={
          config.database !== "none" || config.auth !== "none"
            ? 3
            : config.ui === "shadcn"
              ? 2
              : 1
        }
      />
      <div className="summary-name">
        <FolderOpen size={16} />
        <span>{config.name || "Untitled"}</span>
      </div>
      <dl>
        {rows.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd key={value} data-empty={value === "None"}>
              {value}
            </dd>
          </div>
        ))}
      </dl>
    </aside>
  );
}
