export default function TelegramCTA() {
  return (
    <a
      href="https://t.me/digitalentrepreneurmethod"
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-4 bg-[#1A1D27] border border-[#252836] hover:border-[#FF6B2B]/40 rounded-xl p-5 transition-all group my-8"
    >
      {/* Telegram icon */}
      <div className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center"
           style={{ background: 'linear-gradient(135deg,#FF6B2B,#F5A623)' }}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
          <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12l-6.871 4.326-2.962-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.833.94z"/>
        </svg>
      </div>
      <div className="flex-1">
        <p className="text-[#F5F0E8] font-semibold group-hover:text-[#FF6B2B] transition-colors">
          Join Our Telegram Channel
        </p>
        <p className="text-[#F5F0E8]/50 text-sm">
          Daily launch alerts, tool tips & honest mini-reviews — straight to your phone
        </p>
      </div>
      <svg className="w-5 h-5 text-[#F5F0E8]/30 group-hover:text-[#FF6B2B] transition-colors flex-shrink-0"
           fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/>
      </svg>
    </a>
  );
}
