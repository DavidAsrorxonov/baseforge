import { InlineText } from "./docs-section";
import { CodeBlock } from "@/components/docs/code-block";
import { features } from "@/components/docs/feature-notes-data";

export function FeatureNotes() {
  return (
    <div className="grid min-w-0 gap-4">
      {features.map((feature) => (
        <article key={feature.title} className="min-w-0">
          <h3
            id={"guide-" + feature.title.toLowerCase().replace(/[^a-z]+/g, "-")}
          >
            {feature.title}
          </h3>
          <p className="mt-2 text-foreground">
            <InlineText>{feature.summary}</InlineText>
          </p>
          <ul className="mt-3 space-y-2">
            {feature.body.map((item) => (
              <li key={item}>
                <InlineText>{item}</InlineText>
              </li>
            ))}
          </ul>
          {feature.examples ? (
            <details className="mt-4 min-w-0 space-y-3">
              <summary>Code examples</summary>
              {feature.examples.map((example) => (
                <div key={example.title} className="min-w-0">
                  <h4 className="text-sm font-semibold text-foreground">
                    {example.title}
                  </h4>
                  <div className="mt-2 min-w-0">
                    <CodeBlock language={example.language}>
                      {example.code}
                    </CodeBlock>
                  </div>
                </div>
              ))}
            </details>
          ) : null}
        </article>
      ))}
    </div>
  );
}
