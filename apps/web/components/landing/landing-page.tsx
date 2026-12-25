import { SiteShell } from "./site-shell";
import { LandingHero } from "./landing-hero";
import { StackPowerSection } from "./stack-power-section";
import { CliDemoSection } from "./cli-demo-section";
import { OpenBuilder, Reveal } from "./site-provider";
import Link from "next/link";

export function LandingPage() {
  return (
    <SiteShell>
      <main>
        <LandingHero />
        <section className="band" id="supported-stack">
          <div className="wrap">
            <Reveal>
              <span className="kicker">01 / Supported stack</span>
              <h2>Built to work together.</h2>
            </Reveal>
            <StackPowerSection />
          </div>
        </section>
        <section className="band" id="cli">
          <div className="wrap split">
            <Reveal>
              <span className="kicker">02 / Command line</span>
              <h2>Prefer the terminal?</h2>
              <p className="lead">
                Use the same generator from your shell. Choose a stack at the
                prompt and write the files directly to your project folder.
              </p>
            </Reveal>
            <CliDemoSection />
          </div>
        </section>
        <section className="band text-center">
          <Reveal>
            <h2>Start your next project.</h2>
            <div className="actions justify-center">
              <OpenBuilder />
              <Link prefetch={false} href="/docs">
                Read docs ↗
              </Link>
            </div>
          </Reveal>
        </section>
      </main>
    </SiteShell>
  );
}
