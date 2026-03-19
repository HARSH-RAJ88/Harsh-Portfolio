import { ArrowUpRight, Mail } from "lucide-react";
import { MagneticButton } from "@/components/magnetic-button";
import { Reveal } from "@/components/reveal";
import { SectionShell } from "@/components/section-shell";
import { contacts } from "@/lib/data";

export function ContactSection() {
  const emailContact = contacts.find((contact) => contact.label === "Email") ?? contacts[0];

  return (
    <SectionShell
      id="contact"
      label="Contact"
      title="Let's talk about AI and backend roles"
      description="If your team is hiring for AI, backend, or applied engineering roles, I'd be glad to share projects, internship work, and how I can contribute."
      className="pb-10"
    >
      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <Reveal>
          <div className="glass-card p-6 md:p-7">
            <p className="text-sm uppercase tracking-[0.14em] text-muted-foreground">Reach out for</p>
            <h3 className="mt-2 text-2xl font-semibold text-foreground">Internship and full-time opportunities</h3>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base">
              I am especially interested in teams building practical AI products, backend services, and workflow tools
              that are used by real people.
            </p>
            <MagneticButton href={emailContact.href} className="mt-6 button-primary">
              Start a Conversation
              <Mail size={16} />
            </MagneticButton>
          </div>
        </Reveal>

        <div className="grid gap-4">
          {contacts.map((contact, index) => (
            <Reveal key={contact.label} delay={index * 0.06}>
              <a
                href={contact.href}
                target={contact.href.startsWith("http") ? "_blank" : undefined}
                rel={contact.href.startsWith("http") ? "noreferrer" : undefined}
                className="glass-card flex items-center justify-between p-5 transition hover:-translate-y-0.5"
                data-glow
              >
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    {contact.label}
                  </p>
                  <p className="mt-1 text-sm font-medium text-foreground">{contact.value}</p>
                </div>
                <ArrowUpRight size={18} className="text-muted-foreground" />
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
