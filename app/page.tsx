import Link from "next/link";
import EmailOptIn from "@/components/EmailOptIn";
import TelegramCTA from "@/components/TelegramCTA";
import StarRating from "@/components/StarRating";

const featuredReviews = [
  { slug: "synthetic-ai-commercial", title: "Synthetic AI Commercial", rating: 4.2, platform: "JVZoo", category: "AI Tools", verdict: "Solid AI agent builder with real commercial use cases.", price: "$27" },
  { slug: "affiliate-automation-academy", title: "Affiliate Automation Academy", rating: 3.8, platform: "JVZoo", category: "Training", verdict: "Good foundational training for beginners. Moderate upsells.", price: "$17" },
  { slug: "locus-pro", title: "LOCUS Pro", rating: 4.0, platform: "JVZoo", category: "SEO", verdict: "Interesting traffic method. Results vary by niche.", price: "$37" },
];

const categories = [
  { slug: "ai-tools", label: "AI Tools", count: 24, icon: "🤖" },
  { slug: "email-marketing", label: "Email Marketing", count: 18, icon: "📧" },
  { slug: "funnel-builders", label: "Funnel Builders", count: 15, icon: "🔧" },
  { slug: "affiliate-training", label: "Affiliate Training", count: 31, icon: "📚" },
  { slug: "video-software", label: "Video Software", count: 12, icon: "🎬" },
  { slug: "seo-traffic", label: "SEO & Traffic", count: 20, icon: "📈" },
];

const platforms = [
  { name: "WarriorPlus", color: "#FF6B2B", desc: "Fast-moving launches, 100% FE commissions" },
  { name: "JVZoo", color: "#F5A623", desc: "AI tools, software, automation" },
  { name: "ClickBank", color: "#22C55E", desc: "Evergreen offers, $50–$218/sale" },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#0F1117]">
        <div className="absolute inset-0 opacity-20"
             style={{ background: "radial-gradient(ellipse at 60% 0%, #FF6B2B33 0%, transparent 60%), radial-gradient(ellipse at 0% 100%, #F5A62322 0%, transparent 50%)" }}/>
        <div className="section relative z-10 text-center py-24">
          <div className="badge bg-[#FF6B2B]/10 text-[#FF6B2B] mb-6 inline-block">
            Honest Reviews — Zero Hype
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#F5F0E8] leading-tight mb-6">
            Stop Buying Digital Products<br/>
            <span style={{ background: "linear-gradient(90deg,#FF6B2B,#F5A623)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              Blind.
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-[#F5F0E8]/60 max-w-2xl mx-auto mb-8">
            We review every major launch on WarriorPlus, JVZoo, and ClickBank before you spend a dollar.
            Real tests. Real results. No fluff.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/review" className="btn-primary text-base px-8 py-3.5">
              Browse All Reviews →
            </Link>
            <Link href="/free-toolkit" className="btn-outline text-base px-8 py-3.5">
              Get Free Toolkit
            </Link>
          </div>
          <p className="mt-5 text-[#F5F0E8]/30 text-sm">
            Join 1,000+ subscribers getting weekly launch picks every Monday
          </p>
        </div>
      </section>

      {/* Platforms */}
      <section className="border-y border-[#252836] bg-[#080A0E]">
        <div className="section py-10">
          <p className="text-center text-[#F5F0E8]/40 text-xs font-bold uppercase tracking-widest mb-6">
            We cover products from
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {platforms.map(p => (
              <div key={p.name} className="flex items-center gap-2 bg-[#1A1D27] border border-[#252836] rounded-full px-5 py-2.5">
                <div className="w-2 h-2 rounded-full" style={{ background: p.color }}/>
                <span className="text-[#F5F0E8] font-semibold text-sm">{p.name}</span>
                <span className="text-[#F5F0E8]/40 text-xs hidden sm:block">— {p.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Reviews */}
      <section className="section">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-[#F5F0E8]">Latest Reviews</h2>
          <Link href="/review" className="text-[#FF6B2B] text-sm font-semibold hover:underline">View all →</Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredReviews.map(r => (
            <Link key={r.slug} href={`/review/${r.slug}`}
              className="card hover:border-[#FF6B2B]/40 transition-all group">
              <div className="flex items-center justify-between mb-3">
                <span className="badge bg-[#FF6B2B]/10 text-[#FF6B2B]">{r.platform}</span>
                <span className="badge bg-[#252836] text-[#F5F0E8]/60">{r.category}</span>
              </div>
              <h3 className="text-[#F5F0E8] font-bold text-lg mb-2 group-hover:text-[#FF6B2B] transition-colors">
                {r.title}
              </h3>
              <StarRating rating={r.rating}/>
              <p className="text-[#F5F0E8]/60 text-sm mt-3">{r.verdict}</p>
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-[#252836]">
                <span className="text-[#F5A623] font-bold">{r.price}</span>
                <span className="text-[#FF6B2B] text-sm font-semibold">Read Review →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Email opt-in */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <EmailOptIn variant="banner"/>
      </div>

      {/* Categories */}
      <section className="section">
        <h2 className="text-2xl font-bold text-[#F5F0E8] mb-8">Browse by Category</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map(c => (
            <Link key={c.slug} href={`/category/${c.slug}`}
              className="card text-center hover:border-[#FF6B2B]/40 transition-all group">
              <div className="text-3xl mb-2">{c.icon}</div>
              <p className="text-[#F5F0E8] font-semibold text-sm group-hover:text-[#FF6B2B] transition-colors">{c.label}</p>
              <p className="text-[#F5F0E8]/40 text-xs mt-1">{c.count} reviews</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Telegram */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <TelegramCTA/>
      </div>

      {/* About Allan */}
      <section className="section">
        <div className="card max-w-3xl mx-auto flex flex-col sm:flex-row gap-8 items-start">
          <div className="w-20 h-20 rounded-full flex-shrink-0 flex items-center justify-center text-3xl font-extrabold text-white"
               style={{ background: "linear-gradient(135deg,#FF6B2B,#F5A623)" }}>
            A
          </div>
          <div>
            <div className="badge bg-[#FF6B2B]/10 text-[#FF6B2B] mb-2 inline-block">From the Founder</div>
            <h2 className="text-xl font-bold text-[#F5F0E8] mb-3">I built this because I got burned — just like you.</h2>
            <p className="text-[#F5F0E8]/70 text-sm leading-relaxed mb-3">
              My first business was Core Genius Marketing. It didn&apos;t survive. But the lessons did.
              From those ashes I built Apex Spark Media, The K9 Leader, and 5 other income streams —
              from Mauritius, with AI, and a 2-person team.
            </p>
            <p className="text-[#F5F0E8]/70 text-sm leading-relaxed mb-4">
              Every review on this site is written with one question: <strong className="text-[#F5F0E8]">&ldquo;Would I spend my own money on this?&rdquo;</strong> If not, I&apos;ll tell you exactly why.
            </p>
            <Link href="/about" className="text-[#FF6B2B] font-semibold text-sm hover:underline">Read my full story →</Link>
          </div>
        </div>
      </section>

      {/* Cross-promo */}
      <section className="bg-[#080A0E] border-y border-[#252836] mt-10">
        <div className="section text-center py-14">
          <div className="badge bg-[#F5A623]/10 text-[#F5A623] mb-4 inline-block">Ready to Build Your Own?</div>
          <h2 className="text-3xl font-bold text-[#F5F0E8] mb-4">
            Stop promoting other people&apos;s products.<br/>Build your own business.
          </h2>
          <p className="text-[#F5F0E8]/60 max-w-xl mx-auto mb-8">
            The AI Business OS — Allan&apos;s complete system for building a 5-figure online business using AI, automation, and digital products.
          </p>
          <a href="https://workwithallan.com" target="_blank"
            className="btn-primary text-base px-8 py-3.5">
            Work With Allan →
          </a>
        </div>
      </section>
    </>
  );
}
