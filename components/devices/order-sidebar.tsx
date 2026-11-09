"use client";

export default function OrderSidebar({
  deposit = "NGN 300,000",
}: {
  deposit?: string;
} = {}) {
  return (
    <div className="flex flex-col gap-6 pt-3">
      <div className="border border-white/10 rounded-xl p-5 bg-[#0D0D10]">
        <div className="flex items-baseline gap-2 mb-3">
          <h3 className="text-white font-semibold text-[15px]">
            Deposit Due Today
          </h3>
          <span className="text-[#22D3EE] font-bold text-[18px]">
            {deposit}
          </span>
          <button
            className="ml-auto text-white/60 text-[12px] flex items-center gap-1 hover:text-white"
            aria-label="Edit address"
          >
            <span className="text-[10px]">▾</span>
          </button>
        </div>
        <p className="text-white/50 text-[13px] leading-relaxed mb-5">
          Estimated tax inclusive total price. Total due today may adjust after
          providing your address.
        </p>
        <button
          className="w-full h-[45px] rounded-[7px] bg-white font-semibold text-black text-[14px] hover:bg-[#FF9C4B] hover:text-white transition-colors"
        >
          Checkout
        </button>
      </div>

      <div>
        <h4 className="text-white font-semibold text-[14px] mb-3">
          Frequently Asked Questions
        </h4>
        <div className="border border-white/5 rounded-xl overflow-hidden">
          <button
            className="w-full flex items-center justify-between px-5 py-4 border-b border-white/5 text-white/70 text-[13px] hover:bg-[#0D0D10] hover:text-white"
          >
            <span>What is needed to order?</span>
            <span className="text-[10px]">▸</span>
          </button>
        </div>

        <a
          href="/support"
          className="mt-4 flex items-center gap-2 text-[#FF9C4B] text-[13px] font-medium"
        >
          Contact Support
          <span className="text-[#FF9C4B]/60 text-[11px]">↗</span>
        </a>
      </div>
    </div>
  );
}
