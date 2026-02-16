"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import MobileNav from "@/components/interactive/MobileNav";

const navLinks = [
  { href: "/about", label: "À propos" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="header">
      <div className="header__inner">
        <Link href="/" className="logo">
          <Image
            src="/x86/logo-x86.svg"
            alt="x84"
            width={90}
            height={30}
            className="logo__img"
          />
        </Link>
        <MobileNav pathname={pathname} links={navLinks} />
        <div className="header__actions">
          <Link href="/contact" className="btn btn--ghost">
            Contact
          </Link>
          <Link href="/contact" className="btn btn--primary">
            Commencer <span className="btn__arrow">&rarr;</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
