import Link from "next/link";
import { FaFacebookF, FaLinkedinIn, FaXTwitter, FaYoutube } from "react-icons/fa6";
import { FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import CopyrightYear from "@/components/layout/CopyrightYear";
import Logo from "@/components/layout/Logo";
import { siteConfig } from "@/lib/site";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/upcoming-events", label: "Upcoming Events" },
  { href: "/about", label: "About" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

const socials = [
  { href: "https://facebook.com", label: "Facebook", Icon: FaFacebookF },
  { href: "https://x.com", label: "X", Icon: FaXTwitter },
  { href: "https://youtube.com", label: "YouTube", Icon: FaYoutube },
  { href: "https://linkedin.com", label: "LinkedIn", Icon: FaLinkedinIn },
];

export default function Footer() {
  return (
    <footer className="bg-neutral text-neutral-content">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo light />
          <p className="mt-3 text-sm opacity-80">{siteConfig.tagline}</p>
          <p className="mt-2 text-sm opacity-80">
            A community-driven platform to bring people together for social good and positive change.
          </p>
          <div className="mt-4 flex gap-2">
            {socials.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-primary hover:text-primary-content"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        <nav aria-label="Quick links">
          <h3 className="text-base text-white">Quick Links</h3>
          <ul className="mt-3 space-y-2 text-sm">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="opacity-80 transition-opacity hover:opacity-100">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Get involved">
          <h3 className="text-base text-white">Get Involved</h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link href="/create-event" className="opacity-80 hover:opacity-100">Create Event</Link></li>
            <li><Link href="/manage-events" className="opacity-80 hover:opacity-100">Manage Events</Link></li>
            <li><Link href="/joined-events" className="opacity-80 hover:opacity-100">Joined Events</Link></li>
            <li><Link href="/register" className="opacity-80 hover:opacity-100">Become a Volunteer</Link></li>
          </ul>
        </nav>

        <div>
          <h3 className="text-base text-white">Contact Us</h3>
          <ul className="mt-3 space-y-3 text-sm opacity-80">
            <li className="flex gap-2"><FiMapPin className="mt-0.5 shrink-0" /> {siteConfig.address}</li>
            <li className="flex gap-2"><FiPhone className="mt-0.5 shrink-0" /> {siteConfig.phone}</li>
            <li className="flex gap-2"><FiMail className="mt-0.5 shrink-0" /> {siteConfig.email}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-sm opacity-80">
        © <CopyrightYear /> {siteConfig.name}. All rights reserved.
      </div>
    </footer>
  );
}
