"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Overview" },
  { href: "/customers", label: "Customers" },
  { href: "/sites", label: "Sites" },
  { href: "/products", label: "Products" },
  { href: "/devices", label: "Devices" },
  { href: "/incidents", label: "Incidents" },
];

export function Nav() {
  const pathname = usePathname();
  return (
    <nav className="nav">
      {links.map((link) => {
        const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
        return (
          <Link key={link.href} href={link.href} className={active ? "nav-link active" : "nav-link"}>
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
