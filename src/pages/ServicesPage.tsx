import Icon from "../components/ui/Icon";
import { services } from "../data/site";

export default function ServicesPage() {
  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-black tracking-tight text-white">Services</h1>
        <p className="max-w-2xl text-sm text-slate-300">
          Clear scopes, disciplined scheduling, and high standards—whether it’s a
          new build, fit-out, or renovation.
        </p>
      </header>

      <div className="grid gap-4 md:grid-cols-2">
        {services.map((s) => (
          <article
            key={s.title}
            className="rounded-3xl border border-white/10 bg-white/5 p-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-2xl bg-amber-400/15 text-amber-300 ring-1 ring-amber-400/20">
                    <Icon name={s.icon} />
                  </div>
                  <h2 className="text-lg font-bold text-white">{s.title}</h2>
                </div>
                <p className="mt-3 text-sm text-slate-300">{s.description}</p>
              </div>
            </div>

            <ul className="mt-5 grid gap-2 text-sm text-slate-200">
              {s.bullets.map((b) => (
                <li key={b} className="flex gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-300" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <section className="rounded-3xl border border-white/10 bg-white/5 p-6 sm:p-10">
        <h2 className="text-xl font-bold text-white">How we work</h2>
        <div className="mt-5 grid gap-4 lg:grid-cols-3">
          {[
            {
              title: "Plan",
              desc: "Scope, estimate, schedule, and risk plan—so everyone is aligned.",
            },
            {
              title: "Build",
              desc: "Daily coordination, safety checks, and QA inspections across trades.",
            },
            {
              title: "Deliver",
              desc: "Clean handover, punch-list closeout, and warranty support.",
            },
          ].map((s) => (
            <div
              key={s.title}
              className="rounded-2xl border border-white/10 bg-slate-950/40 p-5"
            >
              <p className="text-sm font-semibold text-white">{s.title}</p>
              <p className="mt-2 text-sm text-slate-300">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

