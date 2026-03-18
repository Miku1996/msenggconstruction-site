import { Outlet, ScrollRestoration } from "react-router-dom";
import ConstructionNavbar from "../components/ConstructionNavbar";
import Footer from "../components/Footer";

export default function SiteLayout() {
  return (
    <div className="min-h-dvh bg-slate-950 text-slate-100">
      <ConstructionNavbar />
      <main className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <Outlet />
      </main>
      <Footer />
      <ScrollRestoration />
    </div>
  );
}

