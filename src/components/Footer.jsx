export default function Footer() {
  return (
    <footer className="border-t border-ink-line px-6 py-10">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 sm:flex-row">
        <div>
          <p className="display text-lg font-semibold text-parchment">
            Yakub Yusuf<span className="text-amber">.</span>
          </p>
          <p className="mono text-xs uppercase tracking-widest text-slate">
            Full Stack Developer &middot; AI Engineer &middot; Founder
          </p>
        </div>
        <p className="mono text-xs text-slate">&copy; {new Date().getFullYear()} Yakub Yusuf. All rights reserved.</p>
      </div>
    </footer>
  )
}
