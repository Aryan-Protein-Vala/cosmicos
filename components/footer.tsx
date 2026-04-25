import Link from "next/link"

export function Footer() {
  return (
    <footer className="py-20 border-t border-border/20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="text-center md:text-left">
            <p className="text-foreground font-normal tracking-[-0.02em] text-sm">COSMIC OS</p>
            <p className="mt-1 text-[10px] text-muted-foreground tracking-[0.1em] uppercase font-light">
              Life Operating System
            </p>
          </div>

          <nav className="flex items-center gap-8">
            {["Home", "Modules", "Philosophy", "Journey", "Privacy"].map((item) => (
              <Link
                key={item}
                href={item === "Home" ? "/" : item === "Privacy" ? "/privacy" : `/#${item.toLowerCase()}`}
                className="cursor-pointer text-[10px] text-muted-foreground hover:text-foreground transition-colors tracking-[0.1em] uppercase font-light"
              >
                {item}
              </Link>
            ))}
          </nav>

          <p className="text-[10px] text-muted-foreground tracking-wide font-light">© 2025</p>
        </div>
      </div>
    </footer>
  )
}
