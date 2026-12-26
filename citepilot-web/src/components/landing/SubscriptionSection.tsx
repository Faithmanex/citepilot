"use client";

import { useRouter } from "next/navigation";

export default function SubscriptionSection() {
  const router = useRouter();

  return (
    <section
      id="pricing"
      className="py-14 sm:py-20 px-4 sm:px-7 border-b border-[#C7BC9F] bg-[#f1ebdc] relative overflow-hidden"
      aria-label="Subscription and Pricing Plans"
    >
      <div className="max-w-[1180px] mx-auto">
        <div className="text-center max-w-[640px] mx-auto mb-10 sm:mb-12">
          <div className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#1E5E4B]">
            Simple pricing
          </div>
          <h2 className="mt-2.5 font-display font-extrabold text-[26px] sm:text-[34px] md:text-[36px] text-[#221d16] tracking-[-0.02em] leading-[1.15]">
            Accelerate your research with confidence
          </h2>
          <p className="mt-2.5 text-[15px] sm:text-[16px] text-[#5c5344] leading-[1.6]">
            Choose the plan that fits your manuscript verification needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-[1120px] mx-auto items-stretch">
          {/* Free Tier */}
          <div className="bg-white border border-[#C7BC9F] rounded-[16px] p-6 flex flex-col justify-between transition-colors duration-150 hover:border-[#1E5E4B]/60">
            <div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-lg font-extrabold text-[#221d16]">Free</h3>
                <span className="px-2.5 py-0.5 bg-[#faf6ec] border border-[#C7BC9F] text-[11px] font-bold rounded-[999px] text-[#5c5344]">
                  Basic Access
                </span>
              </div>
              <div className="mb-4">
                <span className="text-3xl font-extrabold text-[#221d16]">$0</span>
                <span className="text-[#6b6152] text-xs font-medium ml-1.5">/ month</span>
              </div>
              <p className="text-sm text-[#5c5344] mb-5">
                Perfect for quick citation checks and reference list inspection.
              </p>

              <ul className="space-y-2.5 mb-7 text-[13px] text-[#5c5344]">
                {[
                  { ok: true, text: "Up to 1,500 words per audit" },
                  { ok: true, text: "All 10 citation style checks" },
                  { ok: true, text: "Citation, reference, claim & style findings" },
                  { ok: true, text: "Audit history for signed-in accounts" },
                  { ok: false, text: "PDF & annotated DOCX exports" },
                ].map(({ ok, text }) => (
                  <li key={text} className={`flex items-start gap-2.5 ${!ok ? "opacity-50" : ""}`}>
                    <span
                      className={`font-black text-xs mt-0.5 flex-none ${
                        ok ? "text-[#1E5E4B]" : "text-[#C7BC9F]"
                      }`}
                      aria-hidden="true"
                    >
                      {ok ? "✓" : "×"}
                    </span>
                    <span>{text}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => router.push("/dashboard")}
              className="w-full py-2.5 px-4 border border-[#C7BC9F] rounded-[10px] font-bold text-sm text-[#221d16] bg-transparent hover:bg-[#faf6ec] hover:border-[#221d16] transition-colors text-center cursor-pointer min-h-[44px]"
            >
              Use Free Workspace
            </button>
          </div>

          {/* Professional Tier — Recommended */}
          <div className="bg-white border border-[#1E5E4B] shadow-[0_0_0_3px_#E7F0EC] rounded-[16px] p-6 flex flex-col justify-between relative overflow-hidden">
            <div>
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="text-[10px] font-black uppercase tracking-[0.1em] text-[#1E5E4B]">
                  Recommended
                </span>
                <span className="rounded-[999px] border border-[#BFD3C0] bg-[#E7F0EC] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#1E5E4B]">
                  Coming Soon
                </span>
              </div>

              <h3 className="text-lg font-extrabold text-[#221d16] mb-2">
                CitePilot Professional
              </h3>

              <div className="mb-4">
                <span className="text-3xl font-extrabold text-[#221d16]">$12.99</span>
                <span className="text-[#6b6152] text-xs font-medium ml-1.5">/ month</span>
                <p className="text-xs text-[#6b6152] font-medium mt-1">
                  Coming soon — join the waitlist for launch updates
                </p>
              </div>

              <p className="text-sm text-[#5c5344] mb-5">
                Comprehensive solution for researchers, universities, journal reviewers, and academic writers.
              </p>

              <ul className="space-y-2.5 mb-7 text-[13px] text-[#5c5344]">
                {[
                  "<strong>Unlimited</strong> manuscript & reference audits",
                  "<strong>Cross-verification</strong> with Crossref & OpenAlex metadata & retraction flags",
                  "<strong>All 10 citation styles</strong> & style rule inspection",
                  "Annotated DOCX & PDF diagnostic reports",
                  "Responsive email support",
                ].map((text) => (
                  <li key={text} className="flex items-start gap-2.5">
                    <span className="font-black text-xs text-[#1E5E4B] mt-0.5 flex-none" aria-hidden="true">
                      ✓
                    </span>
                    <span dangerouslySetInnerHTML={{ __html: text }} />
                  </li>
                ))}
              </ul>
            </div>

            <a
              href="mailto:support@citepilot.ai?subject=CitePilot%20Professional%20Plan"
              className="w-full py-2.5 px-4 rounded-[10px] font-bold text-sm text-white bg-[#1E5E4B] hover:bg-[#174A3B] active:bg-[#123A2F] transition-colors text-center inline-flex items-center justify-center min-h-[44px]"
            >
              Email us to join the waitlist
            </a>
          </div>

          {/* Student Tier */}
          <div className="bg-white border border-[#C7BC9F] rounded-[16px] p-6 flex flex-col justify-between relative overflow-hidden transition-colors duration-150 hover:border-[#1E5E4B]/60">
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <h3 className="text-lg font-extrabold text-[#221d16]">CitePilot Student</h3>
                <span className="rounded-[999px] border border-[#C7BC9F] bg-[#faf6ec] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#5c5344]">
                  Coming Soon
                </span>
              </div>

              <div className="mb-4">
                <span className="text-3xl font-extrabold text-[#221d16]">$4.99</span>
                <span className="text-[#6b6152] text-xs font-medium ml-1.5">/ month</span>
              </div>

              <p className="text-sm text-[#5c5344] mb-5">
                Built for students writing theses and dissertations.
              </p>

              <ul className="space-y-2.5 mb-7 text-[13px] text-[#5c5344]">
                {[
                  "<strong>Unlimited</strong> manuscript & reference audits",
                  "<strong>All citation styles</strong> — APA, MLA, Chicago, Harvard & more",
                  "Up to 200,000 characters per audit",
                  "Export PDF diagnostic reports & annotated DOCX",
                  "Detailed explanations on every finding",
                ].map((text) => (
                  <li key={text} className="flex items-start gap-2.5">
                    <span className="font-black text-xs text-[#1E5E4B] mt-0.5 flex-none" aria-hidden="true">
                      ✓
                    </span>
                    <span dangerouslySetInnerHTML={{ __html: text }} />
                  </li>
                ))}
              </ul>
            </div>

            <a
              href="mailto:support@citepilot.ai?subject=CitePilot%20Student%20Plan"
              className="w-full py-2.5 px-4 border border-[#C7BC9F] rounded-[10px] font-bold text-sm text-[#221d16] bg-transparent hover:bg-[#faf6ec] hover:border-[#221d16] transition-colors text-center inline-flex items-center justify-center min-h-[44px]"
            >
              Email us to join the waitlist
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
