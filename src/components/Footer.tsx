import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-2xl bg-amber-400 text-slate-950">
                <span className="text-sm font-black">CT</span>
              </div>
              <div className="leading-tight">
                <p className="text-sm font-semibold text-white">CrestBuild</p>
                <p className="text-xs text-slate-400">
                  Residential • Commercial • Industrial
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm text-slate-300">
              Modern construction solutions built around safety, schedule, and
              craftsmanship. Get a quote, track your inquiry, and explore recent
              projects.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-3 md:col-span-7">
            <div>
              <p className="text-sm font-semibold text-white">Company</p>
              <ul className="mt-3 space-y-2 text-sm text-slate-300">
                <li>
                  <Link className="hover:text-white" to="/about">
                    About
                  </Link>
                </li>
                <li>
                  <Link className="hover:text-white" to="/projects">
                    Projects
                  </Link>
                </li>
                <li>
                  <Link className="hover:text-white" to="/services">
                    Services
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <p className="text-sm font-semibold text-white">Support</p>
              <ul className="mt-3 space-y-2 text-sm text-slate-300">
                <li>
                  <Link className="hover:text-white" to="/contact">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link className="hover:text-white" to="/contact#inquiry">
                    Send an inquiry
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <p className="text-sm font-semibold text-white">Contact</p>
              <ul className="mt-3 space-y-2 text-sm text-slate-300">
                <li>Mon–Sat, 9:00–18:00</li>
                <li>
                  <a className="hover:text-white" href="tel:+10000000000">
                    +1 (000) 000-0000
                  </a>
                </li>
                <li>
                  <a
                    className="hover:text-white"
                    href="mailto:quotes@crestbuild.example"
                  >
                    quotes@crestbuild.example
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-slate-400">
            © {new Date().getFullYear()} CrestBuild. All rights reserved.
          </p>
          <p className="text-xs text-slate-500">
            Built with React + TypeScript + Tailwind.
          </p>
        </div>
      </div>
    </footer>
  );
}

