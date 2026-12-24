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
  { href: "/reminders", label: "Reminders" },
  { href: "/maintenance", label: "Maintenance" },
  { href: "/visits", label: "Site visits" },
  { href: "/complaints", label: "Complaints" },
  { href: "/tasks", label: "Tasks" },
  { href: "/warranties", label: "Warranties" },
  { href: "/amc", label: "AMC" },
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
