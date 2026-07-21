export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs text-muted-foreground">
          © 2026 Liu Jiayin
        </p>
        <div className="flex items-center gap-6 text-xs text-muted-foreground">
          <a
            href="mailto:1842698693@qq.com"
            className="hover:text-foreground transition-colors"
          >
            1842698693@qq.com
          </a>
          <span className="text-border">|</span>
          <span>15538078258</span>
        </div>
      </div>
    </footer>
  );
}
