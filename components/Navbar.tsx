"use client";
import Link from "next/link";
import Logo from "./Logo";
import { useState } from "react";

const links = [
  { href: "/review", label: "Reviews" },
  { href: "/best", label: "Best Of" },
  { href: "/vs", label: "Comparisons" },
  { href: "/category", label: "Categories" },
  { href: "/about", label: "About" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#0F1117]/95 backdrop-blur border-b border-[#252836]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link href="/" onClick={() => setOpen(false)}>
          <Logo size="sm" />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6">
          {links.map(l => (
            <Link key={l.href} href={l.href}
              className="text-sm text-[#F5F0E8]/70 hover:text-[#FF6B2B] transition-colors font-medium">
              {l.label}
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Link href="https://t.me/digitalentrepreneurmethod" target="_blank"
            className="text-sm text-[#F5F0E8]/60 hover:text-[#F5F0E8] transition-colors">
            Telegram ↗
          </Link>
          <Link href="/free-toolkit"
            className="btn-primary text-sm py-2 px-4">
            Free Toolkit
          </Link>
        </div>

        {/* Mobile toggle */}
        <button onClick={() => setOpen(!open)}
          className="md:hidden text-[#F5F0E8]/70 hover:text-[#F5F0E8]">
          {open ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/>
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16"/>
            </svg>
          )}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-[#252836] bg-[#0F1117] px-4 py-4 flex flex-col gap-4">
          {links.map(l => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)}
              className="text-[#F5F0E8]/80 hover:text-[#FF6B2B] font-medium">
              {l.label}
            </Link>
          ))}
          <Link href="/free-toolkit" onClick={() => setOpen(false)}
            className="btn-primary text-sm justify-center mt-2">
            Get Free Toolkit
          </Link>
        </div>
      )}
    </header>
  );
}
