import { Link } from "react-router-dom";
import Icon from "../components/ui/Icon";
import { projects, services, site } from "../data/site";

export default function HomePage() {
  const heroImage =
    "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=2000&q=80";

  return (
    <div className="space-y-16">
      <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Construction site"
            className="h-full w-full object-cover opacity-35"
            loading="eager"
          />
          <div className="absolute inset-0 bg-linear-to-tr from-slate-950 via-slate-950/70 to-amber-500/10" />
        </div>

        <div className="relative px-6 py-14 sm:px-10 sm:py-20">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-slate-200">
              <Icon name="spark" className="text-amber-300" />
              Safety-first delivery • Clear timelines • Quality finishes
            </p>
            <h1 className="mt-5 text-balance text-4xl font-black tracking-tight text-white sm:text-5xl">
              {site.tagline}
            </h1>
            <p className="mt-4 max-w-2xl text-pretty text-base text-slate-200 sm:text-lg">
              From planning to punch-list, CrestBuild manages your project with
              tight coordination, dependable trades, and transparent updates.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                to="/contact#inquiry"
                className="inline-flex items-center justify-center rounded-2xl bg-amber-400 px-5 py-3 text-sm font-bold text-slate-950 shadow-sm hover:bg-amber-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
              >
                Send an Inquiry
              </Link>
              <Link
                to="/projects"
                className="inline-flex items-center justify-center rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
              >
                View Projects
              </Link>
              <a
                href={site.phoneHref}
                className="inline-flex items-center justify-center rounded-2xl border border-white/10 px-5 py-3 text-sm font-semibold text-slate-200 hover:bg-white/5 hover:text-white"
              >
                Call {site.phone}
              </a>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {[
                { k: "98%", v: "On-time milestones" },
                { k: "24h", v: "Avg. response time" },
                { k: "100%", v: "Safety briefing adherence" },
              ].map((m) => (
                <div
                  key={m.k}
                  className="rounded-2xl border border-white/10 bg-slate-950/40 p-4"
                >
                  <p className="text-2xl font-black text-white">{m.k}</p>
                  <p className="mt-1 text-sm text-slate-300">{m.v}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-white">Services</h2>
            <p className="mt-1 text-sm text-slate-300">
              Trusted delivery across residential, commercial, and industrial
              work.
            </p>
          </div>
          <Link
            to="/services"
            className="hidden rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm font-semibold text-white hover:bg-white/10 sm:inline-flex"
          >
            All services
          </Link>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <div
              key={s.title}
              className="rounded-3xl border border-white/10 bg-white/5 p-5 transition hover:bg-white/10"
            >
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-2xl bg-amber-400/15 text-amber-300 ring-1 ring-amber-400/20">
                  <Icon name={s.icon} />
                </div>
                <p className="text-base font-bold text-white">{s.title}</p>
              </div>
              <p className="mt-3 text-sm text-slate-300">{s.description}</p>
              <ul className="mt-4 space-y-2 text-sm text-slate-200">
                {s.bullets.map((b) => (
                  <li key={b} className="flex gap-2">
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-300" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section>
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-white">Recent projects</h2>
            <p className="mt-1 text-sm text-slate-300">
              A sample of builds delivered with precision and care.
            </p>
          </div>
          <Link
            to="/projects"
            className="hidden rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm font-semibold text-white hover:bg-white/10 sm:inline-flex"
          >
            View gallery
          </Link>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {projects.slice(0, 6).map((p) => (
            <div
              key={p.name}
              className="group overflow-hidden rounded-3xl border border-white/10 bg-white/5"
            >
              <div className="relative">
                <img
                  src={p.imageUrl}
                  alt={p.name}
                  className="h-52 w-full object-cover opacity-95 transition duration-300 group-hover:scale-[1.02]"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-linear-to-t from-slate-950/70 to-transparent" />
              </div>
              <div className="p-5">
                <p className="text-sm font-semibold text-white">{p.name}</p>
                <p className="mt-1 text-sm text-slate-300">
                  {p.type} • {p.location} • {p.year}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-3xl border border-white/10 bg-linear-to-br from-white/5 to-amber-400/10 p-6 sm:p-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <h2 className="text-2xl font-bold text-white">
              Ready to get a quote?
            </h2>
            <p className="mt-2 text-sm text-slate-200">
              Send an inquiry with your details. We’ll reply with next steps and
              schedule a site visit if needed.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
            <Link
              to="/contact#inquiry"
              className="inline-flex items-center justify-center rounded-2xl bg-amber-400 px-5 py-3 text-sm font-bold text-slate-950 hover:bg-amber-300"
            >
              Send an inquiry
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

