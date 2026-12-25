import Link from "next/link";
import { ArrowRight, Info, TriangleAlert } from "lucide-react";

import { CodeBlock } from "@/components/docs/code-block";
import {
  builderFlow,
  builderReviewChecks,
  compatibilityRules,
  deploymentChecks,
  deploymentEnvExample,
  envExamples,
  envVars,
  generatedProjectWorkflows,
  limitations,
  npmSetupCommands,
  pnpmSetupCommands,
  quickStartSteps,
  scripts,
  scriptWorkflow,
  setupStages,
  troubleshooting,
} from "@/components/docs/docs-content";
import { DocsSection, InlineText } from "@/components/docs/docs-section";
import { DocsSidebar } from "@/components/docs/docs-sidebar";
import { FeatureNotes } from "@/components/docs/feature-notes";
import { GeneratedFilesSection } from "@/components/docs/generated-files-section";
import { SupportedStackTable } from "@/components/docs/supported-stack-table";
import { SiteShell } from "../landing/site-shell";
import "./docs.css";

export function DocsPage() {
  return (
    <SiteShell docs>
      <main className="manual">
        <h1 className="sr-only">BaseForge documentation</h1>
        <DocsSidebar />
        <article className="reading">
          <DocsSection id="overview" title="Overview">
            <p>
              BaseForge generates a Next.js project with TypeScript, Tailwind
              CSS and the App Router. Choose your stack in the browser, inspect
              the files, and download a ZIP you can edit locally.
            </p>
            <h3 id="quick-start">Quick start</h3>
            <p>
              Follow the website builder flow to name your project and pick
              optional tools. For a first project, keep the default settings and
              download the ZIP.
            </p>
            <Link prefetch={false} href="/builder" className="action">
              Open Builder <ArrowRight size={16} />
            </Link>
            <h3 id="run-locally">Run locally</h3>
            <p>
              From your downloads folder, run these commands. Replace{" "}
              <code>my-app</code> with your project name.
            </p>
            <CodeBlock>
              {npmSetupCommands.split("\n").slice(0, 4).join("\n")}
            </CodeBlock>
            <div className="notice">
              <Info size={17} />
              <p>
                Using a database or authentication? Check the{" "}
                <a href="#feature-guides">feature guides</a> before starting
                your app.
              </p>
            </div>
            <h3 id="review-output">Review your project</h3>
            <p>
              Inspect the <a href="#generated-files">generated files</a>,
              configure{" "}
              <a href="#environment-variables">environment variables</a>, and
              run the <a href="#scripts-and-checks">project checks</a> before
              deploying.
            </p>
          </DocsSection>
          <DocsSection id="web-builder-guide" title="Web Builder Guide">
            <p>
              Start here to understand how the web builder turns project
              selections into a downloadable web app.
            </p>
            <h3 id="configure">Configure the project</h3>
            <dl className="grid gap-3">
              {builderFlow.map(([label, description]) => (
                <div key={label}>
                  <dt className="text-sm font-semibold text-foreground">
                    {label}
                  </dt>
                  <dd className="mt-1">
                    <InlineText>{description}</InlineText>
                  </dd>
                </div>
              ))}
            </dl>
            <div>
              <h3 id="before-downloading">Before downloading</h3>
              <ul className="mt-3 grid gap-2">
                {builderReviewChecks.map((check) => (
                  <li key={check}>
                    <InlineText>{check}</InlineText>
                  </li>
                ))}
              </ul>
            </div>
          </DocsSection>

          <DocsSection id="supported-stack" title="Supported Stack">
            <p>
              These options come from <code>@baseforge/schema</code>. See the{" "}
              <a href="#compatibility-rules">compatibility rules</a> for
              combinations that require additional tools.
            </p>
            <SupportedStackTable />
          </DocsSection>

          <DocsSection id="generated-app-setup" title="Generated App Setup">
            <p>
              The downloaded zip is a normal Next.js project. Set it up outside
              BaseForge, install dependencies locally, and run checks inside the
              generated app directory.
            </p>
            <dl className="grid gap-3">
              {setupStages.map(([stage, description]) => (
                <div key={stage}>
                  <dt className="text-sm font-semibold text-foreground">
                    {stage}
                  </dt>
                  <dd className="mt-1">
                    <InlineText>{description}</InlineText>
                  </dd>
                </div>
              ))}
            </dl>
            <h3 id="install">Installation</h3>
            <ol className="grid gap-2">
              {quickStartSteps.map((step, index) => (
                <li key={step} className="flex gap-3">
                  <span className="font-mono text-xs text-primary">
                    {index + 1}
                  </span>
                  <span>
                    <InlineText>{step}</InlineText>
                  </span>
                </li>
              ))}
            </ol>
            <h3 id="npm-setup">npm setup</h3>
            <CodeBlock>{npmSetupCommands}</CodeBlock>
            <div>
              <h3 id="pnpm-setup">pnpm variant</h3>
              <p className="mt-1">
                The generated project supports pnpm guidance when pnpm is
                selected in the builder.
              </p>
            </div>
            <CodeBlock>{pnpmSetupCommands}</CodeBlock>
          </DocsSection>

          <DocsSection id="feature-guides" title="Feature Guides">
            <p>
              Each optional feature changes the generated files, dependencies,
              environment variables, and setup work in the downloaded app.
            </p>
            <FeatureNotes />
          </DocsSection>

          <DocsSection id="generated-files" title="Generated Files">
            <GeneratedFilesSection />
          </DocsSection>

          <DocsSection id="environment-variables" title="Environment Variables">
            <div className="notice warning">
              <TriangleAlert size={17} />
              <p>
                <code>.env.example</code> is only an example. Replace
                placeholder secrets and keep production values out of source
                control.
              </p>
            </div>
            <p>
              BaseForge only documents the variables needed by selected
              features. The generated app reads real values from your local
              <code>.env.local</code> file or from the environment configured by
              your deployment platform.
            </p>
            <dl>
              {envVars.map(([name, description]) => (
                <div key={name}>
                  <dt className="font-mono text-sm font-semibold text-foreground">
                    {name}
                    <small className="block text-muted-foreground font-sans font-normal">
                      Required with{" "}
                      {name === "DATABASE_URL" ? "PostgreSQL" : "Auth.js"}
                    </small>
                  </dt>
                  <dd className="mt-1">
                    <InlineText>{description}</InlineText>
                  </dd>
                </div>
              ))}
            </dl>
            <div className="min-w-0">
              <h3 id="local-examples">
                <code>.env.local</code> examples
              </h3>
              <div className="mt-3 grid min-w-0 gap-3">
                {envExamples.map((example) => (
                  <div key={example.title} className="min-w-0">
                    <h4 className="text-sm font-semibold text-foreground">
                      {example.title}
                    </h4>
                    <div className="mt-2 min-w-0">
                      <CodeBlock language="dotenv">{example.code}</CodeBlock>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </DocsSection>

          <DocsSection id="scripts-and-checks" title="Scripts and Checks">
            <p>
              Common scripts are generated for every project. Prisma scripts are
              added only when Prisma is selected.
            </p>
            <ul className="grid gap-2">
              {scriptWorkflow.map((item) => (
                <li key={item}>
                  <InlineText>{item}</InlineText>
                </li>
              ))}
            </ul>
            <dl className="grid gap-2">
              {scripts.map(([name, description]) => (
                <div key={name}>
                  <dt className="font-mono text-sm font-semibold text-foreground">
                    {name}
                  </dt>
                  <dd>
                    <InlineText>{description}</InlineText>
                  </dd>
                </div>
              ))}
            </dl>
            <div>
              <h3 id="workflows">Command workflows</h3>
              <div className="mt-3 grid gap-3">
                {generatedProjectWorkflows.map((workflow) => (
                  <div key={workflow.title}>
                    <h4 className="text-sm font-semibold text-foreground">
                      {workflow.title}
                    </h4>
                    <div className="mt-2">
                      <CodeBlock>{workflow.code}</CodeBlock>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </DocsSection>

          <DocsSection id="compatibility-rules" title="Compatibility Rules">
            <ul className="grid gap-2">
              {compatibilityRules.map((rule) => (
                <li key={rule}>
                  <InlineText>{rule}</InlineText>
                </li>
              ))}
            </ul>
          </DocsSection>

          <DocsSection id="troubleshooting" title="Troubleshooting">
            <dl className="grid gap-3">
              {troubleshooting.map(([title, description]) => (
                <div key={title}>
                  <dt className="text-sm font-semibold text-foreground">
                    {title}
                  </dt>
                  <dd className="mt-1">
                    <InlineText>{description}</InlineText>
                  </dd>
                </div>
              ))}
            </dl>
          </DocsSection>

          <DocsSection id="deployment-notes" title="Deployment Notes">
            <p>
              After download, unzip locally, install dependencies, copy
              <code>.env.example</code> to <code>.env.local</code> when selected
              features need env vars, configure values, and run checks before
              deployment.
            </p>
            <CodeBlock>{`cp .env.example .env.local
npm install
npm run dev
npm run typecheck
npm run build`}</CodeBlock>
            <p>
              The exact env setup depends on the selected optional features.
            </p>
            <div>
              <h3 id="production-example">Production environment example</h3>
              <div className="mt-2">
                <CodeBlock language="dotenv">{deploymentEnvExample}</CodeBlock>
              </div>
            </div>
            <ul className="grid gap-2">
              {deploymentChecks.map((check) => (
                <li key={check}>
                  <InlineText>{check}</InlineText>
                </li>
              ))}
            </ul>
          </DocsSection>

          <DocsSection id="limitations" title="Limitations">
            <ul className="grid gap-2">
              {limitations.map((limitation) => (
                <li key={limitation}>
                  <InlineText>{limitation}</InlineText>
                </li>
              ))}
            </ul>
          </DocsSection>
        </article>
      </main>
    </SiteShell>
  );
}
