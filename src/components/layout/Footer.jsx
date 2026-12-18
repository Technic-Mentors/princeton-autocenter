import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Clock, Heart } from "lucide-react";
import { FacebookIcon, InstagramIcon } from "../common/SocialIcons";
import { logo } from "../../data/images";
import { businessInfo } from "../../data/businessInfo";
import { services } from "../../data/services";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-brand-navy pt-8 text-white/70">
      <div className="container-px relative mx-auto grid max-w-7xl grid-cols-1 gap-6 pb-7 sm:grid-cols-2 lg:grid-cols-5">
        <div className="sm:col-span-2 lg:col-span-1">
          <img src={logo} alt="Princeton Auto Center" className="h-16 w-auto" />
          <p className="mt-3 text-sm leading-relaxed">
            Your trusted partner for quality auto repair and maintenance in Princeton, NJ.
          </p>
          <div className="mt-4 flex items-center gap-3">
            <a
              href={businessInfo.social.facebook}
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-brand-red"
            >
              <FacebookIcon className="h-4 w-4" />
            </a>
            <a
              href={businessInfo.social.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-brand-red"
            >
              <InstagramIcon className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-bold uppercase tracking-wide text-white">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="hover:text-brand-red">Home</Link></li>
            <li><Link to="/about" className="hover:text-brand-red">About Us</Link></li>
            <li><Link to="/services" className="hover:text-brand-red">Services</Link></li>
            <li><Link to="/car-tips" className="hover:text-brand-red">Car Tips</Link></li>
            <li><Link to="/podcast" className="hover:text-brand-red">Our Podcast</Link></li>
            <li><Link to="/gallery" className="hover:text-brand-red">Gallery</Link></li>
            <li><Link to="/contact" className="hover:text-brand-red">Contact Us</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-bold uppercase tracking-wide text-white">All Services</h4>
          <ul className="space-y-2 text-sm">
            {services.slice(0, 5).map((s) => (
              <li key={s.slug}>
                <Link to={`/services/${s.slug}`} className="hover:text-brand-red">{s.title}</Link>
              </li>
            ))}
            <li>
              <Link to="/services" className="font-semibold text-brand-red hover:text-white">
                View All &rarr;
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-bold uppercase tracking-wide text-white">Contact Us</h4>
          <ul className="space-y-2 text-sm">
            <li className="flex items-start gap-2">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" />
              <span className="flex flex-col">
                <a href={businessInfo.phoneHref} className="hover:text-brand-red">{businessInfo.phone}</a>
                <a href={businessInfo.phone2Href} className="hover:text-brand-red">{businessInfo.phone2}</a>
              </span>
            </li>
            <li className="flex items-start gap-2">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" />
              <a href={`mailto:${businessInfo.email}`} className="break-all hover:text-brand-red">{businessInfo.email}</a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" />
              <span>{businessInfo.address.full}</span>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-bold uppercase tracking-wide text-white">Business Hours</h4>
          <ul className="space-y-2 text-sm">
            {businessInfo.hours.map((h) => (
              <li key={h.days} className="flex items-start gap-2">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" />
                <span>
                  {h.days}
                  <br />
                  <span className="text-white/50">{h.time}</span>
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-3 overflow-hidden rounded-xl ring-1 ring-white/10">
            <iframe
              title="Princeton Auto Center location"
              src={businessInfo.mapEmbedSrc}
              className="h-24 w-full"
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-3">
        <div className="container-px mx-auto flex max-w-7xl flex-col items-center justify-between gap-1 text-xs text-white/50 sm:flex-row">
          <p className="flex flex-wrap items-center justify-center gap-1 text-center sm:justify-start">
            <span>&copy; {year} Princeton Auto Center. All rights reserved.</span>
            <span className="inline-flex items-center gap-1">
              Developed with <Heart className="h-3 w-3 fill-brand-red text-brand-red" /> by{" "}
              <a
                href="https://technicmentors.com"
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-white/70 hover:text-brand-red"
              >
                Technic Mentors
              </a>
            </span>
          </p>
          <div className="flex gap-3">
            <span>Privacy Policy</span>
            <span>Terms &amp; Conditions</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
