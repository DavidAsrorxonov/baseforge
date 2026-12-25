import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { presetIds, presetConfig, presets } from "@/lib/builder/presets";
import { createBuilderPreview } from "@/lib/builder/preview";
import { OpenBuilder } from "./site-provider";
import { CommandCard } from "./command-card";
import { ProjectPreview } from "./project-preview";

export function LandingHero() {
  const examples = presetIds.map((id) => {
    const preview = createBuilderPreview(presetConfig(id));
    return {
      id,
      label: presets[id].label,
      files: preview.filePaths,
      count: preview.dependencies.length + preview.devDependencies.length,
    };
  });
  return (
    <section className="hero wrap split">
      <div className="intro">
        <span className="kicker">Next.js project generator</span>
        <h1>
          Your stack.
          <br />
          Ready to build<span>.</span>
        </h1>
        <p className="lead">
          Choose your tools, preview the files, and download a Next.js project
          with TypeScript and Tailwind CSS ready to go.
        </p>
        <div className="actions">
          <OpenBuilder />
          <Link prefetch={false} href="/docs">
            Read docs <ArrowUpRight size={16} />
          </Link>
        </div>
        <CommandCard />
      </div>
      <ProjectPreview examples={examples} />
    </section>
  );
}
