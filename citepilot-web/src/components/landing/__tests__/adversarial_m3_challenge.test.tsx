// @vitest-environment jsdom
import React from "react";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, cleanup, act } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";

import Header, { NAV_LINKS } from "../Header";
import Hero from "../Hero";
import FeatureTriptych from "../FeatureTriptych";
import EnterpriseBand from "../EnterpriseBand";
import CookieConsent, {
  COOKIE_CONSENT_KEY,
  COOKIE_SETTINGS_KEY,
} from "../CookieConsent";
import Footer from "../Footer";
import LandingView from "../LandingView";

// Mock next/navigation useRouter
const mockPush = vi.fn();
vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push: mockPush,
    replace: vi.fn(),
    prefetch: vi.fn(),
    back: vi.fn(),
  }),
  usePathname: () => "/",
}));

describe("Milestone 3 Empirical Adversarial Challenge: Header & Navigation Subsystem", () => {
  beforeEach(() => {
    mockPush.mockClear();
  });

  afterEach(() => {
    cleanup();
  });

  it("renders all 4 flat navigation links with valid hash targets and no dropdown menus", () => {
    render(<Header />);

    NAV_LINKS.forEach((item) => {
      const link = screen.getByTestId(`nav-link-${item.id}`);
      expect(link).toBeInTheDocument();
      expect(link).toHaveAttribute("href", item.href);
    });
    expect(screen.queryByRole("menu")).toBeNull();
  });

  it("stress tests mobile hamburger menu: 100 rapid toggle clicks without state desynchronization", () => {
    render(<Header />);
    const toggleBtn = screen.getByTestId("header-mobile-toggle");

    // Rapidly toggle 100 times
    for (let i = 0; i < 100; i++) {
      fireEvent.click(toggleBtn);
    }
    // 100 toggles from closed -> closed (even number)
    expect(screen.queryByTestId("header-mobile-drawer")).toBeNull();

    // 1 more toggle -> open
    fireEvent.click(toggleBtn);
    expect(screen.getByTestId("header-mobile-drawer")).toBeInTheDocument();
  });

  it("closes mobile drawer upon Escape keypress", () => {
    render(<Header />);
    const toggleBtn = screen.getByTestId("header-mobile-toggle");
    fireEvent.click(toggleBtn);
    expect(screen.getByTestId("header-mobile-drawer")).toBeInTheDocument();

    fireEvent.keyDown(document, { key: "Escape", code: "Escape" });
    expect(screen.queryByTestId("header-mobile-drawer")).toBeNull();
  });

  it("closes mobile drawer when clicking a mobile navigation link", () => {
    render(<Header />);
    const toggleBtn = screen.getByTestId("header-mobile-toggle");
    fireEvent.click(toggleBtn);

    const productLink = screen.getByTestId("mobile-nav-link-product");
    expect(productLink).toBeInTheDocument();
    fireEvent.click(productLink);

    // Mobile drawer should now be closed
    expect(screen.queryByTestId("header-mobile-drawer")).toBeNull();
  });

  it("enforces green-theme design tokens on Header: 10px button radius, #C7BC9F rule border, zero drop shadows, and 64px height", () => {
    render(<Header />);
    const header = screen.getByTestId("landing-header");
    expect(header).toHaveClass("h-16");
    expect(header).toHaveClass("sticky");
    expect(header).toHaveClass("top-0");
    expect(header).toHaveClass("border-b");
    expect(header).toHaveClass("border-[#C7BC9F]");

    const signupBtn = screen.getByTestId("header-btn-signup");
    expect(signupBtn.className).toContain("rounded-[10px]");
    expect(signupBtn.className).toContain("shadow-none");
  });
});

describe("Milestone 3 Empirical Adversarial Challenge: Cookie Consent & Footer Event Bus", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    cleanup();
    localStorage.clear();
  });

  it("handles restrictive environments where localStorage throws an error gracefully", () => {
    const originalGetItem = Storage.prototype.getItem;
    const originalSetItem = Storage.prototype.setItem;

    // Simulate SecurityError / restricted localStorage
    Storage.prototype.getItem = vi.fn(() => {
      throw new Error("SecurityError: Access is denied for this document");
    });
    Storage.prototype.setItem = vi.fn(() => {
      throw new Error("QuotaExceededError: storage quota exceeded");
    });

    expect(() => {
      render(<CookieConsent />);
    }).not.toThrow();

    const banner = screen.getByTestId("cookie-consent-banner");
    expect(banner).toBeInTheDocument();

    // Clicking Accept All should not throw even if setItem fails
    const acceptBtn = screen.getByTestId("cookie-btn-accept-all");
    expect(() => {
      fireEvent.click(acceptBtn);
    }).not.toThrow();

    // Restore
    Storage.prototype.getItem = originalGetItem;
    Storage.prototype.setItem = originalSetItem;
  });

  it("handles corrupted JSON in localStorage COOKIE_SETTINGS_KEY gracefully", () => {
    localStorage.setItem(COOKIE_SETTINGS_KEY, "INVALID_JSON_CORRUPTED_DATA{{{");
    expect(() => {
      render(<CookieConsent />);
    }).not.toThrow();

    // Customise should still open properly
    const customiseBtn = screen.getByTestId("cookie-btn-customise");
    fireEvent.click(customiseBtn);
    expect(screen.getByTestId("cookie-custom-drawer")).toBeInTheDocument();
  });

  it("end-to-end event chain: Footer Cookie Settings button dispatches custom event to re-open closed CookieConsent with customization drawer active", () => {
    // 1. Mark consent as already accepted
    localStorage.setItem(COOKIE_CONSENT_KEY, "accepted");

    // 2. Render integrated system with LandingView
    render(<LandingView />);

    // Initially, cookie banner is hidden because consent was previously accepted
    expect(screen.queryByTestId("cookie-consent-banner")).toBeNull();

    // 3. User clicks "Cookie Settings" in the footer
    const footerCookieBtn = screen.getByTestId("footer-cookie-settings-btn");
    expect(footerCookieBtn).toBeInTheDocument();

    act(() => {
      fireEvent.click(footerCookieBtn);
    });

    // 4. CookieConsent banner is awakened and custom drawer is actively open
    expect(screen.getByTestId("cookie-consent-banner")).toBeInTheDocument();
    expect(screen.getByTestId("cookie-custom-drawer")).toBeInTheDocument();

    // 5. User adjusts toggle: unchecks preferences
    const prefToggle = screen.getByTestId("cookie-toggle-preferences");
    fireEvent.click(prefToggle);

    // 6. User saves preferences
    const saveBtn = screen.getByTestId("cookie-btn-save-custom");
    fireEvent.click(saveBtn);

    // 7. Banner closes and new preferences are recorded in localStorage
    expect(screen.queryByTestId("cookie-consent-banner")).toBeNull();
    expect(localStorage.getItem(COOKIE_CONSENT_KEY)).toBe("custom");
    const stored = JSON.parse(localStorage.getItem(COOKIE_SETTINGS_KEY) || "{}");
    expect(stored.essential).toBe(true);
    expect(stored.preferences).toBe(false);
  });

  it("verifies strictly necessary cookies are always locked and cannot be disabled in customization drawer", () => {
    render(<CookieConsent />);
    const customiseBtn = screen.getByTestId("cookie-btn-customise");
    fireEvent.click(customiseBtn);

    const drawer = screen.getByTestId("cookie-custom-drawer");
    expect(drawer).toHaveTextContent("Strictly Necessary");
    expect(drawer).toHaveTextContent("Always Active");

    // Ensure there is no checkbox toggle for Strictly Necessary
    expect(screen.queryByTestId("cookie-toggle-strictly-necessary")).toBeNull();
  });

  it("verifies footer social links and external resource attributes without fake certifications", () => {
    render(<Footer />);

    expect(screen.queryByTestId("footer-compliance-badges")).toBeNull();

    // Verify external links have target="_blank" and rel="noopener noreferrer"
    const retractionLink = screen.getByText("Retraction notices (external)").closest("a")!;
    expect(retractionLink).toHaveAttribute("target", "_blank");
    expect(retractionLink).toHaveAttribute("rel", "noopener noreferrer");
    expect(retractionLink).toHaveAttribute("href", "https://retractionwatch.com");

    const crossrefLink = screen.getByText("Crossref Metadata Index").closest("a")!;
    expect(crossrefLink).toHaveAttribute("target", "_blank");
    expect(crossrefLink).toHaveAttribute("rel", "noopener noreferrer");
    expect(crossrefLink).toHaveAttribute("href", "https://crossref.org");
  });
});

describe("Milestone 3 Empirical Adversarial Challenge: Responsive Viewport Grid & Token Invariants", () => {
  afterEach(() => {
    cleanup();
  });

  it("verifies Hero component layout structure across 320px, 768px, 1024px, 1200px breakpoints", () => {
    render(<Hero />);

    // Eyebrow badge
    const badge = screen.getByTestId("hero-badge");
    expect(badge).toBeInTheDocument();
    expect(badge.className).toContain("font-mono");

    // Headline tracking and responsive font sizes
    const headline = screen.getByTestId("hero-headline");
    expect(headline.className).toContain("font-display");
    expect(headline.className).toContain("tracking-[-0.03em]");
    expect(headline.className).toContain("text-3xl");
    expect(headline.className).toContain("sm:text-5xl");
    expect(headline.className).toContain("md:text-[58px]");

    // Dual CTAs responsiveness: flex-col on mobile, flex-row on sm+
    const subtext = headline.nextElementSibling;
    const ctaContainer = subtext ? subtext.nextElementSibling : null;
    expect(ctaContainer).not.toBeNull();
    expect(ctaContainer?.className).toContain("flex-col");
    expect(ctaContainer?.className).toContain("sm:flex-row");

    // Static Manuscript Preview card max width 820px
    const demoContainer = screen.getByTestId("hero-demo-container");
    expect(demoContainer.className).toContain("max-w-[820px]");
    expect(demoContainer.className).toContain("rounded-[16px]");
    expect(demoContainer.className).toContain("border-[#C7BC9F]");
  });

  it("verifies FeatureTriptych 3-card grid: 1 col on mobile, 3 cols on lg (1024px+)", () => {
    render(<FeatureTriptych />);
    const triptych = screen.getByTestId("landing-feature-triptych");
    const grid = triptych.querySelector(".grid")!;
    expect(grid.className).toContain("grid-cols-1");
    expect(grid.className).toContain("lg:grid-cols-3");

    // Verify each card enforces 16px card radius, #C7BC9F rule border, and zero drop shadows
    const cards = [
      screen.getByTestId("triptych-card-discovery"),
      screen.getByTestId("triptych-card-verification"),
      screen.getByTestId("triptych-card-auditing"),
    ];

    cards.forEach((card) => {
      expect(card.className).toContain("rounded-[16px]");
      expect(card.className).toContain("border-[#C7BC9F]");
      expect(card.className).toContain("shadow-none");
    });
  });

  it("verifies EnterpriseBand keeps dual CTAs responsive and no fabricated stat grid", () => {
    render(<EnterpriseBand />);

    const ctas = screen.getByTestId("enterprise-ctas");
    expect(ctas.className).toContain("flex-col");
    expect(ctas.className).toContain("sm:flex-row");
    expect(screen.queryByTestId("enterprise-stat-grid")).toBeNull();
  });

  it("verifies Footer responsive layout: 1 col on 320px, 2 cols on sm (640px), 3 cols on md (768px), 12 cols on lg (1024px+)", () => {
    render(<Footer />);
    const footer = screen.getByTestId("landing-footer");
    const mainGrid = footer.querySelector(".grid")!;
    expect(mainGrid.className).toContain("grid-cols-1");
    expect(mainGrid.className).toContain("sm:grid-cols-2");
    expect(mainGrid.className).toContain("md:grid-cols-3");
    expect(mainGrid.className).toContain("lg:grid-cols-12");

    // 1200px max container constraint
    const innerContainer = footer.querySelector(".max-w-\\[1200px\\]");
    expect(innerContainer).not.toBeNull();
  });

  it("guarantees 100% absence of unauthorized drop shadow classes across all Milestone 3 owned components", () => {
    const { container: headerContainer } = render(<Header />);
    const { container: heroContainer } = render(<Hero />);
    const { container: triptychContainer } = render(<FeatureTriptych />);
    const { container: enterpriseContainer } = render(<EnterpriseBand />);
    const { container: footerContainer } = render(<Footer />);
    const { container: cookieContainer } = render(<CookieConsent />);

    const m3Containers = [
      headerContainer,
      heroContainer,
      triptychContainer,
      enterpriseContainer,
      footerContainer,
      cookieContainer,
    ];

    const forbiddenShadows = [
      "shadow-sm",
      "shadow-md",
      "shadow-lg",
      "shadow-xl",
      "shadow-2xl",
      "shadow-inner",
    ];

    m3Containers.forEach((container) => {
      const allElements = container.querySelectorAll("*");
      allElements.forEach((el) => {
        const classList = Array.from(el.classList);
        forbiddenShadows.forEach((forbidden) => {
          expect(classList).not.toContain(forbidden);
        });
      });
    });
  });
});
