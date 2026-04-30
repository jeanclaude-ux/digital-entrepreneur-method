export default function Logo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const sizes = { sm: 28, md: 36, lg: 48 };
  const h = sizes[size];
  const textSize = size === "sm" ? "text-sm" : size === "lg" ? "text-xl" : "text-base";

  return (
    <div className="flex items-center gap-2.5">
      {/* Icon mark */}
      <svg width={h} height={h} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="dem-grad" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF6B2B"/>
            <stop offset="100%" stopColor="#F5A623"/>
          </linearGradient>
        </defs>
        {/* Hexagon background */}
        <path
          d="M24 2L44 13.5V34.5L24 46L4 34.5V13.5L24 2Z"
          fill="url(#dem-grad)"
        />
        {/* D letter */}
        <text x="13" y="33" fontFamily="Sora,Inter,sans-serif" fontWeight="800" fontSize="22" fill="white">D</text>
        {/* Lightning bolt accent */}
        <path d="M30 18L26 25h4l-4 8 8-10h-4l3-5z" fill="white" opacity="0.9"/>
      </svg>

      {/* Wordmark */}
      <div className="flex flex-col leading-tight">
        <span className={`font-extrabold text-[#F5F0E8] ${textSize} tracking-tight`}
              style={{ fontFamily: 'Sora, Inter, sans-serif' }}>
          Digital Entrepreneur
        </span>
        <span className={`font-semibold tracking-[0.18em] uppercase ${
          size === "sm" ? "text-[9px]" : "text-[10px]"
        }`}
              style={{ background: 'linear-gradient(90deg,#FF6B2B,#F5A623)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          Method
        </span>
      </div>
    </div>
  );
}
