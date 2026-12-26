"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import BrandLogo from "@/components/brand/BrandLogo";

export interface NavLinkItem {
  id: "product" | "features" | "pricing" | "resources";
  label: string;
  href: string;
}

export const NAV_LINKS: NavLinkItem[] = [
  { id: "product", label: "Product", href: "#how" },
  { id: "features", label: "Features", href: "#features" },
  { id: "pricing", label: "Pricing", href: "#pricing" },
  { id: "resources", label: "Resources", href: "#faq" },
];

export default function Header() {
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-[100] h-16 bg-[#f1ebdc]/95 backdrop-blur-md border-b border-[#C7BC9F]"
      role="banner"
      data-testid="landing-header"
    >
      <div className="max-w-[1180px] mx-auto px-4 sm:px-7 h-full flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link
          href="/"
          className="inline-flex items-center group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E5E4B] rounded-[10px] shrink-0"
          aria-label="CitePilot by Formatly — Home"
          data-testid="header-logo"
        >
          <BrandLogo variant="light" size="md" />
        </Link>

        {/* Center Desktop Navigation — 4 flat links matching green-theme-preview.html */}
        <nav
          className="hidden md:flex items-center gap-6"
          role="navigation"
          aria-label="Main Navigation"
          data-testid="header-nav-desktop"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              data-testid={`nav-link-${item.id}`}
              className="text-[14px] font-medium text-[#5c5344] hover:text-[#221d16] transition-colors py-2 min-h-[44px] inline-flex items-center rounded-[10px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E5E4B]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Header CTA */}
        <div className="hidden md:flex items-center shrink-0" data-testid="header-actions-desktop">
          <Button
            variant="primary"
            size="md"
            onClick={() => router.push("/dashboard")}
            className="whitespace-nowrap"
            aria-label="Check your manuscript"
            data-testid="header-btn-signup"
          >
            Check your manuscript
          </Button>
        </div>

        {/* Mobile Hamburger Toggle Button */}
        <div className="flex md:hidden items-center">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
            data-testid="header-mobile-toggle"
            className="h-10 w-10 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-[10px] border border-[#C7BC9F] bg-[#faf6ec] text-[#221d16] hover:bg-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E5E4B] cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          className="md:hidden bg-[#f1ebdc] border-b border-[#C7BC9F] px-4 py-5 flex flex-col gap-3 shadow-none"
          aria-label="Mobile Navigation"
          data-testid="header-mobile-drawer"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                data-testid={`mobile-nav-link-${item.id}`}
                className="px-3 py-2.5 min-h-[44px] flex items-center text-[15px] font-semibold text-[#221d16] hover:bg-[#faf6ec] rounded-[10px] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="pt-3 border-t border-[#C7BC9F]">
            <Button
              variant="primary"
              size="md"
              fullWidth
              onClick={() => {
                setMobileMenuOpen(false);
                router.push("/dashboard");
              }}
              data-testid="mobile-btn-signup"
            >
              Check your manuscript
            </Button>
          </div>
        </nav>
      )}
    </header>
  );
}
