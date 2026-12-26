"use client";

import React from "react";
import { Search, AlertTriangle, ShieldCheck } from "lucide-react";

interface Capability {
  id: string;
  icon: React.ElementType;
  badgeLabel: string;
  badgeVariant: "teal" | "amber" | "red";
  iconColor: string;
  iconBg: string;
  title: string;
  description: string;
  bullets: string[];
}

const CAPABILITIES: Capability[] = [
  {
    id: "discovery",
    icon: Search,
    badgeLabel: "01 · CITATIONS",
    badgeVariant: "teal",
    iconColor: "#1E5E4B",
    iconBg: "#E7F0EC",
    title: "Check every citation against your reference list",
    description:
      "CitePilot matches each in-text citation to an entry in your reference list, and checks your reference entries against Crossref and OpenAlex records.",
    bullets: [
      "Flags in-text citations with no matching reference",
      "Reports year, title, and DOI differences from the record",
      "Checks formatting against your chosen style (APA, MLA, IEEE, and more)",
    ],
  },
  {
    id: "verification",
    icon: AlertTriangle,
    badgeLabel: "02 · CLAIMS",
    badgeVariant: "amber",
    iconColor: "#93650f",
    iconBg: "#f1e4c8",
    title: "Find claims that need a source",
    description:
      "CitePilot reads your text and flags factual, historical, and statistical statements that are asserted without a citation, pointing to the exact sentence.",
    bullets: [
      "Detects empirical and statistical claims without a source",
      "Points to the paragraph and sentence",
      "Suggests where a citation marker belongs",
    ],
  },
  {
    id: "auditing",
    icon: ShieldCheck,
    badgeLabel: "03 · REFERENCES",
    badgeVariant: "red",
    iconColor: "#961E14",
    iconBg: "#f3dcd6",
    title: "Check sources for retraction and reuse",
    description:
      "Cited works are checked for retraction and expression-of-concern notices, and every reference-list entry is checked to see whether it is actually cited.",
    bullets: [
      "Retraction and expression-of-concern checks via Crossref",
      "Finds reference-list entries that are never cited",
      "Reports the age distribution of your sources",
    ],
  },
];

export default function FeatureTriptych() {
  return (
    <section
      className="w-full bg-[#f1ebdc] py-14 sm:py-20 border-b border-[#C7BC9F]"
      id="features"
      role="region"
      aria-label="What CitePilot checks"
      data-testid="landing-feature-triptych"
    >
      <div className="max-w-[1180px] mx-auto px-4 sm:px-7">
        {/* Section Header */}
        <div className="text-center max-w-[640px] mx-auto mb-10 sm:mb-12">
          <div
            className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#1E5E4B]"
            data-testid="triptych-badge"
          >
            What CitePilot checks
          </div>
          <h2
            className="mt-2.5 font-display font-extrabold text-[26px] sm:text-[34px] md:text-[36px] text-[#221d16] tracking-[-0.02em] leading-[1.15]"
            data-testid="triptych-headline"
          >
            Specific findings you can act on
          </h2>
          <p
            className="mt-2.5 text-[15px] sm:text-[16px] text-[#5c5344] leading-[1.6]"
            data-testid="triptych-subtext"
          >
            Every audit lists the exact citation, claim, and reference problems it found — with a
            suggested fix for each.
          </p>
        </div>

        {/* 3-Card Triptych Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-5 items-stretch">
          {CAPABILITIES.map((capability, idx) => {
            const Icon = capability.icon;
            const num = String(idx + 1).padStart(2, "0");
            return (
              <div
                key={capability.id}
                className="flex flex-col rounded-[16px] bg-[#faf6ec] border border-[#C7BC9F] p-6 transition-colors duration-150 hover:border-[#1E5E4B]/50 shadow-none"
                data-testid={`triptych-card-${capability.id}`}
              >
                {/* Top Icon & Kicker Row */}
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="w-[42px] h-[42px] rounded-[10px] bg-[#E7F0EC] text-[#1E5E4B] border border-[#BFD3C0] flex items-center justify-center font-extrabold text-sm flex-none">
                    {num}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold tracking-wider text-[#5c5344]">
                    <Icon
                      className="w-3.5 h-3.5"
                      style={{ color: capability.iconColor }}
                      aria-hidden="true"
                    />
                    {capability.badgeLabel}
                  </span>
                </div>

                {/* Card Content */}
                <div className="flex-1 flex flex-col justify-between space-y-5">
                  <div>
                    <h3 className="font-display font-bold text-[18px] sm:text-[19px] text-[#221d16] tracking-tight leading-snug mb-2">
                      {capability.title}
                    </h3>
                    <p className="text-[14px] text-[#5c5344] leading-[1.6]">
                      {capability.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#C7BC9F]/70 space-y-2 font-sans text-[13px] text-[#221d16]">
                    {capability.bullets.map((bullet) => (
                      <div key={bullet} className="flex items-start gap-2">
                        <span
                          className="w-1.5 h-1.5 rounded-[999px] mt-1.5 flex-none bg-[#1E5E4B]"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
