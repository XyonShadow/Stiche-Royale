import { useState, type FormEvent } from "react";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { site, whatsappLink } from "../data/site";
import { usePageTitle } from "../hooks/usePageTitle";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";

export default function Contact() {
  usePageTitle("Contact");
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const get = (k: string) => String(d.get(k) ?? "").trim();

    // No server needed: open the visitor's email app with the message filled in.
    const subject = encodeURIComponent(get("subject") || "Enquiry from website");
    const body = encodeURIComponent(`${get("message")}\n\n${get("name")}\n${get("email")}`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  const cards = [
    { Icon: MessageCircle, label: "WhatsApp", value: "Chat with us", href: whatsappLink("Hello Stiche Royale,") },
    { Icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
    { Icon: Phone, label: "Phone", value: site.phone, href: `tel:${site.phone.replace(/\s/g, "")}` },
  ];

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="We'd love to hear from you."
        description="Questions about an order, a fitting or a custom piece? Reach us the way that suits you."
        crumbs={[{ label: "Contact" }]}
      />

      <div className="mx-auto grid max-w-350 gap-14 px-6 py-16 lg:grid-cols-[1fr_1.2fr] lg:px-12">
        <Reveal>
          <div className="space-y-4">
            {cards.map(({ Icon, label, value, href }) => (
              <a
                key={label}
                href={href}
                target={label === "WhatsApp" ? "_blank" : undefined}
                rel="noreferrer"
                className="group flex items-center gap-5 border border-ink/10 bg-white/40 p-5 transition-colors hover:border-royal"
              >
                <span className="flex h-12 w-12 items-center justify-center bg-royal text-cream">
                  <Icon size={20} strokeWidth={1.5} />
                </span>
                <span>
                  <span className="block text-[11px] uppercase tracking-widest2 text-ink/45">{label}</span>
                  <span className="block text-[15px] text-ink group-hover:text-royal">{value}</span>
                </span>
              </a>
            ))}
          </div>

          <ul className="mt-10 space-y-4 text-[14px] text-ink/70">
            <li className="flex items-start gap-3">
              <MapPin size={18} className="mt-0.5 shrink-0 text-royal" /> {site.address}
            </li>
            <li className="flex items-start gap-3">
              <Clock size={18} className="mt-0.5 shrink-0 text-royal" /> {site.hours}
            </li>
          </ul>
        </Reveal>

        <Reveal delay={120}>
          <form onSubmit={handleSubmit} className="space-y-5 border border-ink/10 bg-white/40 p-7 sm:p-9">
            <h2 className="text-2xl text-ink">Send a message</h2>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="c-name" className="field-label">Name</label>
                <input id="c-name" name="name" required autoComplete="name" className="field" />
              </div>
              <div>
                <label htmlFor="c-email" className="field-label">Email</label>
                <input id="c-email" name="email" type="email" required autoComplete="email" className="field" />
              </div>
            </div>
            <div>
              <label htmlFor="c-subject" className="field-label">Subject</label>
              <input id="c-subject" name="subject" className="field" />
            </div>
            <div>
              <label htmlFor="c-message" className="field-label">Message</label>
              <textarea id="c-message" name="message" rows={6} required className="field" />
            </div>
            <button type="submit" className="btn-primary w-full sm:w-auto">Send message</button>
            {sent && (
              <p role="status" className="text-[13px] text-ink/65">
                Your email app should have opened with your message. If not, write to us at {site.email}.
              </p>
            )}
          </form>
        </Reveal>
      </div>
    </>
  );
}
