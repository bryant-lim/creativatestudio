"use client";

import { useState } from "react";
import Link from "next/link";
import Chatbot from "@/components/Chatbot";
import { 
  Cpu, 
  Database, 
  HardDrive, 
  Terminal, 
  Copy, 
  Check, 
  ExternalLink, 
  Globe, 
  Sparkles, 
  Server, 
  Zap,
  ArrowRight,
  MessageCircle,
  Play
} from "lucide-react";

export default function HostingPage() {
  const [copied, setCopied] = useState(false);
  const couponCode = "9YCCREATI5V8";
  const referralLink = "https://www.hostinger.com?REFERRALCODE=9YCCREATI5V8";

  const handleCopy = () => {
    navigator.clipboard.writeText(couponCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const vpsFeatures = [
    {
      title: "AMD EPYC™ Processors",
      description: "Virtualization-optimized server CPUs delivering incredible multi-threaded capability and high-compute speeds for demanding applications.",
      icon: <Cpu className="w-6 h-6 text-purple-400" />,
    },
    {
      title: "NVMe SSD Storage",
      description: "Blazing-fast enterprise read/write speeds, reducing latency and ensuring near-instantaneous page and database query load times.",
      icon: <HardDrive className="w-6 h-6 text-cyan-400" />,
    },
    {
      title: "KVM Virtualization",
      description: "Completely isolated environments with fully dedicated RAM, CPU, and disk space, guaranteeing private-apartment stability and full root access.",
      icon: <Server className="w-6 h-6 text-pink-400" />,
    },
    {
      title: "Kodee AI Assistant",
      description: "Hostinger's built-in VPS AI terminal assistant. Instantly generate commands, configure firewalls, and troubleshoot settings via natural language.",
      icon: <Terminal className="w-6 h-6 text-indigo-400" />,
    },
  ];

  const useCases = [
    {
      title: "High-Traffic e-Commerce & Web Platforms",
      description: "Ideal for resource-intensive WooCommerce, Magento, or custom-built e-Commerce sites that require zero-downtime scalability and fast checkouts.",
      icon: <Zap className="w-5 h-5 text-emerald-400" />,
    },
    {
      title: "Custom Applications, APIs & Databases",
      description: "Host custom backend microservices (Node.js, Python, Go, PHP) and databases (PostgreSQL, MongoDB) with dedicated virtual resources.",
      icon: <Database className="w-5 h-5 text-blue-400" />,
    },
    {
      title: "n8n Workflows & Self-Hosted AI Apps",
      description: "Seamlessly deploy automated task workflows via n8n, or self-host secure private AI chat interfaces like Open WebUI, LibreChat, or LobeChat.",
      icon: <Sparkles className="w-5 h-5 text-pink-400" />,
    },
  ];

  return (
    <main style={{ background: '#0a0a0c', minHeight: '100vh', color: '#ffffff' }}>
      {/* Navigation */}
      <nav style={{ 
        position: 'fixed', 
        top: 0, 
        width: '100%', 
        zIndex: 100, 
        padding: '24px 0',
        background: 'rgba(10, 10, 12, 0.8)',
        backdropFilter: 'blur(10px)',
        borderBottom: '1px solid var(--glass-border)'
      }}>
        <div className="container nav-container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Link href="/" style={{ display: 'flex', alignItems: 'center' }}>
            <img 
              src="/logo.png" 
              alt="Creativate Studio" 
              style={{ 
                height: '60px', 
                width: 'auto',
                filter: 'brightness(1.1) drop-shadow(0 0 15px rgba(255,255,255,0.1))'
              }} 
            />
          </Link>
          <div style={{ display: 'flex', gap: '30px', alignItems: 'center' }}>
            <Link href="/" style={{ fontSize: '0.9rem', fontWeight: 500, color: 'var(--text-secondary)' }}>Home</Link>
            <Link href="/crm" style={{ fontSize: '0.9rem', fontWeight: 500, color: 'var(--text-secondary)' }}>CRM Platform</Link>
            <button 
              onClick={() => {
                if (typeof window !== "undefined") {
                  window.dispatchEvent(new CustomEvent("welly-ai-open"));
                }
              }} 
              className="btn-primary" 
              style={{ padding: '8px 20px', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', border: 'none' }}
            >
              <MessageCircle size={16} /> <span className="mobile-hide">Talk to Us</span><span style={{ display: 'none' }} className="mobile-show">Talk</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section style={{ 
        padding: '200px 0 100px', 
        textAlign: 'center',
        background: 'radial-gradient(circle at 50% 30%, rgba(139, 92, 246, 0.15) 0%, transparent 50%)'
      }}>
        <div className="container animate-slide">
          <span style={{
            display: 'inline-block',
            background: 'rgba(139, 92, 246, 0.1)',
            border: '1px solid rgba(139, 92, 246, 0.3)',
            color: '#c084fc',
            fontSize: '0.8rem',
            fontWeight: 600,
            padding: '6px 16px',
            borderRadius: '50px',
            marginBottom: '24px',
            textTransform: 'uppercase',
            letterSpacing: '0.05em'
          }}>
            Hostinger Official Partner
          </span>
          <h1 style={{ fontSize: 'clamp(2.2rem, 6vw, 4.2rem)', maxWidth: '900px', margin: '0 auto 24px', lineHeight: '1.15' }}>
            High-Performance <span className="gradient-text">VPS & Cloud Hosting</span>
          </h1>
          <p style={{ 
            fontSize: 'clamp(1rem, 2vw, 1.15rem)', 
            color: 'var(--text-secondary)', 
            maxWidth: '650px', 
            margin: '0 auto 40px',
            lineHeight: '1.6'
          }}>
            Experience dedicated resources, ultra-fast load times, and built-in AI assistance. Locally deployed in Malaysia for maximum speeds.
          </p>

          {/* Referral Coupon Widget */}
          <div className="glass-card" style={{ 
            maxWidth: '550px', 
            margin: '0 auto', 
            padding: '30px', 
            borderRadius: '24px',
            border: '1px solid rgba(139, 92, 246, 0.25)',
            boxShadow: '0 8px 32px rgba(139, 92, 246, 0.1)',
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '10px', color: '#c084fc' }}>Exclusive Partner Offer</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '24px' }}>
              Enjoy <strong>20% OFF</strong> VPS & Hosting on 12+ month plans.
            </p>

            <div style={{ 
              display: 'flex', 
              flexDirection: 'column', 
              gap: '16px',
              alignItems: 'center'
            }}>
              {/* Copy Coupon Box */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                background: '#121215',
                border: '1px solid var(--glass-border)',
                borderRadius: '50px',
                padding: '8px 24px',
                width: '100%',
                maxWidth: '340px',
                justifyContent: 'space-between'
              }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Coupon:</span>
                <span style={{ fontSize: '1.1rem', fontWeight: 700, fontFamily: 'monospace', color: '#ffffff' }}>{couponCode}</span>
                <button 
                  onClick={handleCopy}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: copied ? '#34d399' : '#a1a1aa',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    transition: 'all 0.2s ease',
                    padding: '6px'
                  }}
                  title="Copy coupon code"
                >
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                  <span>{copied ? "Copied!" : "Copy"}</span>
                </button>
              </div>

              {/* Redirect Referral Link */}
              <a 
                href={referralLink}
                target="_blank" 
                rel="noopener noreferrer"
                className="btn-primary"
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '8px', 
                  textDecoration: 'none',
                  padding: '14px 36px',
                  borderRadius: '50px',
                  fontWeight: 600,
                  fontSize: '0.95rem'
                }}
              >
                Apply Coupon & Visit Hostinger <ExternalLink size={16} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Local Malaysia Deployment Section */}
      <section style={{ padding: 'var(--section-padding)', background: '#121215' }}>
        <div className="container">
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
            gap: '50px',
            alignItems: 'center' 
          }}>
            <div>
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                background: 'rgba(6, 182, 212, 0.1)',
                border: '1px solid rgba(6, 182, 212, 0.2)',
                color: '#22d3ee',
                padding: '6px 14px',
                borderRadius: '50px',
                fontSize: '0.8rem',
                fontWeight: 600,
                marginBottom: '20px'
              }}>
                <Globe size={14} /> Local Latency Advantage
              </div>
              <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', marginBottom: '20px', lineHeight: '1.2' }}>
                Deployed Locally in <span className="gradient-text">Malaysia</span>
              </h2>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '24px', lineHeight: '1.7' }}>
                Deploying servers close to your audience is key to business growth. With Hostinger's local datacenter in Malaysia, your local users experience ultra-low latency, blazing-fast web loads, and robust network throughput.
              </p>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '16px', color: 'var(--text-secondary)' }}>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                  <div style={{ minWidth: '24px', height: '24px', borderRadius: '50%', background: 'rgba(6, 182, 212, 0.1)', display: 'flex', alignItems: 'center', justifyItems: 'center', color: '#22d3ee', marginTop: '2px' }}>
                    <Check size={14} style={{ margin: 'auto' }} />
                  </div>
                  <span><strong>Sub-10ms Latency</strong>: Fast performance and immediate responsiveness for local visitors.</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                  <div style={{ minWidth: '24px', height: '24px', borderRadius: '50%', background: 'rgba(6, 182, 212, 0.1)', display: 'flex', alignItems: 'center', justifyItems: 'center', color: '#22d3ee', marginTop: '2px' }}>
                    <Check size={14} style={{ margin: 'auto' }} />
                  </div>
                  <span><strong>Improved Search Engine SEO</strong>: Google rewards faster localized response times with higher organic search rankings.</span>
                </li>
              </ul>
            </div>
            <div className="glass-card" style={{ padding: '40px', position: 'relative' }}>
              <div style={{
                position: 'absolute',
                top: '20px',
                right: '20px',
                width: '12px',
                height: '12px',
                borderRadius: '50%',
                background: '#22d3ee',
                boxShadow: '0 0 15px #22d3ee'
              }}></div>
              <h3 style={{ fontSize: '1.35rem', marginBottom: '24px' }}>Malaysia Infrastructure Network</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div style={{ borderLeft: '3px solid #22d3ee', paddingLeft: '16px' }}>
                  <h4 style={{ fontSize: '1rem', color: '#ffffff', marginBottom: '6px' }}>Kuala Lumpur Datacenter</h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Strategically peered to optimize local ISPs, ensuring high speed across Peninsular & East Malaysia.</p>
                </div>
                <div style={{ borderLeft: '3px solid rgba(255,255,255,0.1)', paddingLeft: '16px' }}>
                  <h4 style={{ fontSize: '1rem', color: '#ffffff', marginBottom: '6px' }}>Full Redundancy</h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Automated power, cooling backups, and continuous network monitoring to ensure maximum uptime.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hardware / Features Section */}
      <section style={{ padding: 'var(--section-padding)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', marginBottom: '16px' }}>Enterprise-Grade Server Stack</h2>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
              Equipped with cutting-edge physical hardware and virtual environments to power complex pipelines.
            </p>
          </div>

          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', 
            gap: '24px' 
          }}>
            {vpsFeatures.map((feat, idx) => (
              <div key={idx} className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '12px',
                  background: 'rgba(255,255,255,0.03)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '1px solid var(--glass-border)'
                }}>
                  {feat.icon}
                </div>
                <h3 style={{ fontSize: '1.2rem' }}>{feat.title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.5' }}>{feat.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VPS Use Cases Section */}
      <section style={{ padding: 'var(--section-padding)', background: '#121215' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', marginBottom: '16px' }}>VPS Use Cases</h2>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
              Unlocking capabilities that traditional shared web hosting cannot handle.
            </p>
          </div>

          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
            gap: '24px' 
          }}>
            {useCases.map((use, idx) => (
              <div key={idx} className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '20px', background: 'rgba(255,255,255,0.01)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    background: 'rgba(139, 92, 246, 0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    {use.icon}
                  </div>
                  <h3 style={{ fontSize: '1.15rem' }}>{use.title}</h3>
                </div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.6' }}>{use.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Web Hosting Highlight Section */}
      <section style={{ padding: 'var(--section-padding)' }}>
        <div className="container">
          <div className="glass-card" style={{
            background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.05), rgba(6, 182, 212, 0.05))',
            border: '1px solid rgba(139, 92, 246, 0.15)',
            borderRadius: '32px',
            padding: '50px',
            textAlign: 'center'
          }}>
            <h2 style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.4rem)', marginBottom: '16px' }}>Need Simple, Managed Web Hosting?</h2>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '650px', margin: '0 auto 36px', lineHeight: '1.6' }}>
              If your business does not require full root access or virtualized instances, Hostinger's standard <strong>Managed Web Hosting</strong> is the perfect fit. Ideal for small business sites, portfolios, and standard WordPress platforms.
            </p>
            <div style={{ 
              display: 'flex', 
              flexWrap: 'wrap', 
              justifyContent: 'center', 
              gap: '40px',
              marginBottom: '36px'
            }}>
              <div>
                <h4 style={{ color: '#ffffff', marginBottom: '8px' }}>Managed WordPress</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Automated setups, updates, and optimization.</p>
              </div>
              <div style={{ borderLeft: '1px solid var(--glass-border)', display: 'block' }} className="mobile-hide"></div>
              <div>
                <h4 style={{ color: '#ffffff', marginBottom: '8px' }}>Free SSL & Domain</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Secure encryption and custom domain included.</p>
              </div>
              <div style={{ borderLeft: '1px solid var(--glass-border)', display: 'block' }} className="mobile-hide"></div>
              <div>
                <h4 style={{ color: '#ffffff', marginBottom: '8px' }}>99.9% Uptime SLA</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Fully monitored cloud infrastructure.</p>
              </div>
            </div>
            <a 
              href={referralLink}
              target="_blank" 
              rel="noopener noreferrer"
              className="btn-primary"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', textDecoration: 'none' }}
            >
              Explore Web Hosting Plans <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* Bottom Promo Section */}
      <section style={{ 
        padding: '100px 0', 
        textAlign: 'center', 
        background: 'radial-gradient(circle at 50% 70%, rgba(139, 92, 246, 0.1) 0%, transparent 60%)',
        borderTop: '1px solid var(--glass-border)' 
      }}>
        <div className="container">
          <h2 style={{ fontSize: '2rem', marginBottom: '16px' }}>Ready to Scale Your Infrastructure?</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '36px', maxWidth: '500px', margin: '0 auto 36px' }}>
            Click below to choose your plan, apply coupon <strong>{couponCode}</strong> at checkout, and save an extra 20%.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', alignItems: 'center' }}>
            <a 
              href={referralLink}
              target="_blank" 
              rel="noopener noreferrer"
              className="btn-primary"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', textDecoration: 'none' }}
            >
              Get Started on Hostinger <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '80px 0 40px', borderTop: '1px solid var(--glass-border)', background: '#0a0a0c' }}>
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
                <li><Link href="/crm" style={{ color: 'inherit', textDecoration: 'none' }}>ERP & CRM Solutions</Link></li>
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

      {/* Chatbot */}
      <Chatbot />
    </main>
  );
}
