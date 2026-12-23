import Image from "next/image";
import { images, siteConfig } from "@/lib/site";

export default function AuthShell({ children }: { children: React.ReactNode }) {
  return (
    <section className="mx-auto grid max-w-7xl lg:grid-cols-2">
      <div className="relative hidden min-h-[720px] overflow-hidden lg:block">
        <Image src={images.hero} alt="Volunteers planting a tree together" fill priority sizes="50vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />
        <div className="relative flex h-full flex-col justify-end p-10 text-white">
          <h2 className="text-white">
            Small Actions.
            <span className="block text-secondary">Big Changes.</span>
          </h2>
          <p className="mt-3 max-w-md text-white/90">
            Join hands with your community to build a kinder, greener and healthier society.
          </p>
          <dl className="mt-8 grid grid-cols-4 gap-4 rounded-box bg-black/35 p-5 text-center backdrop-blur">
            {siteConfig.stats.map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-heading text-xl font-bold">{stat.value}</dd>
                <dd className="text-xs text-white/80">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <div className="flex items-center justify-center px-4 py-12 sm:px-6">
        <div className="w-full max-w-md">{children}</div>
      </div>
    </section>
  );
}
