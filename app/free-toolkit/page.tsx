import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free Toolkit — 7 AI Tools Under $47 That Replace Your $500/mo Stack",
  description: "Download the free Digital Entrepreneur Toolkit. 7 AI tools under $47 that replace your expensive software stack. Real tools, real results.",
};

const tools = [
  { name: "GetResponse", use: "Email marketing + landing pages", price: "$19/mo", replaces: "ActiveCampaign ($149/mo)", link: "/go/getresponse" },
  { name: "Systeme.io", use: "Funnels + courses + email + affiliates", price: "Free–$97/mo", replaces: "ClickFunnels + Kajabi ($300+/mo)", link: "/go/systeme" },
  { name: "n8n (self-hosted)", use: "Automation workflows", price: "$0 (VPS cost)", replaces: "Zapier ($50+/mo)", link: "/go/n8n" },
  { name: "Claude AI", use: "Content, strategy, copywriting", price: "$20/mo", replaces: "Jasper + copywriter ($200+/mo)", link: "/go/claude" },
  { name: "Canva Pro", use: "Graphics + social media", price: "$15/mo", replaces: "Designer ($500+/mo)", link: "/go/canva" },
  { name: "Bunny.net", use: "Video hosting + CDN", price: "~$10/mo", replaces: "Vimeo Pro ($75/mo)", link: "/go/bunny" },
  { name: "Plausible Analytics", use: "Privacy-first site analytics", price: "$9/mo", replaces: "Google Analytics (complex + privacy issues)", link: "/go/plausible" },
];

export default function FreeToolkitPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16">
      {/* Header */}
      <div className="text-center mb-12">
        <div className="badge bg-[#FF6B2B]/10 text-[#FF6B2B] mb-4 inline-block">100% Free</div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-[#F5F0E8] mb-5">
          The Digital Entrepreneur Toolkit
        </h1>
        <p className="text-xl text-[#F5F0E8]/60 max-w-2xl mx-auto">
          7 AI tools under $47 that replace a $500+/month software stack.
          These are the exact tools we use across our businesses.
        </p>
      </div>

      {/* Value bar */}
      <div className="bg-[#1A1D27] border border-[#FF6B2B]/20 rounded-xl p-6 mb-10 text-center">
        <p className="text-[#F5F0E8]/50 text-sm mb-2">Total stack replacement value</p>
        <div className="flex items-center justify-center gap-4">
          <div>
            <p className="text-[#EF4444] text-3xl font-extrabold line-through opacity-60">$1,074/mo</p>
            <p className="text-[#F5F0E8]/40 text-xs">Old software stack</p>
          </div>
          <div className="text-[#F5F0E8]/30 text-2xl">→</div>
          <div>
            <p className="text-[#22C55E] text-3xl font-extrabold">$73/mo</p>
            <p className="text-[#F5F0E8]/40 text-xs">With this toolkit</p>
          </div>
        </div>
      </div>

      {/* Tools list */}
      <div className="space-y-4 mb-12">
        {tools.map((t, i) => (
          <div key={t.name} className="card flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center font-extrabold text-white text-sm flex-shrink-0"
                 style={{ background: "linear-gradient(135deg,#FF6B2B,#F5A623)" }}>
              {i + 1}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span className="text-[#F5F0E8] font-bold">{t.name}</span>
                <span className="badge bg-[#22C55E]/10 text-[#22C55E] text-xs">{t.price}</span>
              </div>
              <p className="text-[#F5F0E8]/60 text-sm">{t.use}</p>
              <p className="text-[#F5F0E8]/30 text-xs mt-0.5">Replaces: {t.replaces}</p>
            </div>
            <a href={t.link}
              className="btn-outline text-sm py-2 px-4 flex-shrink-0 whitespace-nowrap">
              Get It →
            </a>
          </div>
        ))}
      </div>

      {/* Email capture */}
      <div className="bg-[#1A1D27] border border-[#FF6B2B]/20 rounded-xl p-8">
        <div className="text-center mb-6">
          <div className="badge bg-[#FF6B2B]/10 text-[#FF6B2B] mb-3 inline-block">Get The Full PDF Guide</div>
          <h2 className="text-2xl font-bold text-[#F5F0E8] mb-2">
            Download the Complete Toolkit
          </h2>
          <p className="text-[#F5F0E8]/60">
            Get the full PDF with setup guides, affiliate links, and the exact configurations we use — plus weekly launch picks every Monday.
          </p>
        </div>
        <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" action="/api/subscribe" method="POST">
          <input type="email" name="email" placeholder="Your email address" required
            className="flex-1 bg-[#0F1117] border border-[#252836] text-[#F5F0E8] rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#FF6B2B] placeholder:text-[#F5F0E8]/30"/>
          <button type="submit" className="btn-primary whitespace-nowrap">
            Send Me the PDF →
          </button>
        </form>
        <p className="text-[#F5F0E8]/30 text-xs text-center mt-3">No spam. Unsubscribe anytime.</p>
      </div>

      {/* Cross-promo */}
      <div className="mt-12 text-center">
        <p className="text-[#F5F0E8]/40 text-sm mb-4">Want to learn how to build a full business with these tools?</p>
        <a href="https://workwithallan.com" target="_blank" className="btn-primary">
          Work With Allan — The AI Business OS →
        </a>
      </div>
    </div>
  );
}
