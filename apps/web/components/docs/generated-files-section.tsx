import { InlineText } from "./docs-section";
import { CodeBlock } from "@/components/docs/code-block";
import {
  baseStructure,
  coreFiles,
  optionalFiles,
} from "@/components/docs/generated-files-data";

export function GeneratedFilesSection() {
  return (
    <div className="space-y-5">
      <p>
        The generated project keeps <code>app/</code>, <code>components/</code>,
        and <code>lib/</code> at the project root. Generated projects do not use
        a <code>src/</code> directory.
      </p>
      <CodeBlock language="txt">{baseStructure}</CodeBlock>
      <div>
        <h3 id="core-files">Core files to edit first</h3>
        <dl className="mt-3 grid gap-2">
          {coreFiles.map(([file, purpose]) => (
            <div key={file}>
              <dt className="font-mono text-xs font-semibold text-foreground">
                {file}
              </dt>
              <dd>
                <InlineText>{purpose}</InlineText>
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <h3 id="optional-files">Optional files</h3>
      <div className="grid gap-3 md:grid-cols-2">
        {optionalFiles.map((group) => (
          <div
            key={group.title}
            className="rounded-lg border border-border bg-card p-4"
          >
            <h4 className="text-sm font-semibold text-foreground">
              {group.title}
            </h4>
            <p className="mt-2">
              <InlineText>{group.purpose}</InlineText>
            </p>
            <ul className="mt-3 space-y-2 font-mono text-xs text-muted-foreground">
              {group.files.map((file) => (
                <li key={file} className="break-all">
                  {file}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
