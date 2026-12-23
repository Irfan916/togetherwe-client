import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiHeart, FiTarget, FiUsers } from "react-icons/fi";
import Newsletter from "@/components/home/Newsletter";
import { initials } from "@/lib/format";
import { images, siteConfig } from "@/lib/site";

export const metadata: Metadata = { title: "About Us" };

const values = [
  {
    Icon: FiHeart,
    title: "Compassion First",
    text: "Every event starts with one neighbour caring about another, from winter clothes to blood donation.",
  },
  {
    Icon: FiUsers,
    title: "Community Powered",
    text: "Anyone can organize an event, and anyone can join. TogetherWe simply brings people together.",
  },
  {
    Icon: FiTarget,
    title: "Real, Local Impact",
    text: "Small actions in Mirpur, Mohammadpur, Dhanmondi and beyond add up to big changes for Dhaka.",
  },
];

const team = [
  { name: "Irfanul Karim", role: "Founder & Community Lead" },
  { name: "Tanvir Hasan", role: "Volunteer Coordinator" },
  { name: "Rafiul Islam", role: "Events Manager" },
  { name: "Nusrat Jahan", role: "Outreach Lead" },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <Image src={images.community} alt="Community members gathered together" fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/45 to-black/10" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
          <span className="badge badge-secondary border-none font-semibold">About TogetherWe</span>
          <h1 className="mt-4 max-w-2xl text-white">Together for a Better Tomorrow</h1>
          <p className="mt-3 max-w-xl text-white/90">
            We are a community-driven platform that helps people discover, organize and join social
            service events in their local area.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2">
        <div className="relative aspect-[4/3] overflow-hidden rounded-box">
          <Image src={images.volunteers} alt="Volunteers working together" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
        </div>
        <div>
          <p className="font-semibold uppercase tracking-wide text-primary">Our Story</p>
          <h2 className="mt-2">Small Actions. Big Changes.</h2>
          <p className="mt-4 leading-relaxed opacity-85">
            TogetherWe began with a simple observation: many people want to help their community, but
            they do not know where to start or who else is already organizing. A winter clothes
            distribution in Mirpur, a blanket drive in Mohammadpur, a tree plantation by the lake —
            these events were happening, just hard to find.
          </p>
          <p className="mt-3 leading-relaxed opacity-85">
            So we built one place where any neighbour can create an event, invite volunteers, and
            track who is joining. Today our volunteers run cleanups, plantation drives, food
            distribution and charity events across Dhaka.
          </p>
          <Link href="/upcoming-events" className="btn btn-primary mt-6">
            Join an Event <FiArrowRight />
          </Link>
        </div>
      </section>

      <section className="bg-base-200 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-2 gap-6 text-center lg:grid-cols-4">
            {siteConfig.stats.map((stat) => (
              <div key={stat.label}>
                <p className="font-heading text-4xl font-bold text-primary">{stat.value}</p>
                <p className="mt-1 opacity-70">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="mb-10 text-center">
          <p className="font-semibold uppercase tracking-wide text-primary">What We Believe</p>
          <h2 className="mt-2">Our Values</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {values.map(({ Icon, title, text }) => (
            <article key={title} className="rounded-box border border-base-300 bg-base-100 p-6 text-center shadow-sm">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-secondary text-secondary-content">
                <Icon size={24} />
              </span>
              <h3 className="mt-4">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed opacity-75">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <div className="mb-10 text-center">
          <p className="font-semibold uppercase tracking-wide text-primary">Meet the Team</p>
          <h2 className="mt-2">People Behind TogetherWe</h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member) => (
            <article key={member.name} className="rounded-box border border-base-300 bg-base-100 p-6 text-center shadow-sm">
              <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-primary text-2xl font-bold text-primary-content">
                {initials(member.name)}
              </span>
              <h3 className="mt-4">{member.name}</h3>
              <p className="mt-1 text-sm opacity-70">{member.role}</p>
            </article>
          ))}
        </div>
      </section>

      <Newsletter />
    </>
  );
}
