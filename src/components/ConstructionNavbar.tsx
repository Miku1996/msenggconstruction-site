import { useEffect, useMemo, useState } from "react";
import { Link, NavLink } from "react-router-dom";

export default function ConstructionNavbar() {
  const [open, setOpen] = useState(false);

  const navItems = useMemo(
    () => [
      { label: "Services", to: "/services" },
      { label: "Projects", to: "/projects" },
      { label: "About", to: "/about" },
      { label: "Contact", to: "/contact" },
    ],
    [],
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50">
      <div className="border-b border-white/10 bg-slate-950/80 backdrop-blur supports-backdrop-filter:bg-slate-950/60">
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <Link to="/" className="group inline-flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-amber-400 text-slate-950 shadow-sm">
              <span className="text-sm font-black tracking-tight">CT</span>
            </span>
            <span className="leading-tight">
              <span className="block text-sm font-semibold text-white">CrestBuild</span>
              <span className="block text-xs text-slate-400 group-hover:text-slate-300">
                Construction Co.
              </span>
            </span>
          </Link>

          <div className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  [
                    "rounded-xl px-3 py-2 text-sm font-medium transition",
                    isActive
                      ? "bg-white/10 text-white"
                      : "text-slate-200 hover:bg-white/5 hover:text-white",
                  ].join(" ")
                }
              >
                {item.label}
              </NavLink>
            ))}

            <Link
              to="/contact#inquiry"
              className="ml-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm font-semibold text-white hover:bg-white/10"
            >
              Submit an Inquiry
            </Link>
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <a
              href="tel:+10000000000"
              className="inline-flex items-center justify-center rounded-xl bg-amber-400 px-3 py-2 text-sm font-semibold text-slate-950 shadow-sm hover:bg-amber-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
            >
              Call
            </a>
            <button
              type="button"
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white shadow-sm hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
            >
              <span className="sr-only">Toggle menu</span>
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                {open ? (
                  <>
                    <path d="M18 6 6 18" />
                    <path d="M6 6l12 12" />
                  </>
                ) : (
                  <>
                    <path d="M4 7h16" />
                    <path d="M4 12h16" />
                    <path d="M4 17h16" />
                  </>
                )}
              </svg>
            </button>
          </div>
        </nav>
      </div>

      <div
        className={[
          "md:hidden",
          open ? "pointer-events-auto" : "pointer-events-none",
        ].join(" ")}
      >
        <button
          aria-hidden="true"
          tabIndex={-1}
          onClick={() => setOpen(false)}
          className={[
            "fixed inset-0 z-40 bg-slate-900/30 backdrop-blur-sm transition-opacity",
            open ? "opacity-100" : "opacity-0",
          ].join(" ")}
        />

        <div
          id="mobile-menu"
          className={[
            "fixed left-0 right-0 top-16 z-50 origin-top rounded-b-3xl border-x border-b border-white/10 bg-slate-950 shadow-xl transition",
            open ? "scale-100 opacity-100" : "scale-95 opacity-0",
          ].join(" ")}
        >
          <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-1">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    [
                      "rounded-2xl px-4 py-3 text-base font-semibold",
                      isActive
                        ? "bg-white/10 text-white"
                        : "text-slate-200 hover:bg-white/5 hover:text-white",
                    ].join(" ")
                  }
                >
                  {item.label}
                </NavLink>
              ))}

              <div className="mt-2 grid grid-cols-1 gap-2">
                <Link
                  to="/contact#inquiry"
                  onClick={() => setOpen(false)}
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-center text-base font-semibold text-white hover:bg-white/10"
                >
                  Submit an Inquiry
                </Link>
                <a
                  href="tel:+10000000000"
                  className="rounded-2xl bg-amber-400 px-4 py-3 text-center text-base font-semibold text-slate-950 shadow-sm hover:bg-amber-300"
                >
                  Call Now
                </a>
              </div>

              <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-sm font-semibold text-white">
                  Licensed • Insured • Safety-first
                </p>
                <p className="mt-1 text-sm text-slate-300">
                  Serving commercial & residential builds.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

