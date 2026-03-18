import { projects } from "../data/site";

export default function ProjectsPage() {
  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-black tracking-tight text-white">Projects</h1>
        <p className="max-w-2xl text-sm text-slate-300">
          A curated gallery of residential, commercial, and industrial work. (Demo
          photos via Unsplash—replace with your own.)
        </p>
      </header>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <article
            key={p.name}
            className="group overflow-hidden rounded-3xl border border-white/10 bg-white/5"
          >
            <div className="relative">
              <img
                src={p.imageUrl}
                alt={p.name}
                className="h-56 w-full object-cover opacity-95 transition duration-300 group-hover:scale-[1.02]"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 to-transparent" />
              <div className="absolute left-4 top-4">
                <span className="inline-flex items-center rounded-full border border-white/10 bg-slate-950/60 px-3 py-1 text-xs font-semibold text-slate-200">
                  {p.type}
                </span>
              </div>
            </div>
            <div className="p-5">
              <h2 className="text-base font-bold text-white">{p.name}</h2>
              <p className="mt-1 text-sm text-slate-300">
                {p.location} • {p.year}
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

