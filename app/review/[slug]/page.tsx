import { Metadata } from "next";
import Link from "next/link";
import EmailOptIn from "@/components/EmailOptIn";
import TelegramCTA from "@/components/TelegramCTA";
import StarRating from "@/components/StarRating";

// Sample review data — will be replaced by database/MDX
const sampleReview = {
  title: "Synthetic AI Commercial — Honest Review",
  product: "Synthetic AI Commercial",
  platform: "JVZoo",
  category: "AI Tools",
  rating: 4.2,
  verdict: "RECOMMENDED WITH CAVEATS",
  verdictColor: "#F5A623",
  price: { fe: "$27", oto1: "$47", oto2: "$97", oto3: "$197" },
  commission: "50%",
  affiliateUrl: "/go/synthetic-ai-commercial",
  publishedAt: "April 25, 2026",
  updatedAt: "April 25, 2026",
  summary: "Synthetic AI Commercial lets you deploy AI agents that can handle customer engagement, answer questions, and automate sales conversations. The front-end is genuinely useful for digital marketers who want to add AI chat to their offers.",
  pros: [
    "Intuitive interface — no coding required",
    "Commercial license included on FE",
    "Solid AI response quality for the price",
    "Good for client work / freelancers",
    "Responsive support during launch period",
  ],
  cons: [
    "OTO stack is aggressive (4 upsells)",
    "Full feature set requires OTO1 ($47)",
    "Limited integrations on base plan",
    "Documentation could be more detailed",
  ],
  scores: [
    { label: "Value for Money", score: 4.5 },
    { label: "Ease of Use", score: 4.0 },
    { label: "Feature Set", score: 3.8 },
    { label: "Support", score: 4.2 },
    { label: "Upsell Pressure", score: 3.5 },
  ],
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return {
    title: `${sampleReview.product} Review — Is It Worth It? | Digital Entrepreneur Method`,
    description: `Honest ${sampleReview.product} review. We tested it so you don't have to. Full breakdown: pros, cons, price, OTOs, and our final verdict.`,
    openGraph: {
      title: `${sampleReview.product} — Honest Review`,
      description: sampleReview.summary,
      type: "article",
    },
  };
  void slug;
}

export default async function ReviewPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  void slug;
  const r = sampleReview;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <div className="flex flex-col lg:flex-row gap-10">

        {/* Main content */}
        <article className="flex-1 min-w-0">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs text-[#F5F0E8]/40 mb-6">
            <Link href="/" className="hover:text-[#FF6B2B]">Home</Link>
            <span>/</span>
            <Link href="/review" className="hover:text-[#FF6B2B]">Reviews</Link>
            <span>/</span>
            <span className="text-[#F5F0E8]/70">{r.product}</span>
          </nav>

          {/* Header */}
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="badge bg-[#FF6B2B]/10 text-[#FF6B2B]">{r.platform}</span>
            <span className="badge bg-[#252836] text-[#F5F0E8]/60">{r.category}</span>
            <span className="badge bg-[#252836] text-[#F5F0E8]/40">Updated {r.updatedAt}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#F5F0E8] mb-4">{r.title}</h1>

          <div className="flex flex-wrap items-center gap-4 mb-6">
            <StarRating rating={r.rating}/>
            <span className="text-sm font-bold px-3 py-1 rounded-full"
                  style={{ background: r.verdictColor + "22", color: r.verdictColor }}>
              {r.verdict}
            </span>
          </div>

          <p className="text-[#F5F0E8]/70 text-lg leading-relaxed mb-8">{r.summary}</p>

          {/* Quick scores */}
          <div className="card mb-8">
            <h2 className="text-[#F5F0E8] font-bold mb-4">Quick Scores</h2>
            <div className="space-y-3">
              {r.scores.map(s => (
                <div key={s.label} className="flex items-center gap-3">
                  <span className="text-[#F5F0E8]/60 text-sm w-36 flex-shrink-0">{s.label}</span>
                  <div className="flex-1 bg-[#252836] rounded-full h-2">
                    <div className="h-2 rounded-full"
                         style={{ width: `${(s.score / 5) * 100}%`, background: "linear-gradient(90deg,#FF6B2B,#F5A623)" }}/>
                  </div>
                  <span className="text-[#F5A623] font-bold text-sm w-8 text-right">{s.score}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Pros & Cons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            <div className="bg-[#1A1D27] border border-[#22C55E]/20 rounded-xl p-5">
              <h3 className="text-[#22C55E] font-bold mb-3 flex items-center gap-2">
                <span>✓</span> What We Liked
              </h3>
              <ul className="space-y-2">
                {r.pros.map((p, i) => (
                  <li key={i} className="text-[#F5F0E8]/70 text-sm flex items-start gap-2">
                    <span className="text-[#22C55E] mt-0.5">✓</span>{p}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-[#1A1D27] border border-[#EF4444]/20 rounded-xl p-5">
              <h3 className="text-[#EF4444] font-bold mb-3 flex items-center gap-2">
                <span>✗</span> What We Didn&apos;t Like
              </h3>
              <ul className="space-y-2">
                {r.cons.map((c, i) => (
                  <li key={i} className="text-[#F5F0E8]/70 text-sm flex items-start gap-2">
                    <span className="text-[#EF4444] mt-0.5">✗</span>{c}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Article body placeholder */}
          <div className="prose-dem">
            <h2>What Is {r.product}?</h2>
            <p>
              {r.product} is a new AI platform launched on {r.platform} that allows digital marketers and entrepreneurs
              to create and deploy intelligent AI agents without any technical knowledge.
              The front-end offer comes with a commercial license, meaning you can use it for client work immediately.
            </p>
            <h2>Who Is This For?</h2>
            <p>
              This is best suited for freelancers, agency owners, and digital marketers who want to add AI-powered
              automation to their service stack without building from scratch. If you are already running client projects
              and want to add a deliverable that impresses clients, the commercial license makes this worth considering.
            </p>
            <h2>The OTO Stack — What You Actually Need</h2>
            <p>
              The front-end at <strong>${r.price.fe}</strong> gives you the core product with commercial rights.
              However, the full automation features are locked behind OTO1 at <strong>{r.price.oto1}</strong>.
              If you plan to use this seriously for client work, budget for OTO1 from the start.
              OTO2 and OTO3 are optional add-ons we found unnecessary for most users.
            </p>
            <h2>Our Verdict</h2>
            <p>
              At {r.price.fe}, {r.product} delivers real value for the right user. The aggressive upsell funnel
              is a downside, but the front-end product alone is usable. We recommend it if you are in the AI tools
              space and want a low-cost way to add AI agent capabilities to your toolkit.
            </p>
          </div>

          {/* Affiliate CTA */}
          <div className="affiliate-box rounded-xl p-6 my-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <p className="text-[#FF6B2B] font-bold text-sm uppercase tracking-wider mb-1">
                  {r.verdict}
                </p>
                <p className="text-[#F5F0E8] font-bold text-xl">{r.product}</p>
                <p className="text-[#F5F0E8]/60 text-sm mt-1">
                  Front-end: {r.price.fe} · Commission: {r.commission} · Platform: {r.platform}
                </p>
              </div>
              <a href={r.affiliateUrl}
                className="btn-primary whitespace-nowrap flex-shrink-0">
                Get Access Now →
              </a>
            </div>
          </div>

          <TelegramCTA/>
          <EmailOptIn variant="inline"/>
        </article>

        {/* Sidebar */}
        <aside className="lg:w-80 flex-shrink-0">
          <div className="sticky top-24 space-y-6">
            {/* Product card */}
            <div className="card">
              <h3 className="text-[#F5F0E8] font-bold mb-4">{r.product}</h3>
              <StarRating rating={r.rating}/>
              <div className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#F5F0E8]/50">Platform</span>
                  <span className="text-[#F5F0E8] font-medium">{r.platform}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#F5F0E8]/50">FE Price</span>
                  <span className="text-[#F5A623] font-bold">{r.price.fe}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#F5F0E8]/50">Commission</span>
                  <span className="text-[#22C55E] font-bold">{r.commission}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#F5F0E8]/50">Category</span>
                  <span className="text-[#F5F0E8] font-medium">{r.category}</span>
                </div>
              </div>
              <a href={r.affiliateUrl}
                className="btn-primary w-full justify-center mt-5 text-sm">
                Get Access →
              </a>
            </div>

            {/* Email sidebar */}
            <EmailOptIn variant="sidebar"/>
          </div>
        </aside>
      </div>
    </div>
  );
}
