import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import Newsletter from "@/components/home/Newsletter";
import { galleryImages, images } from "@/lib/site";

export const metadata: Metadata = { title: "Gallery" };

export default function GalleryPage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <Image src={images.friends} alt="Volunteers smiling together" fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/45 to-black/10" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
          <span className="badge badge-secondary border-none font-semibold">Our Moments</span>
          <h1 className="mt-4 text-white">Community <span className="text-secondary">Gallery</span></h1>
          <p className="mt-3 max-w-xl text-white/90">
            Photographs from cleanups, plantation drives, donation camps and charity events our
            volunteers made happen.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {galleryImages.map((image) => (
            <figure key={image.caption} className="group relative aspect-[4/3] overflow-hidden rounded-box">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-4 pb-3 pt-12 text-sm font-medium text-white">
                {image.caption}
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-12 rounded-box bg-secondary/60 px-6 py-10 text-center">
          <h2>Be in the Next Photo</h2>
          <p className="mx-auto mt-2 max-w-xl opacity-75">
            Join an upcoming event and help your community write its next story.
          </p>
          <Link href="/upcoming-events" className="btn btn-primary mt-5">
            Explore Events <FiArrowRight />
          </Link>
        </div>
      </section>

      <Newsletter />
    </>
  );
}
