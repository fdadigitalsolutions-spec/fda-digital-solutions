import Link from "next/link";

const navLinks = [
  { href: "/#servizi", label: "Servizi" },
  { href: "/#come-funziona", label: "Come funziona" },
  { href: "/configuratore", label: "Configuratore" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-sm font-bold text-white">
            SG
          </span>
          <span className="text-lg font-semibold tracking-tight text-slate-900">
            Studio Gestionali
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-indigo-600"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/configuratore"
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-700"
        >
          Richiedi preventivo
        </Link>
      </div>
    </header>
  );
}
