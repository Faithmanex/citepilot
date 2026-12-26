"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

const STYLE_CHIPS = ["APA 7", "MLA 9", "Chicago", "Harvard", "IEEE", "Vancouver"];

export default function Hero() {
  const router = useRouter();

  const handleSeeHow = () => {
    const howElement = document.getElementById("how");
    if (howElement) {
      howElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      className="pt-14 sm:pt-18 pb-14 sm:pb-16 border-b border-[#C7BC9F] bg-[#f1ebdc] relative overflow-hidden"
      role="region"
      aria-label="CitePilot Hero and Audit Preview"
      data-testid="landing-hero"
    >
      <Container size="default" className="flex flex-col items-center text-center">
        {/* Top Eyebrow Pill — matches green-theme-preview.html */}
        <div
          className="inline-flex items-center gap-2 rounded-[999px] border border-[#221d16] bg-[#faf6ec] px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#221d16]"
          data-testid="hero-badge"
        >
          <span className="h-2 w-2 rounded-[999px] bg-[#10B981]" aria-hidden="true" />
          <span>Academic Citation Checker</span>
        </div>

        {/* Display Headline in Manrope */}
        <h1
          className="mt-5 font-display font-extrabold text-3xl sm:text-5xl md:text-[58px] leading-[1.05] tracking-[-0.03em] text-[#221d16] max-w-[820px] mx-auto"
          data-testid="hero-headline"
        >
          Check your citations <br className="hidden sm:inline" />
          <span className="text-[#1E5E4B]">before you submit.</span>
        </h1>

        {/* Centered Editorial Subtext */}
        <p
          className="mt-5 font-sans text-base sm:text-lg leading-[1.6] text-[#5c5344] max-w-[680px] mx-auto"
          data-testid="hero-subtext"
        >
          CitePilot checks your manuscript for missing references, mismatched citations, and
          retracted sources — so you can submit your research with complete confidence.
        </p>

        {/* Dual CTAs */}
        <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3 w-full sm:w-auto">
          <Button
            variant="primary"
            size="lg"
            onClick={() => router.push("/dashboard")}
            className="w-full sm:w-auto font-display font-bold text-[15px]"
            aria-label="Check your manuscript"
            data-testid="hero-btn-primary"
          >
            Check your manuscript
          </Button>

          <Button
            variant="secondary"
            size="lg"
            onClick={handleSeeHow}
            className="w-full sm:w-auto font-display font-semibold text-[15px]"
            aria-label="See how CitePilot works"
            data-testid="hero-btn-demo"
          >
            See how it works
          </Button>
        </div>

        {/* Legal Microcopy */}
        <div
          className="mt-4 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 text-xs text-[#6b6152] font-medium tracking-tight"
          data-testid="hero-microcopy"
        >
          <span>Free for individual researchers</span>
          <span className="text-[#C7BC9F]">•</span>
          <span>No credit card required</span>
          <span className="text-[#C7BC9F]">•</span>
          <span>Your text is never used for training</span>
        </div>

        {/* Supported Style Chips */}
        <div
          className="mt-6 flex flex-wrap items-center justify-center gap-2"
          aria-label="Supported citation styles"
          data-testid="hero-style-chips"
        >
          {STYLE_CHIPS.map((style) => (
            <span
              key={style}
              className="rounded-[6px] border border-[#C7BC9F] bg-[#faf6ec] px-2 py-1 font-mono text-[11px] font-bold text-[#5c5344]"
            >
              {style}
            </span>
          ))}
        </div>

        {/* Static Manuscript Preview Card — matches green-theme-preview.html */}
        <div
          id="live-demo-showcase"
          className="mt-11 w-full max-w-[820px] rounded-[16px] border border-[#C7BC9F] bg-[#faf6ec] p-5 sm:p-6 text-left"
          data-testid="hero-demo-container"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-dashed border-[#C7BC9F] pb-3.5">
            <span className="font-mono text-xs font-bold text-[#6b6152]">
              ch3_literature_review.docx — page 14
            </span>
            <span className="rounded-[999px] border border-[#BFD3C0] bg-[#E7F0EC] px-2.5 py-1 text-[11px] font-extrabold text-[#1E5E4B]">
              Live Audit Preview
            </span>
          </div>

          <p
            className="my-4 font-serif text-[16px] leading-[2] text-[#221d16]"
            data-testid="hero-preview-manuscript"
          >
            Recent estimates of citation error in student manuscripts remain persistently
            understated{" "}
            <span className="rounded-[4px] bg-[#F3DCD6] px-1 py-0.5 font-bold text-[#961E14] border-b-2 border-[#961E14]">
              (Alavi &amp; Reyes, 2021)
            </span>
            , particularly across dense reference lists. A correction model proposed shortly after{" "}
            <span className="rounded-[4px] bg-[#F1E4C8] px-1 py-0.5 font-bold text-[#7A530C] border-b-2 border-[#7A530C]">
              (Okafor, 2019)
            </span>{" "}
            has been widely cited since, alongside commentary on the same dataset{" "}
            <span className="rounded-[4px] bg-[#E7F0EC] px-1 py-0.5 font-bold text-[#1E5E4B] border-b-2 border-[#1E5E4B]">
              (Chen &amp; Park, 2022)
            </span>
            .
          </p>

          <div
            className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-2.5"
            data-testid="hero-preview-findings"
          >
            <div className="rounded-[10px] border border-[#C7BC9F] bg-white p-3">
              <b className="block text-[11px] font-extrabold uppercase tracking-[0.08em] text-[#1E5E4B]">
                Verified
              </b>
              <span className="mt-0.5 block text-xs text-[#5c5344]">
                Citation matches the reference and Crossref record.
              </span>
            </div>

            <div className="rounded-[10px] border border-[#C7BC9F] bg-white p-3">
              <b className="block text-[11px] font-extrabold uppercase tracking-[0.08em] text-[#7A530C]">
                Check Info
              </b>
              <span className="mt-0.5 block text-xs text-[#5c5344]">
                Year or page range needs confirmation.
              </span>
            </div>

            <div className="rounded-[10px] border border-[#C7BC9F] bg-white p-3">
              <b className="block text-[11px] font-extrabold uppercase tracking-[0.08em] text-[#961E14]">
                Unverified
              </b>
              <span className="mt-0.5 block text-xs text-[#5c5344]">
                Fabricated or missing from the reference list.
              </span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
