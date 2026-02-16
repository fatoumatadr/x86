"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

interface NavLink {
  href: string;
  label: string;
}

interface MobileNavProps {
  pathname: string;
  links: NavLink[];
}

export default function MobileNav({ pathname, links }: MobileNavProps) {
  const [open, setOpen] = useState(false);

  // Close on route change
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <>
      <nav className={`nav${open ? " open" : ""}`} id="nav">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={pathname === link.href ? "nav--active" : ""}
            onClick={() => setOpen(false)}
          >
            {link.label}
          </Link>
        ))}
      </nav>
      <button
        className={`nav-toggle${open ? " active" : ""}`}
        aria-label="Menu"
        onClick={() => setOpen(!open)}
      >
        <span></span>
        <span></span>
      </button>
    </>
  );
}
