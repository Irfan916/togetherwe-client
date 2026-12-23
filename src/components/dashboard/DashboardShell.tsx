"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FiGrid, FiLogOut, FiPlusCircle, FiSettings, FiTool, FiUsers } from "react-icons/fi";
import { toast } from "react-toastify";
import { signOut } from "@/lib/auth-client";

const links = [
  { href: "/dashboard", label: "Dashboard", Icon: FiGrid },
  { href: "/create-event", label: "Create Event", Icon: FiPlusCircle },
  { href: "/manage-events", label: "Manage Events", Icon: FiTool },
  { href: "/joined-events", label: "Joined Events", Icon: FiUsers },
  { href: "/profile", label: "Profile Settings", Icon: FiSettings },
];

export default function DashboardShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    await signOut();
    toast.success("Logged out. See you soon!");
    router.push("/");
    router.refresh();
  };

  return (
    <section className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[260px_1fr]">
      <aside className="h-fit rounded-box bg-neutral p-4 text-neutral-content lg:sticky lg:top-24">
        <nav aria-label="Dashboard">
          <ul className="flex gap-2 overflow-x-auto lg:flex-col lg:overflow-visible">
            {links.map(({ href, label, Icon }) => {
              const active = pathname === href || pathname.startsWith(`${href}/`);
              return (
                <li key={href} className="shrink-0 lg:shrink">
                  <Link
                    href={href}
                    className={`flex items-center gap-3 whitespace-nowrap rounded-full px-4 py-3 font-medium transition-colors ${
                      active ? "bg-primary text-primary-content" : "hover:bg-white/10"
                    }`}
                  >
                    <Icon /> {label}
                  </Link>
                </li>
              );
            })}
            <li className="shrink-0 lg:mt-4 lg:shrink lg:border-t lg:border-white/10 lg:pt-4">
              <button
                type="button"
                onClick={handleLogout}
                className="flex w-full items-center gap-3 whitespace-nowrap rounded-full px-4 py-3 font-medium transition-colors hover:bg-white/10"
              >
                <FiLogOut /> Logout
              </button>
            </li>
          </ul>
        </nav>
        <p className="mt-8 hidden px-4 font-heading text-lg italic opacity-80 lg:block">
          Together for a Better Community
        </p>
      </aside>

      <div className="min-w-0">
        <div className="mb-6 rounded-box bg-secondary/60 px-6 py-6">
          <h1 className="!text-3xl">{title}</h1>
          <p className="mt-1 opacity-75">{subtitle}</p>
        </div>
        {children}
      </div>
    </section>
  );
}
