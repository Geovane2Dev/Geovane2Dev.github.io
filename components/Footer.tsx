export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-7 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p className="font-mono text-xs">
          &copy; {new Date().getFullYear()} Geovane2dd
        </p>
        <p>
          Source on{" "}
          <a
            href="https://github.com/geovane2dd/geovane2dd.github.io"
            className="underline underline-offset-4 transition-colors hover:text-accent"
          >
            GitHub
          </a>
          , licensed under GPL-3.0.
        </p>
      </div>
    </footer>
  );
}
