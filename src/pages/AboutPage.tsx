import { Link } from "react-router-dom";

export default function AboutPage() {
  const image =
    "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=2000&q=80";

  return (
    <div className="space-y-10">
      <header className="grid gap-6 lg:grid-cols-12 lg:items-center">
        <div className="space-y-3 lg:col-span-6">
          <h1 className="text-3xl font-black tracking-tight text-white">About</h1>
          <p className="text-sm text-slate-300">
            CrestBuild is a construction team focused on dependable delivery:
            safety, schedule, and craftsmanship. We keep stakeholders aligned
            with clear updates and documented quality checks.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              to="/query/new"
              className="inline-flex items-center justify-center rounded-2xl bg-amber-400 px-5 py-3 text-sm font-bold text-slate-950 hover:bg-amber-300"
            >
              Submit a Query
            </Link>
            <Link
              to="/projects"
              className="inline-flex items-center justify-center rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
            >
              View Projects
            </Link>
          </div>
        </div>
        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/5">
            <img
              src={image}
              alt="Team on site"
              className="h-64 w-full object-cover opacity-90 sm:h-80"
              loading="lazy"
            />
          </div>
        </div>
      </header>

      <section className="grid gap-4 lg:grid-cols-3">
        {[
          {
            title: "Safety-first",
            desc: "Daily site discipline, PPE, access control, and documented briefings.",
          },
          {
            title: "Quality control",
            desc: "Hold points, checklists, and punch-list management to protect finishes.",
          },
          {
            title: "Transparent delivery",
            desc: "Clear scopes, schedule visibility, and change management you can trust.",
          },
        ].map((x) => (
          <div
            key={x.title}
            className="rounded-3xl border border-white/10 bg-white/5 p-6"
          >
            <p className="text-base font-bold text-white">{x.title}</p>
            <p className="mt-2 text-sm text-slate-300">{x.desc}</p>
          </div>
        ))}
      </section>

      <section className="rounded-3xl border border-white/10 bg-white/5 p-6 sm:p-10">
        <h2 className="text-xl font-bold text-white">Safety program highlights</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {[
            {
              title: "Pre-task planning",
              desc: "Work packs with hazards, controls, and sign-offs before work begins.",
            },
            {
              title: "Site housekeeping",
              desc: "Clean sites reduce risk, protect materials, and improve productivity.",
            },
            {
              title: "Equipment controls",
              desc: "Inspections, lockout/tagout as required, and tool accountability.",
            },
            {
              title: "Subcontractor onboarding",
              desc: "Scope alignment, site rules, and safety expectations documented up front.",
            },
          ].map((x) => (
            <div
              key={x.title}
              className="rounded-2xl border border-white/10 bg-slate-950/40 p-5"
            >
              <p className="text-sm font-semibold text-white">{x.title}</p>
              <p className="mt-2 text-sm text-slate-300">{x.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

