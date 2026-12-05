function Footer() {
  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 py-6 px-4 mt-auto">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-zinc-500 dark:text-zinc-400">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-zinc-700 dark:text-zinc-300">
            ZK Credit Bureau
          </span>
          <span>&middot;</span>
          <span>v0.1.0</span>
        </div>

        <nav className="flex items-center gap-4">
          <a
            href="/docs"
            className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
          >
            Docs
          </a>
          <a
            href="/faq"
            className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
          >
            FAQ
          </a>
          <a
            href="https://github.com/zk-credit-bureau"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
          >
            GitHub
          </a>
          <a
            href="/terms"
            className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
          >
            Terms
          </a>
        </nav>

        <div className="text-xs text-zinc-400 dark:text-zinc-500">
          Built on Stellar &middot; Powered by Zero-Knowledge Proofs
        </div>
      </div>
    </footer>
  );
}

export { Footer };
