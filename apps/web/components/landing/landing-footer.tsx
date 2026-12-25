import Link from "next/link";

export function LandingFooter({ docs }: { docs: boolean }) {
  return (
    <footer className="border-t">
      <div className="wrap py-10">
        <nav
          aria-label="Footer"
          className="flex flex-wrap gap-x-6 gap-y-4 text-sm text-muted-foreground"
        >
          <Link prefetch={false} href="/">
            Home
          </Link>
          {docs && (
            <Link prefetch={false} href="/builder">
              Builder
            </Link>
          )}
          <Link prefetch={false} href="/docs">
            Docs
          </Link>
          <a href="https://github.com/DavidAsrorxonov/baseforge">GitHub</a>
          <a href="https://www.npmjs.com/package/@baseforge/create">npm</a>
          <a href="https://t.me/whoisdave02">Telegram</a>
          <Link className="sm:ml-auto" href="/privacy">
            Privacy
          </Link>
          <Link prefetch={false} href="/terms">
            Terms
          </Link>
        </nav>
        <div aria-hidden className="wordmark">
          BaseForge
        </div>
      </div>
    </footer>
  );
}
