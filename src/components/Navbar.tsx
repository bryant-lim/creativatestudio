"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { MessageCircle, Menu, X } from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
}

interface NavbarProps {
  items?: NavItem[];
}

const defaultNavItems: NavItem[] = [
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "CRM Platform", href: "/crm" },
  { label: "SLOS", href: "/slos" },
  { label: "Server Hosting", href: "/hosting" },
];

export default function Navbar({ items = defaultNavItems }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const openWellyAI = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("welly-ai-open"));
    }
    setMobileMenuOpen(false);
  };

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Prevent scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  return (
    <header className="main-navbar">
      <div className="container nav-container">
        {/* Brand Logo */}
        <Link href="/" className="nav-logo" onClick={() => setMobileMenuOpen(false)}>
          <img
            src="/logo.png"
            alt="Creativate Studio"
            className="nav-logo-img"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="desktop-nav" aria-label="Main Navigation">
          <div className="desktop-nav-links">
            {items.map((item) => (
              <Link
                key={item.href + item.label}
                href={item.href}
                className="nav-link"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <button
            onClick={openWellyAI}
            className="btn-primary nav-cta-btn"
            type="button"
          >
            <MessageCircle size={16} />
            <span>Talk to Us</span>
          </button>
        </nav>

        {/* Mobile Actions: CTA + Hamburger */}
        <div className="mobile-header-actions">
          <button
            onClick={openWellyAI}
            className="btn-primary nav-cta-btn mobile-cta-btn"
            type="button"
          >
            <MessageCircle size={15} />
            <span>Talk</span>
          </button>

          <button
            type="button"
            className="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      <div
        className={`mobile-menu-overlay ${mobileMenuOpen ? "open" : ""}`}
        onClick={() => setMobileMenuOpen(false)}
        aria-hidden={!mobileMenuOpen}
      >
        <div
          className="mobile-menu-content"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="mobile-nav-links">
            {items.map((item) => (
              <Link
                key={item.href + item.label}
                href={item.href}
                className="mobile-nav-link"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="mobile-menu-footer">
            <button
              onClick={openWellyAI}
              className="btn-primary mobile-menu-cta"
              type="button"
            >
              <MessageCircle size={18} />
              <span>Talk to Us</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
