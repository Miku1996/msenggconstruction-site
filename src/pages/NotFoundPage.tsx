import { isRouteErrorResponse, Link, useRouteError } from "react-router-dom";

export default function NotFoundPage() {
  const err = useRouteError();

  const title = isRouteErrorResponse(err)
    ? `${err.status} ${err.statusText}`
    : "Page not found";

  const message = isRouteErrorResponse(err)
    ? "The requested page could not be loaded."
    : "The page you’re looking for doesn’t exist.";

  return (
    <div className="mx-auto max-w-xl py-16">
      <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
        <h1 className="text-2xl font-black text-white">{title}</h1>
        <p className="mt-2 text-sm text-slate-300">{message}</p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-2xl bg-amber-400 px-5 py-3 text-sm font-bold text-slate-950 hover:bg-amber-300"
          >
            Go home
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
          >
            Contact
          </Link>
        </div>
      </div>
    </div>
  );
}

