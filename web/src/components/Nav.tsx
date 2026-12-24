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
  { href: "/price-list", label: "Price list" },
  { href: "/quotations", label: "Quotations" },
  { href: "/purchases", label: "Purchases" },
  { href: "/spare-parts", label: "Spare parts" },
  { href: "/inventory", label: "Inventory" },
  { href: "/components", label: "Components" },
  { href: "/costs", label: "Costs" },
  { href: "/firmware", label: "Firmware" },
  { href: "/deployments", label: "Deployments" },
  { href: "/configurations", label: "Configurations" },
  { href: "/monitoring", label: "Monitoring" },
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
