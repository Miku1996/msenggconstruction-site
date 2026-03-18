import { useMemo, useState } from "react";
import { site } from "../data/site";
import { buildMailtoLink, isEmailConfigured, sendInquiryEmail } from "../lib/email";
import { FieldLabel, FormError, TextArea, TextInput } from "../components/ui/FormField";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const configured = useMemo(() => isEmailConfigured(), []);

  return (
    <div className="space-y-10">
      <header className="space-y-2">
        <h1 className="text-3xl font-black tracking-tight text-white">Contact</h1>
        <p className="max-w-2xl text-sm text-slate-300">
          For pricing and scheduling, send an inquiry with your details. For quick
          questions, call or email.
        </p>
      </header>

      <div className="grid gap-4 lg:grid-cols-12">
        <section
          id="inquiry"
          className="scroll-mt-24 rounded-3xl border border-white/10 bg-white/5 p-6 lg:col-span-7 sm:p-8"
        >
          <h2 className="text-lg font-bold text-white">Send an inquiry</h2>
          <p className="mt-2 text-sm text-slate-300">
            Share your scope and we’ll get back to you.
          </p>

          <form
            className="mt-6 space-y-4"
            onSubmit={async (e) => {
              e.preventDefault();
              setBusy(true);
              setError(null);
              setSent(false);
              const payload = {
                name: name.trim(),
                email: email.trim().toLowerCase(),
                phone: phone.trim(),
                message: message.trim(),
              };

              try {
                if (configured) {
                  await sendInquiryEmail(payload);
                  setSent(true);
                  setName("");
                  setEmail("");
                  setPhone("");
                  setMessage("");
                } else {
                  window.location.href = buildMailtoLink(payload, site.email);
                }
              } catch (err) {
                setError(err instanceof Error ? err.message : "Could not send inquiry.");
              } finally {
                setBusy(false);
              }
            }}
          >
            {error ? <FormError>{error}</FormError> : null}
            {sent ? (
              <div className="rounded-2xl border border-emerald-400/20 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-100">
                Inquiry sent. We’ll contact you soon.
              </div>
            ) : null}

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <FieldLabel htmlFor="name">Name</FieldLabel>
                <TextInput
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              <div>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <TextInput
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div>
              <FieldLabel htmlFor="phone">Phone</FieldLabel>
              <TextInput
                id="phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Optional"
              />
            </div>

            <div>
              <FieldLabel htmlFor="message">Inquiry</FieldLabel>
              <TextArea
                id="message"
                rows={6}
                placeholder="What do you want to build? Location, size, timeline, budget range, etc."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              />
            </div>

            <button
              type="submit"
              disabled={busy}
              className="w-full rounded-2xl bg-amber-400 px-5 py-3 text-sm font-bold text-slate-950 hover:bg-amber-300 disabled:opacity-60"
            >
              {busy ? "Sending..." : configured ? "Send inquiry" : "Open email to send"}
            </button>

            <p className="text-xs text-slate-400">
              {configured
                ? "This form sends an email directly to CrestBuild."
                : "Email sending isn’t configured yet; we’ll open your email app with a draft."}
            </p>
          </form>
        </section>

        <aside className="rounded-3xl border border-white/10 bg-linear-to-br from-white/5 to-amber-400/10 p-6 lg:col-span-5">
          <h2 className="text-lg font-bold text-white">Quick contact</h2>
          <div className="mt-4 grid gap-3 text-sm text-slate-200">
            <div className="rounded-2xl border border-white/10 bg-slate-950/40 p-4">
              <p className="text-xs text-slate-400">Phone</p>
              <a className="mt-1 block font-semibold text-white" href={site.phoneHref}>
                {site.phone}
              </a>
            </div>
            <div className="rounded-2xl border border-white/10 bg-slate-950/40 p-4">
              <p className="text-xs text-slate-400">Email</p>
              <a className="mt-1 block font-semibold text-white" href={site.emailHref}>
                {site.email}
              </a>
            </div>
            <div className="rounded-2xl border border-white/10 bg-slate-950/40 p-4">
              <p className="text-xs text-slate-400">Coverage</p>
              <p className="mt-1 font-semibold text-white">{site.location}</p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

