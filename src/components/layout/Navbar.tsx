"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { FiLogIn, FiLogOut, FiMenu, FiX } from "react-icons/fi";
import { toast } from "react-toastify";
import Logo from "@/components/layout/Logo";
import ThemeToggle from "@/components/ui/ThemeToggle";
import { signOut, useSession } from "@/lib/auth-client";
import { initials } from "@/lib/format";

const links = [
  { href: "/", label: "Home" },
  { href: "/upcoming-events", label: "Upcoming Events" },
  { href: "/about", label: "About" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

const dashboardLinks = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/create-event", label: "Create Event" },
  { href: "/manage-events", label: "Manage Events" },
  { href: "/joined-events", label: "Joined Events" },
  { href: "/profile", label: "Profile Settings" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const [open, setOpen] = useState(false);
  const user = session?.user;

  const handleLogout = async () => {
    await signOut();
    toast.success("Logged out. See you soon!");
    setOpen(false);
    router.push("/");
    router.refresh();
  };

  const linkClass = (href: string) =>
    `rounded-full px-4 py-2 text-sm font-medium transition-colors ${
      pathname === href
        ? "bg-primary text-primary-content"
        : "text-base-content hover:bg-base-200"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-base-300 bg-base-100/95 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6" aria-label="Main">
        <Logo />

        <ul className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className={linkClass(link.href)}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          {isPending ? (
            <span className="skeleton h-10 w-24 rounded-full" aria-hidden="true" />
          ) : user ? (
            <>
              <div className="dropdown dropdown-end">
                <button
                  type="button"
                  tabIndex={0}
                  className="btn btn-ghost btn-circle avatar"
                  title={user.name}
                  aria-label={`Account menu for ${user.name}`}
                >
                  {user.image ? (
                    <span className="relative block h-10 w-10 overflow-hidden rounded-full">
                      <Image src={user.image} alt={user.name} fill sizes="40px" className="object-cover" />
                    </span>
                  ) : (
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary font-semibold text-primary-content">
                      {initials(user.name)}
                    </span>
                  )}
                </button>
                <ul tabIndex={0} className="menu dropdown-content z-50 mt-3 w-56 rounded-box border border-base-300 bg-base-100 p-2 shadow-lg">
                  <li className="menu-title">
                    <span className="truncate">{user.name}</span>
                    <span className="truncate text-xs font-normal opacity-70">{user.email}</span>
                  </li>
                  {dashboardLinks.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href}>{link.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
              <button type="button" onClick={handleLogout} className="btn btn-primary hidden sm:inline-flex">
                <FiLogOut /> Logout
              </button>
            </>
          ) : (
            <Link href="/login" className="btn btn-primary">
              <FiLogIn /> Login
            </Link>
          )}
          <button
            type="button"
            className="btn btn-ghost btn-circle lg:hidden"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-base-300 px-4 py-3 lg:hidden">
          <ul className="flex flex-col gap-1">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={`block ${linkClass(link.href)}`} onClick={() => setOpen(false)}>
                  {link.label}
                </Link>
              </li>
            ))}
            {user &&
              dashboardLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={`block ${linkClass(link.href)}`} onClick={() => setOpen(false)}>
                    {link.label}
                  </Link>
                </li>
              ))}
            {user && (
              <li>
                <button type="button" onClick={handleLogout} className="btn btn-primary mt-2 w-full">
                  <FiLogOut /> Logout
                </button>
              </li>
            )}
          </ul>
        </div>
      )}
    </header>
  );
}
