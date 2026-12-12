import { ContactForm } from "@/components/forms/ContactForm";
import { Container } from "@/components/layout/Container";
import { Icon } from "@/components/ui/Icon";
import { PageHeader } from "@/components/ui/PageHeader";
import { COMPANY_INFO, MAP_QUERY } from "@/data/company";

export const metadata = {
  title: "Contact Us",
  description:
    "Contact GoalScripture Technologies in Nikol, Ahmedabad. Call 099747 23326 or email goalscripture@gmail.com to discuss your software project.",
};

const MAP_SRC = `https://www.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&output=embed`;
const MAP_LINK = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(MAP_QUERY)}`;

const DETAILS = [
  {
    icon: "phone",
    label: "Phone",
    value: COMPANY_INFO.phone,
    href: `tel:${COMPANY_INFO.phoneHref}`,
  },
  {
    icon: "mail",
    label: "Email",
    value: COMPANY_INFO.email,
    href: `mailto:${COMPANY_INFO.email}`,
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact us"
        title="Let’s talk about your project"
        description="Send us a message, call or email. Tell us a little about what you want to build and we will get back to you to discuss the next steps."
      />

      <section className="py-12 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-5 lg:col-span-5">
            {DETAILS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="flex items-center gap-4 rounded-xl border border-line p-5 transition-colors hover:border-brand/50"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand">
                  <Icon name={item.icon} />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm text-muted">{item.label}</span>
                  <span className="block break-all font-semibold text-ink">
                    {item.value}
                  </span>
                </span>
              </a>
            ))}

            <div className="overflow-hidden rounded-xl border border-line">
              <div className="flex gap-4 p-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand">
                  <Icon name="pin" />
                </span>
                <div>
                  <p className="text-sm text-muted">Office address</p>
                  <address className="mt-0.5 font-semibold not-italic leading-7 text-ink">
                    {COMPANY_INFO.address.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                  <a
                    href={MAP_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:text-brand-dark"
                  >
                    Get directions
                    <Icon name="arrow" className="h-4 w-4" />
                  </a>
                </div>
              </div>
              <iframe
                title={`Map showing ${COMPANY_INFO.name} office location`}
                src={MAP_SRC}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block h-64 w-full border-0 border-t border-line"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </Container>
      </section>
    </>
  );
}
