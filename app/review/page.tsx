import { Metadata } from "next";
import Link from "next/link";
import StarRating from "@/components/StarRating";
import EmailOptIn from "@/components/EmailOptIn";

export const metadata: Metadata = {
  title: "All Reviews — Digital Entrepreneur Method",
  description: "Honest reviews of every major product launch on WarriorPlus, JVZoo, and ClickBank.",
};

const reviews = [
  { slug: "synthetic-ai-commercial", title: "Synthetic AI Commercial", rating: 4.2, platform: "JVZoo", category: "AI Tools", price: "$27", verdict: "RECOMMENDED" },
  { slug: "affiliate-automation-academy", title: "Affiliate Automation Academy", rating: 3.8, platform: "JVZoo", category: "Training", price: "$17", verdict: "RECOMMENDED WITH CAVEATS" },
  { slug: "locus-pro", title: "LOCUS Pro", rating: 4.0, platform: "JVZoo", category: "SEO", price: "$37", verdict: "RECOMMENDED" },
];

export default function ReviewsPage() {
  return (
    <div className="section">
      <div className="badge bg-[#FF6B2B]/10 text-[#FF6B2B] mb-3 inline-block">All Reviews</div>
      <h1 className="text-3xl font-extrabold text-[#F5F0E8] mb-2">Honest Product Reviews</h1>
      <p className="text-[#F5F0E8]/60 mb-10">Every major launch on WarriorPlus, JVZoo, and ClickBank — tested before you buy.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {reviews.map(r => (
          <Link key={r.slug} href={`/review/${r.slug}`}
            className="card hover:border-[#FF6B2B]/40 transition-all group">
            <div className="flex items-center justify-between mb-3">
              <span className="badge bg-[#FF6B2B]/10 text-[#FF6B2B]">{r.platform}</span>
              <span className="badge bg-[#252836] text-[#F5F0E8]/60">{r.category}</span>
            </div>
            <h2 className="text-[#F5F0E8] font-bold text-lg mb-2 group-hover:text-[#FF6B2B] transition-colors">{r.title}</h2>
            <StarRating rating={r.rating}/>
            <div className="flex items-center justify-between mt-4 pt-4 border-t border-[#252836]">
              <span className="text-[#F5A623] font-bold">{r.price}</span>
              <span className="text-xs font-bold text-[#22C55E]">{r.verdict}</span>
            </div>
          </Link>
        ))}
      </div>

      <EmailOptIn variant="banner"/>
    </div>
  );
}
