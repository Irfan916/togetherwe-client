import Link from "next/link";
import { FaLeaf } from "react-icons/fa";
import { siteConfig } from "@/lib/site";

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label={`${siteConfig.name} home`}>
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-content">
        <FaLeaf size={18} />
      </span>
      <span className={`font-heading text-xl font-bold ${light ? "text-white" : "text-base-content"}`}>
        Together<span className="text-primary">We</span>
      </span>
    </Link>
  );
}
