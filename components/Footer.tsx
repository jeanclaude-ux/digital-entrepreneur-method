import Link from "next/link";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="border-t border-[#252836] bg-[#080A0E] mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

          {/* Brand */}
          <div className="md:col-span-2">
            <Logo size="md" />
            <p className="mt-4 text-[#F5F0E8]/50 text-sm leading-relaxed max-w-sm">
              Honest reviews of digital marketing tools, AI software, and online business courses.
              Built by a real entrepreneur from Mauritius who has been in the trenches since Core Genius Marketing — and rebuilt from scratch.
            </p>
            <div className="flex gap-3 mt-5">
              <a href="https://t.me/digitalentrepreneurmethod" target="_blank"
                className="bg-[#1A1D27] border border-[#252836] text-[#F5F0E8]/70 hover:text-[#FF6B2B] hover:border-[#FF6B2B] text-xs font-semibold px-4 py-2 rounded-lg transition-all">
                Telegram Channel ↗
              </a>
              <a href="/free-toolkit"
                className="bg-gradient-to-r from-[#FF6B2B] to-[#F5A623] text-white text-xs font-semibold px-4 py-2 rounded-lg hover:opacity-90 transition-all">
                Free Toolkit
              </a>
            </div>
          </div>

          {/* Reviews */}
          <div>
            <h4 className="text-[#F5F0E8] font-semibold text-sm mb-4 uppercase tracking-widest">Reviews</h4>
            <ul className="space-y-2.5">
              {[
                { href: "/category/ai-tools", label: "AI Tools" },
                { href: "/category/email-marketing", label: "Email Marketing" },
                { href: "/category/funnel-builders", label: "Funnel Builders" },
                { href: "/category/affiliate-training", label: "Affiliate Training" },
                { href: "/best", label: "Best Of Lists" },
              ].map(l => (
                <li key={l.href}>
                  <Link href={l.href} className="text-[#F5F0E8]/50 hover:text-[#FF6B2B] text-sm transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* About */}
          <div>
            <h4 className="text-[#F5F0E8] font-semibold text-sm mb-4 uppercase tracking-widest">About</h4>
            <ul className="space-y-2.5">
              {[
                { href: "/about", label: "Our Story" },
                { href: "/about#allan", label: "Meet Allan" },
                { href: "/free-toolkit", label: "Free Toolkit" },
                { href: "/disclosure", label: "Affiliate Disclosure" },
                { href: "/privacy", label: "Privacy Policy" },
              ].map(l => (
                <li key={l.href}>
                  <Link href={l.href} className="text-[#F5F0E8]/50 hover:text-[#FF6B2B] text-sm transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-[#252836] flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[#F5F0E8]/30 text-xs">
            © {new Date().getFullYear()} Digital Entrepreneur Method. All rights reserved.
          </p>
          <p className="text-[#F5F0E8]/30 text-xs text-center">
            This site contains affiliate links. We may earn a commission at no extra cost to you.{" "}
            <Link href="/disclosure" className="underline hover:text-[#FF6B2B]">Full disclosure →</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
