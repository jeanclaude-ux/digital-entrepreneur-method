"use client";
import { useState } from "react";

interface Props {
  variant?: "inline" | "banner" | "sidebar";
  title?: string;
  subtitle?: string;
}

export default function EmailOptIn({
  variant = "inline",
  title = "Get This Week's Top Launches — Every Monday",
  subtitle = "Join 1,000+ digital entrepreneurs getting the best JVZoo, WarriorPlus & ClickBank picks before anyone else.",
}: Props) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setStatus("loading");
    // GetResponse integration — replace with actual form action URL
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (res.ok) {
        setStatus("success");
        setEmail("");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="bg-[#1A1D27] border border-[#FF6B2B]/30 rounded-xl p-6 text-center">
        <div className="text-3xl mb-2">🎉</div>
        <p className="text-[#F5F0E8] font-bold">You&apos;re in!</p>
        <p className="text-[#F5F0E8]/60 text-sm mt-1">Check your inbox for the free toolkit. See you Monday.</p>
      </div>
    );
  }

  if (variant === "sidebar") {
    return (
      <div className="bg-[#1A1D27] border border-[#252836] rounded-xl p-5">
        <div className="badge bg-[#FF6B2B]/10 text-[#FF6B2B] mb-3 inline-block">Free Weekly Picks</div>
        <h3 className="text-[#F5F0E8] font-bold text-lg mb-2">{title}</h3>
        <p className="text-[#F5F0E8]/60 text-sm mb-4">{subtitle}</p>
        <form onSubmit={handleSubmit} className="flex flex-col gap-2">
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="Your email address"
            required
            className="bg-[#0F1117] border border-[#252836] text-[#F5F0E8] rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#FF6B2B] placeholder:text-[#F5F0E8]/30"
          />
          <button type="submit" disabled={status === "loading"}
            className="btn-primary justify-center text-sm py-2.5 w-full">
            {status === "loading" ? "Joining..." : "Send Me the Picks →"}
          </button>
        </form>
        <p className="text-[#F5F0E8]/30 text-xs mt-2 text-center">No spam. Unsubscribe anytime.</p>
      </div>
    );
  }

  if (variant === "banner") {
    return (
      <div className="bg-gradient-to-r from-[#1A1D27] to-[#252836] border border-[#FF6B2B]/20 rounded-xl p-8">
        <div className="flex flex-col md:flex-row items-center gap-6">
          <div className="flex-1">
            <div className="badge bg-[#FF6B2B]/10 text-[#FF6B2B] mb-2 inline-block">Free Weekly Launch Alerts</div>
            <h2 className="text-2xl font-bold text-[#F5F0E8]">{title}</h2>
            <p className="text-[#F5F0E8]/60 mt-1">{subtitle}</p>
          </div>
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2 w-full md:w-auto min-w-[320px]">
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="Your email address"
              required
              className="flex-1 bg-[#0F1117] border border-[#252836] text-[#F5F0E8] rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#FF6B2B] placeholder:text-[#F5F0E8]/30"
            />
            <button type="submit" disabled={status === "loading"}
              className="btn-primary whitespace-nowrap">
              {status === "loading" ? "Joining..." : "Join Free →"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  // Default inline
  return (
    <div className="bg-[#1A1D27] border border-[#FF6B2B]/20 rounded-xl p-8 my-10">
      <div className="badge bg-[#FF6B2B]/10 text-[#FF6B2B] mb-3 inline-block">Weekly Launch Picks</div>
      <h3 className="text-xl font-bold text-[#F5F0E8] mb-2">{title}</h3>
      <p className="text-[#F5F0E8]/60 text-sm mb-5">{subtitle}</p>
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
        <input
          type="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          placeholder="Enter your email"
          required
          className="flex-1 bg-[#0F1117] border border-[#252836] text-[#F5F0E8] rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#FF6B2B] placeholder:text-[#F5F0E8]/30"
        />
        <button type="submit" disabled={status === "loading"}
          className="btn-primary whitespace-nowrap">
          {status === "loading" ? "Joining..." : "Get Weekly Picks →"}
        </button>
      </form>
      <p className="text-[#F5F0E8]/30 text-xs mt-3">Free forever. No spam. Unsubscribe in 1 click.</p>
    </div>
  );
}
