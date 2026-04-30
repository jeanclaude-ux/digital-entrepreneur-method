import { Metadata } from "next";
import Link from "next/link";
import EmailOptIn from "@/components/EmailOptIn";
import TelegramCTA from "@/components/TelegramCTA";

export const metadata: Metadata = {
  title: "About — The Story Behind Digital Entrepreneur Method",
  description: "From Core Genius Marketing to Apex Spark Media. Real entrepreneur, real failures, real systems. Here's why we built this site.",
};

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
      <div className="badge bg-[#FF6B2B]/10 text-[#FF6B2B] mb-4 inline-block">Our Story</div>
      <h1 className="text-4xl font-extrabold text-[#F5F0E8] mb-6">
        Built by a Real Entrepreneur.<br/>
        <span style={{ background: "linear-gradient(90deg,#FF6B2B,#F5A623)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
          Not a Guru.
        </span>
      </h1>

      <div className="prose-dem">
        <h2 id="allan">Meet Allan Ambroise</h2>
        <p>
          I&apos;m based in Mauritius — a small island in the Indian Ocean that most people can&apos;t find on a map.
          That geography is important. It means I built everything I have without being in Silicon Valley,
          without US banking privileges, and without the connections that most online business gurus take for granted.
        </p>
        <p>
          My first business was called <strong>Core Genius Marketing</strong>. It did not survive.
          I bought the courses. I ran the ads. I built the funnels. And then I watched it fall apart.
          That email address — coregeniusmarketer@gmail.com — still exists today as a reminder.
        </p>
        <p>
          But failure has a way of teaching you what success never could.
        </p>

        <h2>What I Built After</h2>
        <p>
          From the lessons of Core Genius Marketing, I built:
        </p>
        <ul>
          <li><strong>Apex Spark Media</strong> — an AI agency deploying full AI operating systems for businesses (Apex = peak, Spark = genius)</li>
          <li><strong>The K9 Leader</strong> — a 1-on-1 dog training brand in Mauritius with 25+ years of experience</li>
          <li><strong>Pet BnD</strong> — a pet boarding CRM serving real clients</li>
          <li><strong>Digital Entrepreneur Method</strong> — this site</li>
          <li>And several more businesses in the pipeline</li>
        </ul>
        <p>
          I run all of these with AI, automation, and a 2-person team. Not because I&apos;m special —
          but because I figured out the systems. And systems are learnable.
        </p>

        <h2>Why This Site Exists</h2>
        <p>
          Every week, dozens of new products launch on WarriorPlus, JVZoo, and ClickBank.
          Most of them are promoted by affiliates who have never opened the product.
          They copy the vendor&apos;s sales page, slap on their link, and collect commissions.
        </p>
        <p>
          I wanted something different. A place where <strong>the review is the product</strong>.
          Where you can read an honest breakdown before spending $27 — or $197 — on something
          that might sit unopened in your downloads folder.
        </p>
        <p>
          Every review on Digital Entrepreneur Method answers one question:
          <strong> &ldquo;Would I spend my own money on this?&rdquo;</strong>
        </p>

        <h2>How We Make Money</h2>
        <p>
          Total transparency: this site earns affiliate commissions when you click our links and purchase.
          That means if a product is genuinely good, we recommend it and earn a commission.
          If it&apos;s not worth your money, we&apos;ll tell you — and we&apos;ll lose the commission.
          That trade-off is intentional. Trust is the only asset worth building.
        </p>
        <p>
          See our full <Link href="/disclosure">affiliate disclosure here</Link>.
        </p>
      </div>

      <div className="mt-10">
        <TelegramCTA/>
        <EmailOptIn variant="banner"
          title="Get Weekly Launch Picks Every Monday"
          subtitle="The best products launching on JVZoo, WarriorPlus, and ClickBank — filtered, reviewed, and sent to your inbox."/>
      </div>
    </div>
  );
}
