import { Phone, Mail, MapPin, Clock } from "lucide-react";
import PageHero from "../components/common/PageHero";
import Button from "../components/common/Button";
import ContactForm from "../components/forms/ContactForm";
import { businessInfo } from "../data/businessInfo";
import { images } from "../data/images";

const infoCards = [
  {
    icon: Phone,
    label: "Call Us",
    value: businessInfo.phone,
    href: businessInfo.phoneHref,
    value2: businessInfo.phone2,
    href2: businessInfo.phone2Href,
  },
  { icon: Mail, label: "Email Us", value: businessInfo.email, href: `mailto:${businessInfo.email}` },
  { icon: MapPin, label: "Visit Us", value: businessInfo.address.full },
];

export default function Contact() {
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(businessInfo.address.full)}`;

  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="We're Here to Help"
        description="Reach out with any questions, or book an appointment and we'll take it from there."
        image={images.workshopLight}
        crumb="Contact Us"
      />

      <section className="bg-white py-10 sm:py-14">
        <div className="container-px mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {infoCards.map(({ icon: ItemIcon, label, value, href, value2, href2 }) => (
              <div key={label} className="flex items-center gap-4 rounded-2xl bg-brand-light p-6">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-blue text-white">
                  <ItemIcon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wide text-brand-muted">{label}</p>
                  {href ? (
                    <a href={href} className="font-semibold text-brand-navy hover:text-brand-blue">
                      {value}
                    </a>
                  ) : (
                    <p className="font-semibold text-brand-navy">{value}</p>
                  )}
                  {value2 && (
                    <a href={href2} className="block font-semibold text-brand-navy hover:text-brand-blue">
                      {value2}
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-5">
            <div className="lg:col-span-3 rounded-2xl bg-brand-light p-6 sm:p-10">
              <h2 className="text-2xl font-bold text-brand-navy">Send Us a Message</h2>
              <p className="mt-2 text-sm text-brand-muted">
                Fill out the form and our team will get back to you as soon as possible.
              </p>
              <div className="mt-8">
                <ContactForm />
              </div>
            </div>

            <div className="flex flex-col gap-6 lg:col-span-2">
              <div className="rounded-2xl bg-brand-navy p-6 sm:p-8">
                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-brand-red" />
                  <h3 className="text-lg font-bold text-white">Business Hours</h3>
                </div>
                <ul className="mt-4 flex flex-col gap-3 text-sm text-white/70">
                  {businessInfo.hours.map((h) => (
                    <li key={h.days} className="flex items-center justify-between border-b border-white/10 pb-3 last:border-0">
                      <span>{h.days}</span>
                      <span className="font-semibold text-white">{h.time}</span>
                    </li>
                  ))}
                </ul>
                <Button to="/appointments" variant="primary" className="mt-6 w-full">
                  Book an Appointment
                </Button>
              </div>

              <div className="overflow-hidden rounded-2xl ring-1 ring-black/5">
                <iframe
                  title="Princeton Auto Center location"
                  src={businessInfo.mapEmbedSrc}
                  width="600"
                  height="400"
                  className="h-[280px] w-full sm:h-[350px] lg:h-[400px]"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
              <a
                href={directionsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex font-bold text-brand-blue hover:text-brand-red"
              >
                Get Directions
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
