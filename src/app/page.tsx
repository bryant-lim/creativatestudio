"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import BeadSculpture from "@/components/BeadSculpture";
import Chatbot from "@/components/Chatbot";
import Navbar from "@/components/Navbar";
import type { ShapeName } from "@/lib/beads";
import { 
  Code2, 
  Layout, 
  Smartphone, 
  BarChart3, 
  Bot, 
  LifeBuoy,
  ArrowRight,
  Pause,
  Play,
  type LucideIcon
} from "lucide-react";

const services: { title: string; shape: ShapeName; Icon: LucideIcon; description: string }[] = [
  {
    title: "Web Design & e-Commerce",
    shape: "browser",
    Icon: Layout,
    description: "Bespoke, conversion-optimized storefronts and brand profiles that scale with your business.",
  },
  {
    title: "Software Development",
    shape: "code",
    Icon: Code2,
    description: "Custom software and automation workflows tailored to streamline your specific operations.",
  },
  {
    title: "Mobile App Development",
    shape: "phone",
    Icon: Smartphone,
    description: "High-performance iOS and Android applications built for speed and user engagement.",
  },
  {
    title: "Digital Marketing",
    shape: "chart",
    Icon: BarChart3,
    description: "Strategic Google and Facebook Ads combined with SEO to bring the right audience to you.",
  },
  {
    title: "AI Chatbots & Automation",
    shape: "bot",
    Icon: Bot,
    description: "Custom AI assistants and conversational agents trained on your business data to answer customer enquiries and capture leads 24/7.",
  },
  {
    title: "Technical Support & Maintenance",
    shape: "lifebuoy",
    Icon: LifeBuoy,
    description: "Dedicated technical assistance and regular maintenance for your digital platforms and systems, letting you focus entirely on growing your business.",
  },
];

const SHAPE_SECONDS = 4.5;

export default function Home() {
  // null shows the logo; otherwise the index of the service being built in 3D.
  const [active, setActive] = useState<number | null>(null);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => {
      setActive((i) => (i === null ? 0 : i === services.length - 1 ? null : i + 1));
    }, SHAPE_SECONDS * 1000);
    return () => clearInterval(timer);
  }, [playing]);

  const motionToggle = (
    <button
      type="button"
      className="icon-btn motion-toggle"
      onClick={() => setPlaying((p) => !p)}
      aria-label={playing ? "Pause slideshow" : "Play slideshow"}
    >
      {playing ? <Pause size={18} /> : <Play size={18} />}
    </button>
  );

  const clients = [
    { name: "Country Farm Organics", src: "/client-logo/Country-Farm-Organics-Logo.png" },
    { name: "KyKidsCA", src: "/client-logo/KyKidsCA_Round_Logo.png" },
    { name: "APM", src: "/client-logo/Logo_APM-1.png" },
    { name: "CMF Global", src: "/client-logo/cmf-logo.png" },
    { name: "EA Detailer", src: "/client-logo/eadetailer-logo-silver-03.png" },
    { name: "IGP", src: "/client-logo/igp_main_logo.png" },
    { name: "Lolo", src: "/client-logo/logo-lolo-1.png" },
    { name: "TalentHouz", src: "/client-logo/talenthouz-logo.png" },
    { name: "UTS", src: "/client-logo/uts-logo.png" },
    { name: "Smart Maths", src: "/client-logo/smart-maths-logo.png" },
    { name: "Conceptine", src: "/client-logo/conceptine-logo.png" },
    { name: "MAPCOT", src: "/client-logo/mapcot-logo.png" },
    { name: "Windscreen2U", src: "/client-logo/windscreen2u-logo.jpg" },
    { name: "Zemlya Clinic", src: "/client-logo/zemlya-clinic-logo.png" },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": "Creativate Studio",
    "image": "https://creativatestudio.my/logo.png",
    "@id": "https://creativatestudio.my/#organization",
    "url": "https://creativatestudio.my",
    "telephone": "+60173565462",
    "description": "Professional digital agency specializing in custom AI chatbots & automation, web development, custom software development, digital marketing, and tech support for Malaysian businesses.",
    "areaServed": "MY",
    "sameAs": [
      "https://t.me/bryantlim"
    ],
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "B2-2-3, 1, Jln Dutamas 1, Solaris Dutamas",
      "addressLocality": "Kuala Lumpur",
      "addressRegion": "Wilayah Persekutuan",
      "postalCode": "50480",
      "addressCountry": "MY"
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday"
      ],
      "opens": "09:00",
      "closes": "18:00"
    }
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Navigation */}
      <Navbar />

      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-grid">
          <div className="animate-slide">
            <h1>
              Innovating Digital Growth for <span className="gradient-text">Malaysian SMEs</span>
            </h1>
            <p className="hero-lead">
              We build high-performance websites, custom software, and digital strategies that transform how you do business.
            </p>
            <div className="hero-actions">
              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent("welly-ai-open"))}
                className="btn-primary"
              >
                Start Your Project <ArrowRight size={18} />
              </button>
              <Link href="#portfolio" className="glass-card">
                View Our Work
              </Link>
            </div>
          </div>

          <div className="hero-stage">
            <BeadSculpture shape={active === null ? "logo" : services[active].shape} />
            <p className="shape-title">{active === null ? "Creativate Studio" : services[active].title}</p>
            <div className="shape-picker" role="group" aria-label="Show a service in 3D">
              {services.map(({ title, Icon }, i) => (
                <button
                  key={title}
                  type="button"
                  className="icon-btn"
                  aria-label={title}
                  aria-pressed={active === i}
                  onClick={() => {
                    setActive(i);
                    setPlaying(false);
                  }}
                >
                  <Icon size={20} />
                </button>
              ))}
              {motionToggle}
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" style={{ padding: 'var(--section-padding)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', marginBottom: '16px' }}>Our Expertise</h2>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
              From initial design to complex custom software, we provide end-to-end digital solutions.
            </p>
          </div>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
            gap: '24px' 
          }}>
            {services.map((service, index) => (
              <div key={index} className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div style={{ 
                  width: '60px', 
                  height: '60px', 
                  borderRadius: '16px', 
                  background: 'rgba(255, 255, 255, 0.05)', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center' 
                }}>
                  <service.Icon size={28} color="var(--accent-secondary)" />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.5rem', marginBottom: '12px' }}>{service.title}</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>{service.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Markers / Portfolio Section */}
      <section id="portfolio" style={{ padding: 'var(--section-padding)', background: 'var(--bg-secondary)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', marginBottom: '16px' }}>Trusted by Local Businesses</h2>
            <p style={{ color: 'var(--text-secondary)' }}>Delivering digital excellence for Malaysian SMEs.</p>
          </div>
        </div>
        <div className="logo-ring-stage">
          <div className="logo-ring-tilt">
            <ul
              className={`logo-ring ${playing ? "" : "is-paused"}`}
              style={{ "--n": clients.length } as React.CSSProperties}
            >
              {clients.map((client, index) => (
                <li key={client.name} style={{ "--i": index } as React.CSSProperties}>
                  <div className="logo-face">
                    <img src={client.src} alt={client.name} />
                  </div>
                  <div className="logo-back" />
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '16px' }}>{motionToggle}</div>
      </section>

      {/* Footer Section */}
      <footer style={{ padding: '80px 0 40px', borderTop: '1px solid var(--glass-border)' }}>
        <div className="container">
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
            gap: '40px',
            marginBottom: '60px'
          }}>
            <div>
              <div style={{ marginBottom: '20px' }}>
                <img 
                  src="/logo.png" 
                  alt="Creativate Studio" 
                  style={{ 
                    height: '48px', 
                    width: 'auto',
                    filter: 'brightness(1.1) drop-shadow(0 0 15px rgba(255,255,255,0.1))'
                  }} 
                />
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                Professional digital agency specializing in web development, custom software, and business automation for the Malaysian market.
              </p>
            </div>
            <div>
              <h4 style={{ marginBottom: '20px' }}>Services</h4>
              <ul style={{ listStyle: 'none', color: 'var(--text-secondary)', fontSize: '0.9rem', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <li>Web Development</li>
                <li>Custom Software</li>
                <li>Mobile Apps</li>
                <li>SEO & Marketing</li>
              </ul>
            </div>
            <div>
              <h4 style={{ marginBottom: '20px' }}>Contact</h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '20px', lineHeight: '1.5' }}>
                B2-2-3, 1, Jln Dutamas 1,<br />
                Solaris Dutamas, 50480 Kuala Lumpur,<br />
                Wilayah Persekutuan Kuala Lumpur
              </p>
              
              {/* Hostinger Partner Promotion */}
              <div className="hostinger-promo-container">
                <a 
                  href="https://www.hostinger.com?REFERRALCODE=9YCCREATI5V8" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hostinger-badge-link"
                >
                  <img 
                    src="/hostinger-partner.svg" 
                    alt="Hostinger Partner" 
                    style={{ 
                      width: '130px', 
                      height: 'auto', 
                      display: 'block' 
                    }} 
                  />
                </a>
                <p style={{ 
                  color: 'var(--text-secondary)', 
                  fontSize: '0.75rem', 
                  marginTop: '8px', 
                  lineHeight: '1.4',
                  maxWidth: '140px'
                }}>
                  Save 20% for hosting & VPS on 12+ month plans.
                </p>
              </div>
            </div>
          </div>
          <div style={{ 
            textAlign: 'center', 
            paddingTop: '40px', 
            borderTop: '1px solid var(--glass-border)',
            color: 'var(--text-secondary)',
            fontSize: '0.8rem'
          }}>
            © {new Date().getFullYear()} Creativate Studio. All rights reserved.
          </div>
        </div>
      </footer>
      <Chatbot />
    </main>
  );
}
