import { NextResponse } from "next/server";

// Affiliate redirect map — add product slugs and affiliate URLs here
const affiliateLinks: Record<string, string> = {
  "synthetic-ai-commercial": "https://jvzoo.com/c/XXXXX/synthetic-ai",
  "affiliate-automation-academy": "https://jvzoo.com/c/XXXXX/aaa",
  "locus-pro": "https://jvzoo.com/c/XXXXX/locus-pro",
  "getresponse": "https://www.getresponse.com/?a=XXXXX",
  "systeme": "https://systeme.io/?sa=XXXXX",
  "n8n": "https://n8n.io",
  "claude": "https://claude.ai",
  "canva": "https://www.canva.com/join/XXXXX",
  "bunny": "https://bunny.net/?ref=XXXXX",
  "plausible": "https://plausible.io/XXXXX",
};

export async function GET(
  request: Request,
  { params }: { params: Promise<{ product: string }> }
) {
  const { product } = await params;
  const url = affiliateLinks[product];

  if (!url) {
    return NextResponse.redirect(new URL("/review", request.url));
  }

  // Log click for analytics (extend later with DB tracking)
  console.log(`[affiliate-click] product=${product} url=${url}`);

  return NextResponse.redirect(url, { status: 302 });
}
