import type { Metadata } from "next";
import Image from "next/image";
import { FiClock, FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import ContactForm from "@/components/home/ContactForm";
import { images, siteConfig } from "@/lib/site";

export const metadata: Metadata = { title: "Contact Us" };

const cards = [
  { Icon: FiMapPin, title: "Our Office", lines: [siteConfig.address] },
  { Icon: FiPhone, title: "Call Us", lines: [siteConfig.phone, "Sat – Thu, 9 AM – 6 PM"] },
  { Icon: FiMail, title: "Email Us", lines: [siteConfig.email, "We reply within 2 working days"] },
  { Icon: FiClock, title: "Volunteer Hours", lines: ["Friday – Saturday", "7 AM – 12 PM (event days)"] },
];

export default function ContactPage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <Image src={images.hands} alt="Volunteers handing out supplies" fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/45 to-black/10" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
          <span className="badge badge-secondary border-none font-semibold">Get in Touch</span>
          <h1 className="mt-4 text-white">Contact <span className="text-secondary">Us</span></h1>
          <p className="mt-3 max-w-xl text-white/90">
            Questions about an event, volunteering, or organizing with us? We would love to hear from you.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map(({ Icon, title, lines }) => (
            <article key={title} className="rounded-box border border-base-300 bg-base-100 p-6 text-center shadow-sm">
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-secondary-content">
                <Icon size={22} />
              </span>
              <h3 className="mt-3">{title}</h3>
              {lines.map((line) => (
                <p key={line} className="mt-1 text-sm opacity-75">{line}</p>
              ))}
            </article>
          ))}
        </div>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-[2fr_1fr]">
          <ContactForm />
          <div className="relative aspect-[4/3] overflow-hidden rounded-box lg:aspect-auto lg:h-full lg:min-h-[420px]">
            <Image src={images.team} alt="TogetherWe team planning an event" fill sizes="(max-width: 1024px) 100vw, 33vw" className="object-cover" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-5 pb-4 pt-14 text-white">
              <p className="font-heading font-bold">Visit us in Mirpur 10</p>
              <p className="text-sm text-white/85">{siteConfig.address}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
