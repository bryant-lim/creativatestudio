"use client";

import { useState } from "react";
import Link from "next/link";
import Chatbot from "@/components/Chatbot";
import { 
  Layout, 
  MessageSquare, 
  Zap, 
  Users, 
  BarChart3, 
  CheckCircle2, 
  ChevronDown, 
  Bot, 
  Share2, 
  Clock, 
  ArrowRight,
  Sparkles,
  Layers,
  Sliders,
  DollarSign
} from "lucide-react";

export default function CRMPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const openWellyAI = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("welly-ai-open"));
    }
  };

  const faqs = [
    {
      q: "Do you offer a free trial?",
      a: "We do not offer a free trial. However, our team provides live interactive demos to showcase the platform's capabilities and ensure it aligns with your workflow before onboarding."
    },
    {
      q: "Can I add more users to my team plan?",
      a: "Yes! Your standard plan includes 5 users. Additional team members can be added anytime at RM49 per user/month."
    },
    {
      q: "Can I integrate a standard personal or business WhatsApp number?",
      a: "Our CRM connects exclusively via the Official WhatsApp Business API. This guarantees compliance with Meta policies and protects your business from number bans."
    },
    {
      q: "Are there additional charges for sending WhatsApp messages?",
      a: "Outbound business-initiated messages require Meta-approved templates. Each template message initiates a 24-hour customer service window, and Meta message charges are billed directly to your WhatsApp Business Account according to Meta's standard rates."
    },
    {
      q: "Do you offer custom system modifications?",
      a: "Yes! We offer custom workflow developments, custom fields, and tailored features for an additional project fee based on your technical scope."
    },
    {
      q: "Can I integrate my existing internal software or third-party systems?",
      a: "Yes, we can build custom integrations with your existing systems for an additional fee, provided your software is API-enabled."
    },
    {
      q: "How fast can the platform be set up after payment confirmation?",
      a: "Standard CRM platforms are fully provisioned and ready for your team within 2 business days following payment confirmation."
    },
    {
      q: "Is the AI Chatbot usage unlimited?",
      a: "To ensure maximum system reliability and predictable monthly costs, our RM189/month add-on includes a Fair Usage Allowance of 900 complete customer inquiries per month. This easily supports typical growth-stage businesses handling 30 automated customer interactions every day, 24/7. If you exceed your monthly allowance, your service remains uninterrupted, and you can top up additional inquiry packs anytime at a flat rate."
    },
    {
      q: "Can I train my chatbot to suit my business operations?",
      a: "Yes! You can provide your business information, Standard Operating Procedures (SOPs), product catalogues, and conversation guardrails to tailor the AI chatbot specifically to your business workflows."
    },
    {
      q: "What is the standard contract period?",
      a: "Our standard contract term is 1 year, with annual advance prepayment."
    },
    {
      q: "Is there an initial platform setup fee?",
      a: "Yes, there is a standard one-time platform setup fee of RM1,499, which covers domain binding, system initialization, and cloud environment setup (excluding custom developments & API integrations)."
    }
  ];

  return (
    <div style={{ background: 'var(--bg-dark)', color: 'var(--text-primary)', minHeight: '100vh', overflowX: 'hidden' }}>
      {/* Navigation */}
      <nav style={{ 
        position: 'fixed', 
        top: 0, 
        left: 0, 
        right: 0, 
        zIndex: 100, 
        background: 'rgba(10, 10, 15, 0.8)', 
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--glass-border)',
        padding: '20px 0'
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
            <a href="#use-case" className="mobile-hide" style={{ fontSize: '0.9rem', fontWeight: 500, color: 'var(--text-secondary)' }}>Use Case</a>
            <a href="#features" className="mobile-hide" style={{ fontSize: '0.9rem', fontWeight: 500, color: 'var(--text-secondary)' }}>Features</a>
            <a href="#addons" className="mobile-hide" style={{ fontSize: '0.9rem', fontWeight: 500, color: 'var(--text-secondary)' }}>Add-ons</a>
            <a href="#pricing" className="mobile-hide" style={{ fontSize: '0.9rem', fontWeight: 500, color: 'var(--text-secondary)' }}>Pricing</a>
            <a href="#faq" className="mobile-hide" style={{ fontSize: '0.9rem', fontWeight: 500, color: 'var(--text-secondary)' }}>FAQ</a>
            <button 
              onClick={openWellyAI} 
              className="btn-primary" 
              style={{ padding: '8px 20px', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', border: 'none' }}
            >
              <MessageSquare size={16} /> <span className="mobile-hide">Talk to Us</span><span style={{ display: 'none' }} className="mobile-show">Talk</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section style={{ 
        padding: '180px 0 100px', 
        textAlign: 'center',
        background: 'radial-gradient(circle at 50% 30%, rgba(139, 92, 246, 0.18) 0%, transparent 60%)'
      }}>
        <div className="container animate-slide">
          <h1 style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', maxWidth: '950px', margin: '0 auto 24px', lineHeight: 1.15 }}>
            Accelerate Growth & Close Deals Faster with Our <span className="gradient-text">Modern Sales CRM</span>
          </h1>

          <p style={{ 
            fontSize: 'clamp(1rem, 2vw, 1.2rem)', 
            color: 'var(--text-secondary)', 
            maxWidth: '680px', 
            margin: '0 auto 36px',
            lineHeight: 1.6
          }}>
            Automate lead capture, streamline pipeline stages, and empower your sales team with real-time analytics and seamless customer messaging.
          </p>

          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap', alignItems: 'center', marginBottom: '40px' }}>
            <button 
              onClick={openWellyAI} 
              className="btn-primary" 
              style={{ padding: '14px 32px', fontSize: '1rem', display: 'inline-flex', alignItems: 'center', gap: '10px', cursor: 'pointer', border: 'none' }}
            >
              Get Started Now <ArrowRight size={18} />
            </button>
            <a 
              href="#use-case" 
              className="glass-card" 
              style={{ padding: '14px 28px', fontSize: '1rem', display: 'inline-flex', alignItems: 'center', gap: '8px', textDecoration: 'none', color: 'var(--text-primary)' }}
            >
              Explore 360° Use Case
            </a>
          </div>

          {/* Pricing Highlight Pill */}
          <div style={{ 
            display: 'inline-flex', 
            alignItems: 'center', 
            gap: '12px',
            background: 'var(--glass-bg)',
            border: '1px solid var(--glass-border)',
            padding: '12px 24px',
            borderRadius: '16px',
            backdropFilter: 'blur(10px)'
          }}>
            <DollarSign size={20} className="text-cyan-400" />
            <span style={{ fontSize: '0.95rem', color: 'var(--text-secondary)' }}>
              Subscription starting from <strong style={{ color: '#fff', fontSize: '1.1rem' }}>RM389/month</strong> <span style={{ fontSize: '0.8rem', opacity: 0.7 }}>(5 Users Included)</span>
            </span>
          </div>
        </div>
      </section>

      {/* 360° End-to-End Use Case Section */}
      <section id="use-case" style={{ padding: '100px 0', borderTop: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.01)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto 60px' }}>
            <h2 className="gradient-text" style={{ fontSize: '2.5rem', marginBottom: '16px' }}>
              360° Sales & Lead Automation in Action
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
              See how our CRM solves critical operational bottlenecks, from the instant an ad is clicked to closing the sale and analyzing revenue performance.
            </p>
          </div>

          {/* 5-Step Process Pipeline */}
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', 
            gap: '20px',
            position: 'relative'
          }}>
            {/* Step 1 */}
            <div className="glass-card" style={{ padding: '24px 20px', borderRadius: '16px', display: 'flex', flexDirection: 'column', height: '100%' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <div style={{ 
                  width: '42px', 
                  height: '42px', 
                  borderRadius: '12px', 
                  background: 'rgba(56, 189, 248, 0.1)', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  color: '#38bdf8'
                }}>
                  <Share2 size={20} />
                </div>
                <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#38bdf8', background: 'rgba(56, 189, 248, 0.1)', padding: '4px 10px', borderRadius: '100px', letterSpacing: '0.5px' }}>01</span>
              </div>
              <h3 style={{ fontSize: '1.1rem', marginBottom: '10px', lineHeight: 1.3 }}>Instant Ad Lead Auto-Sync</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.5, flexGrow: 1 }}>
                Leads from Facebook, Instagram, Google Ads, or Web Forms sync instantly into your CRM with zero manual entry.
              </p>
            </div>

            {/* Step 2 */}
            <div className="glass-card" style={{ padding: '24px 20px', borderRadius: '16px', display: 'flex', flexDirection: 'column', height: '100%' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <div style={{ 
                  width: '42px', 
                  height: '42px', 
                  borderRadius: '12px', 
                  background: 'rgba(168, 85, 247, 0.1)', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  color: '#a855f7'
                }}>
                  <Clock size={20} />
                </div>
                <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#a855f7', background: 'rgba(168, 85, 247, 0.1)', padding: '4px 10px', borderRadius: '100px', letterSpacing: '0.5px' }}>02</span>
              </div>
              <h3 style={{ fontSize: '1.1rem', marginBottom: '10px', lineHeight: 1.3 }}>Rule Routing & SLA Timers</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.5, flexGrow: 1 }}>
                Leads auto-assign to sales reps via preset rules. SLA timers trigger instant alerts if a lead goes uncontacted.
              </p>
            </div>

            {/* Step 3 */}
            <div className="glass-card" style={{ padding: '24px 20px', borderRadius: '16px', display: 'flex', flexDirection: 'column', height: '100%' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <div style={{ 
                  width: '42px', 
                  height: '42px', 
                  borderRadius: '12px', 
                  background: 'rgba(34, 197, 94, 0.1)', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  color: '#22c55e'
                }}>
                  <MessageSquare size={20} />
                </div>
                <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#22c55e', background: 'rgba(34, 197, 94, 0.1)', padding: '4px 10px', borderRadius: '100px', letterSpacing: '0.5px' }}>03</span>
              </div>
              <h3 style={{ fontSize: '1.1rem', marginBottom: '10px', lineHeight: 1.3 }}>Direct WhatsApp in CRM</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.5, flexGrow: 1 }}>
                Reps message leads directly in CRM. Owners retain 100% conversation history, lead security, and team oversight.
              </p>
            </div>

            {/* Step 4 */}
            <div className="glass-card" style={{ padding: '24px 20px', borderRadius: '16px', display: 'flex', flexDirection: 'column', height: '100%' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <div style={{ 
                  width: '42px', 
                  height: '42px', 
                  borderRadius: '12px', 
                  background: 'rgba(236, 72, 153, 0.1)', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  color: '#ec4899'
                }}>
                  <Bot size={20} />
                </div>
                <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#ec4899', background: 'rgba(236, 72, 153, 0.1)', padding: '4px 10px', borderRadius: '100px', letterSpacing: '0.5px' }}>04</span>
              </div>
              <h3 style={{ fontSize: '1.1rem', marginBottom: '10px', lineHeight: 1.3 }}>24/7 AI Chatbot Nurturing</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.5, flexGrow: 1 }}>
                After-hours WhatsApp inquiries are pre-qualified 24/7 by AI and saved into your CRM pipeline automatically.
              </p>
            </div>

            {/* Step 5 */}
            <div className="glass-card" style={{ padding: '24px 20px', borderRadius: '16px', display: 'flex', flexDirection: 'column', height: '100%' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <div style={{ 
                  width: '42px', 
                  height: '42px', 
                  borderRadius: '12px', 
                  background: 'rgba(234, 179, 8, 0.1)', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  color: '#eab308'
                }}>
                  <BarChart3 size={20} />
                </div>
                <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#eab308', background: 'rgba(234, 179, 8, 0.1)', padding: '4px 10px', borderRadius: '100px', letterSpacing: '0.5px' }}>05</span>
              </div>
              <h3 style={{ fontSize: '1.1rem', marginBottom: '10px', lineHeight: 1.3 }}>Executive Sales Analytics</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.5, flexGrow: 1 }}>
                Real-time dashboard reporting gives business owners full visibility into sales trends, bottlenecks, and win rates.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Features - 1 Section Each */}
      <section id="features" style={{ padding: '100px 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto 80px' }}>
            <h2 className="gradient-text" style={{ fontSize: '2.5rem', marginBottom: '16px' }}>
              Core CRM Features
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
              Built from the ground up to give sales teams full clarity and execution power at every stage.
            </p>
          </div>

          {/* Feature 1 */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center', marginBottom: '100px' }} className="responsive-grid">
            <div className="feature-text">
              <div style={{ display: 'inline-flex', padding: '6px 14px', borderRadius: '100px', background: 'rgba(56, 189, 248, 0.1)', color: '#38bdf8', fontSize: '0.85rem', fontWeight: 600, marginBottom: '16px' }}>
                Pipeline Management
              </div>
              <h3 style={{ fontSize: '2rem', marginBottom: '20px' }}>Visual Lead & Pipeline Management</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', lineHeight: 1.7, marginBottom: '24px' }}>
                Track every deal visually with drag-and-drop Kanban boards. Move leads effortlessly between custom sales stages, monitor deal values, and never let a prospective client drop through the cracks.
              </p>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <li style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-secondary)' }}>
                  <CheckCircle2 size={18} className="text-cyan-400" /> Customizable visual Kanban stages
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-secondary)' }}>
                  <CheckCircle2 size={18} className="text-cyan-400" /> Quick lead filters and deal value aggregation
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-secondary)' }}>
                  <CheckCircle2 size={18} className="text-cyan-400" /> Real-time pipeline status updates
                </li>
              </ul>
            </div>
            <div className="glass-card feature-photo" style={{ 
              padding: '12px', 
              borderRadius: '16px', 
              overflow: 'hidden', 
              border: '1px solid var(--glass-border)',
              background: 'rgba(20, 20, 30, 0.6)',
              boxShadow: '0 15px 35px rgba(0,0,0,0.4)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '0 8px 10px' }}>
                <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ef4444' }}></div>
                <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#eab308' }}></div>
                <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#22c55e' }}></div>
              </div>
              <img 
                src="/crm-screenshots/crm-kanban.png" 
                alt="Creativate CRM Visual Kanban Board" 
                style={{ width: '100%', height: 'auto', borderRadius: '8px', display: 'block' }} 
              />
            </div>
          </div>

          {/* Feature 2 */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center', marginBottom: '100px' }} className="responsive-grid">
            <div className="glass-card feature-photo" style={{ 
              padding: '12px', 
              borderRadius: '16px', 
              overflow: 'hidden', 
              border: '1px solid var(--glass-border)',
              background: 'rgba(20, 20, 30, 0.6)',
              boxShadow: '0 15px 35px rgba(0,0,0,0.4)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '0 8px 10px' }}>
                <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ef4444' }}></div>
                <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#eab308' }}></div>
                <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#22c55e' }}></div>
              </div>
              <img 
                src="/crm-screenshots/crm-deal-detail.png" 
                alt="Creativate CRM Opportunity Detail" 
                style={{ width: '100%', height: 'auto', borderRadius: '8px', display: 'block' }} 
              />
            </div>
            <div className="feature-text">
              <div style={{ display: 'inline-flex', padding: '6px 14px', borderRadius: '100px', background: 'rgba(168, 85, 247, 0.1)', color: '#a855f7', fontSize: '0.85rem', fontWeight: 600, marginBottom: '16px' }}>
                Lifecycle Tracking
              </div>
              <h3 style={{ fontSize: '2rem', marginBottom: '20px' }}>Contact & Opportunity Lifecycle Tracking</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', lineHeight: 1.7, marginBottom: '24px' }}>
                Gain complete visibility into customer relationships. View complete contact histories, expected closing dates, forecasted revenue, and past interactions all in one unified profile.
              </p>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <li style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-secondary)' }}>
                  <CheckCircle2 size={18} className="text-purple-400" /> Complete 360-degree customer activity history
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-secondary)' }}>
                  <CheckCircle2 size={18} className="text-purple-400" /> Expected revenue forecasting & probability modeling
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-secondary)' }}>
                  <CheckCircle2 size={18} className="text-purple-400" /> Detailed contact notes and document attachments
                </li>
              </ul>
            </div>
          </div>

          {/* Feature 3 */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center', marginBottom: '100px' }} className="responsive-grid">
            <div className="feature-text">
              <div style={{ display: 'inline-flex', padding: '6px 14px', borderRadius: '100px', background: 'rgba(34, 197, 94, 0.1)', color: '#22c55e', fontSize: '0.85rem', fontWeight: 600, marginBottom: '16px' }}>
                Team Collaboration
              </div>
              <h3 style={{ fontSize: '2rem', marginBottom: '20px' }}>Omnichannel Communication & Collaboration</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', lineHeight: 1.7, marginBottom: '24px' }}>
                Keep your entire team aligned. Sync email communications, assign follow-up tasks, tag teammates using @mentions, and share internal activity notes to resolve customer queries faster.
              </p>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <li style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-secondary)' }}>
                  <CheckCircle2 size={18} className="text-emerald-400" /> Direct email sync & thread tracking
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-secondary)' }}>
                  <CheckCircle2 size={18} className="text-emerald-400" /> Internal @mentions and task assignment notifications
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-secondary)' }}>
                  <CheckCircle2 size={18} className="text-emerald-400" /> Shared team activity notes & document repository
                </li>
              </ul>
            </div>
            <div className="glass-card feature-photo" style={{ 
              padding: '12px', 
              borderRadius: '16px', 
              overflow: 'hidden', 
              border: '1px solid var(--glass-border)',
              background: 'rgba(20, 20, 30, 0.6)',
              boxShadow: '0 15px 35px rgba(0,0,0,0.4)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '0 8px 10px' }}>
                <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ef4444' }}></div>
                <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#eab308' }}></div>
                <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#22c55e' }}></div>
              </div>
              <img 
                src="/crm-screenshots/crm-contact-detail.png" 
                alt="Creativate CRM Contact History Detail" 
                style={{ width: '100%', height: 'auto', borderRadius: '8px', display: 'block' }} 
              />
            </div>
          </div>

          {/* Feature 4 */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center' }} className="responsive-grid">
            <div className="glass-card feature-photo" style={{ 
              padding: '12px', 
              borderRadius: '16px', 
              overflow: 'hidden', 
              border: '1px solid var(--glass-border)',
              background: 'rgba(20, 20, 30, 0.6)',
              boxShadow: '0 15px 35px rgba(0,0,0,0.4)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '0 8px 10px' }}>
                <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ef4444' }}></div>
                <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#eab308' }}></div>
                <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#22c55e' }}></div>
              </div>
              <img 
                src="/crm-screenshots/crm-dashboard.png" 
                alt="Creativate CRM Executive Analytics Dashboard" 
                style={{ width: '100%', height: 'auto', borderRadius: '8px', display: 'block' }} 
              />
            </div>
            <div className="feature-text">
              <div style={{ display: 'inline-flex', padding: '6px 14px', borderRadius: '100px', background: 'rgba(236, 72, 153, 0.1)', color: '#ec4899', fontSize: '0.85rem', fontWeight: 600, marginBottom: '16px' }}>
                Workflows & Analytics
              </div>
              <h3 style={{ fontSize: '2rem', marginBottom: '20px' }}>Custom Workflows & Real-Time Analytics</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', lineHeight: 1.7, marginBottom: '24px' }}>
                Tailor your CRM data structure to match your exact business processes. Configure custom fields, build custom lead views, and leverage conversion dashboards to optimize sales velocity.
              </p>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <li style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-secondary)' }}>
                  <CheckCircle2 size={18} className="text-pink-400" /> Custom field creation & custom data layouts
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-secondary)' }}>
                  <CheckCircle2 size={18} className="text-pink-400" /> Pipeline bottleneck identification & win-rate reporting
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-secondary)' }}>
                  <CheckCircle2 size={18} className="text-pink-400" /> Real-time sales dashboards for executive oversight
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Add-on Features Showcase */}
      <section id="addons" style={{ padding: '100px 0', borderTop: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.01)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto 60px' }}>
            <h2 className="gradient-text" style={{ fontSize: '2.5rem', marginBottom: '16px' }}>
              Power-Up Add-on Modules
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
              Enhance your CRM with automated WhatsApp messaging, 24/7 AI chat assistants, and multi-channel lead syncing.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px' }}>
            {/* Addon 1 */}
            <div className="glass-card" style={{ padding: '36px', display: 'flex', flexDirection: 'column' }}>
              <div style={{ 
                width: '52px', 
                height: '52px', 
                borderRadius: '14px', 
                background: 'rgba(34, 197, 94, 0.1)', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                marginBottom: '24px',
                color: '#22c55e'
              }}>
                <MessageSquare size={28} />
              </div>
              <h3 style={{ fontSize: '1.35rem', marginBottom: '12px' }}>WhatsApp Integration</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6, flexGrow: 1, marginBottom: '20px' }}>
                Direct client messaging with chat history logging, bound directly to your customer leads inside the CRM. Powered via the Official WhatsApp Business API for Meta compliance.
              </p>
              <div style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '16px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                Official WhatsApp Business API integration
              </div>
            </div>

            {/* Addon 2 */}
            <div className="glass-card" style={{ padding: '36px', display: 'flex', flexDirection: 'column' }}>
              <div style={{ 
                width: '52px', 
                height: '52px', 
                borderRadius: '14px', 
                background: 'rgba(168, 85, 247, 0.1)', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                marginBottom: '24px',
                color: '#a855f7'
              }}>
                <Bot size={28} />
              </div>
              <h3 style={{ fontSize: '1.35rem', marginBottom: '12px' }}>AI Chatbot Integration</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6, flexGrow: 1, marginBottom: '20px' }}>
                Includes an AI Sales & Support Chatbot for WhatsApp to serve your clients 24/7.
              </p>
              <div style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '16px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                <strong>RM189/month</strong> (inclusive AI usage)
              </div>
            </div>

            {/* Addon 3 */}
            <div className="glass-card" style={{ padding: '36px', display: 'flex', flexDirection: 'column' }}>
              <div style={{ 
                width: '52px', 
                height: '52px', 
                borderRadius: '14px', 
                background: 'rgba(56, 189, 248, 0.1)', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                marginBottom: '24px',
                color: '#38bdf8'
              }}>
                <Zap size={28} />
              </div>
              <h3 style={{ fontSize: '1.35rem', marginBottom: '12px' }}>Auto Lead Syncing</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6, flexGrow: 1, marginBottom: '20px' }}>
                Automatically capture and import leads in real time directly into your CRM pipeline from Facebook Ads, Instagram Ads, Google Ads, and Custom Web Forms.
              </p>
              <div style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '16px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                Instant ad lead capture & auto-assignment
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" style={{ padding: '100px 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto 60px' }}>
            <h2 className="gradient-text" style={{ fontSize: '2.5rem', marginBottom: '16px' }}>
              Simple, Transparent Pricing
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
              Scalable CRM subscription tailored for growing businesses.
            </p>
          </div>

          <div style={{ maxWidth: '650px', margin: '0 auto' }}>
            <div className="glass-card" style={{ 
              padding: '48px 40px', 
              borderRadius: '24px', 
              border: '1px solid rgba(139, 92, 246, 0.4)',
              background: 'radial-gradient(circle at 50% 0%, rgba(139, 92, 246, 0.12) 0%, rgba(18, 18, 26, 0.9) 70%)',
              boxShadow: '0 20px 50px rgba(0,0,0,0.5)'
            }}>
              <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                <span style={{ 
                  display: 'inline-block', 
                  padding: '6px 16px', 
                  borderRadius: '100px', 
                  background: 'rgba(139, 92, 246, 0.2)', 
                  color: 'var(--accent-secondary)', 
                  fontSize: '0.85rem', 
                  fontWeight: 600,
                  marginBottom: '16px'
                }}>
                  Subscription Fee
                </span>
                <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: '6px', marginBottom: '8px' }}>
                  <span style={{ fontSize: '1.5rem', fontWeight: 600, color: 'var(--text-secondary)' }}>RM</span>
                  <span style={{ fontSize: '3.8rem', fontWeight: 700, color: '#fff', lineHeight: 1 }}>389</span>
                  <span style={{ color: 'var(--text-secondary)', fontSize: '1rem' }}>/ month</span>
                </div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Billed annually at RM4,668 / year</p>
                <div style={{ marginTop: '12px', padding: '8px 16px', borderRadius: '8px', background: 'rgba(255,255,255,0.04)', display: 'inline-block', fontSize: '0.85rem', color: 'var(--accent-secondary)' }}>
                  Standard One-Time Setup Fee: <strong>RM1,499</strong>
                </div>
              </div>

              <div style={{ borderTop: '1px solid var(--glass-border)', borderBottom: '1px solid var(--glass-border)', padding: '28px 0', marginBottom: '32px' }}>
                <h4 style={{ fontSize: '1rem', marginBottom: '18px', color: '#fff' }}>What&apos;s Included in Core Plan:</h4>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  <li style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.95rem' }}>
                    <CheckCircle2 size={18} className="text-purple-400" /> <strong>5 Team Users Included</strong> (Extra users @ RM49/user/month)
                  </li>
                  <li style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.95rem' }}>
                    <CheckCircle2 size={18} className="text-purple-400" /> <strong>Unlimited Leads & Contacts</strong>
                  </li>
                  <li style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.95rem' }}>
                    <CheckCircle2 size={18} className="text-purple-400" /> <strong>Customizable Sales Flow</strong> & Pipeline Stages
                  </li>
                  <li style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.95rem' }}>
                    <CheckCircle2 size={18} className="text-purple-400" /> Visual Drag & Drop Kanban Board
                  </li>
                  <li style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.95rem' }}>
                    <CheckCircle2 size={18} className="text-purple-400" /> Direct Email Sync & Team @Mentions
                  </li>
                  <li style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.95rem' }}>
                    <CheckCircle2 size={18} className="text-purple-400" /> Real-time Executive Sales Dashboards
                  </li>
                </ul>
              </div>

              <div style={{ background: 'rgba(255,255,255,0.03)', padding: '20px', borderRadius: '12px', marginBottom: '32px' }}>
                <h5 style={{ fontSize: '0.9rem', marginBottom: '8px', color: 'var(--accent-secondary)' }}>Optional Add-on Options:</h5>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', margin: '6px 0', lineHeight: 1.4 }}>• <strong>AI Chatbot</strong>: RM189/month (inclusive AI usage) — Includes AI Sales & Support Chatbot for WhatsApp.</p>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', margin: '6px 0', lineHeight: 1.4 }}>• <strong>WhatsApp Official API Integration</strong>: Template & chat history lead binding</p>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', margin: '6px 0', lineHeight: 1.4 }}>• <strong>Custom Workflow & API Integrations</strong>: Available upon request</p>
              </div>

              <button 
                onClick={openWellyAI} 
                className="btn-primary" 
                style={{ width: '100%', padding: '16px', fontSize: '1.05rem', fontWeight: 600, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px', cursor: 'pointer', border: 'none' }}
              >
                Schedule Demo & Get Started <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" style={{ padding: '100px 0', borderTop: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.01)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto 60px' }}>
            <h2 className="gradient-text" style={{ fontSize: '2.5rem', marginBottom: '16px' }}>
              Frequently Asked Questions
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
              Everything you need to know about our CRM platform, WhatsApp integrations, and setup.
            </p>
          </div>

          <div style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {faqs.map((faq, index) => (
              <div 
                key={index} 
                className="glass-card" 
                style={{ borderRadius: '12px', overflow: 'hidden', transition: 'all 0.3s ease' }}
              >
                <button
                  onClick={() => toggleFaq(index)}
                  style={{
                    width: '100%',
                    padding: '14px 20px',
                    textAlign: 'left',
                    background: 'transparent',
                    border: 'none',
                    color: 'var(--text-primary)',
                    fontSize: '0.95rem',
                    fontWeight: 600,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    cursor: 'pointer',
                    gap: '12px'
                  }}
                >
                  <span>{faq.q}</span>
                  <ChevronDown 
                    size={18} 
                    style={{ 
                      transform: openFaq === index ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 0.3s ease',
                      flexShrink: 0,
                      color: 'var(--accent-secondary)'
                    }} 
                  />
                </button>
                {openFaq === index && (
                  <div style={{ padding: '0 20px 14px', color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6, borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '12px' }}>
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ 
        background: 'var(--card-bg)', 
        padding: '80px 0 30px', 
        borderTop: '1px solid var(--glass-border)' 
      }}>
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
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', maxWidth: '400px' }}>
                Professional digital agency specializing in web development, custom CRM software, AI chatbots, and business automation for the Malaysian market.
              </p>
            </div>
            <div>
              <h4 style={{ marginBottom: '20px' }}>Quick Links</h4>
              <ul style={{ listStyle: 'none', color: 'var(--text-secondary)', fontSize: '0.9rem', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <li><Link href="/" style={{ color: 'inherit', textDecoration: 'none' }}>Home</Link></li>
                <li><a href="#features" style={{ color: 'inherit', textDecoration: 'none' }}>CRM Features</a></li>
                <li><a href="#use-case" style={{ color: 'inherit', textDecoration: 'none' }}>360° Use Case</a></li>
                <li><a href="#pricing" style={{ color: 'inherit', textDecoration: 'none' }}>Pricing</a></li>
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
                <span style={{
                  display: 'inline-block',
                  background: 'linear-gradient(135deg, var(--accent-primary), #ec4899)',
                  color: '#fff',
                  fontSize: '0.65rem',
                  fontWeight: 700,
                  padding: '2px 8px',
                  borderRadius: '20px',
                  marginBottom: '8px',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em'
                }}>
                  Partner Offer
                </span>
                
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
                      width: '180px', 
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
                  maxWidth: '180px'
                }}>
                  Save 20% for hosting & VPS on 12+ month plans.
                </p>
              </div>
            </div>
          </div>
          <div style={{ 
            textAlign: 'center', 
            paddingTop: '30px', 
            borderTop: '1px solid var(--glass-border)', 
            color: 'var(--text-secondary)', 
            fontSize: '0.85rem' 
          }}>
            <p>&copy; {new Date().getFullYear()} Creativate Studio. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Welly AI Chatbot Component */}
      <Chatbot />
    </div>
  );
}
