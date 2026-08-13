import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-12 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-lg font-semibold text-slate-900">Studio Gestionali</p>
          <p className="mt-1 max-w-sm text-sm text-slate-600">
            Software su misura per far crescere la tua attività.
          </p>
        </div>

        <div className="flex flex-col gap-2 text-sm text-slate-600 sm:flex-row sm:gap-6">
          <Link href="/configuratore" className="hover:text-indigo-600">
            Configuratore
          </Link>
          <Link href="/admin" className="hover:text-indigo-600">
            Area admin
          </Link>
        </div>
      </div>

      <div className="border-t border-slate-200 py-4 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} Studio Gestionali. Tutti i diritti riservati.
      </div>
    </footer>
  );
}
