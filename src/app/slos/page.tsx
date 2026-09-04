"use client";

import Link from "next/link";
import Chatbot from "@/components/Chatbot";
import Navbar from "@/components/Navbar";
import { 
  HeartHandshake, 
  ShieldCheck, 
  Users, 
  Smartphone, 
  FileText, 
  AlertTriangle, 
  ClipboardCheck, 
  Building2, 
  Bot, 
  Languages, 
  WifiOff, 
  Lock, 
  Printer, 
  Calendar, 
  Pill, 
  Receipt, 
  CheckCircle2, 
  ArrowRight, 
  MessageCircle,
  Clock,
  Activity,
  UserCheck,
  Check
} from "lucide-react";

export default function SLOSPage() {
  const whatsappUrl = "https://wa.me/60177430696?text=Hi%2C%20I%20would%20like%20to%20book%20a%20demo%20for%20SLOS%20(Senior%20Living%20Operating%20System).";

  const slosNavItems = [
    { label: "Overview", href: "#overview" },
    { label: "Problem & Fix", href: "#problem-fix" },
    { label: "Core Features", href: "#features" },
    { label: "Add-Ons", href: "#addons" },
    { label: "System Scope", href: "#scope" },
    { label: "Onboarding", href: "#onboarding" },
  ];

  const problemItems = [
    {
      title: "Handover by chat scroll",
      desc: "Critical updates vanish up an endless WhatsApp thread. The night nurse scrolls and hopes.",
      icon: <Clock size={20} className="text-red-400" />
    },
    {
      title: "Paper logs, locked in a file",
      desc: "Vitals, meds and incidents on paper — impossible to search, easy to lose, invisible until an audit.",
      icon: <FileText size={20} className="text-red-400" />
    },
    {
      title: "Medication guesswork",
      desc: "No due-times, no allergy check, no trail. A missed or double dose is discovered too late.",
      icon: <AlertTriangle size={20} className="text-red-400" />
    },
    {
      title: "Families left in the dark",
      desc: "Relatives call the front desk for news. Trust erodes with every unanswered question.",
      icon: <Users size={20} className="text-red-400" />
    }
  ];

  const fixItems = [
    {
      title: "One living record",
      desc: "Every resident — profile, conditions, allergies, meds, vitals, care plan — in one place, always current.",
      icon: <HeartHandshake size={20} className="text-emerald-400" />
    },
    {
      title: "Safety built in",
      desc: "A medication engine with due-times, allergy stop-checks and a full audit trail. Vitals auto-flag when they breach.",
      icon: <ShieldCheck size={20} className="text-emerald-400" />
    },
    {
      title: "Made for the caregiver",
      desc: "Big buttons, pictures, plain language, three languages. Built for a 40yrs+ caregiver, not an IT admin.",
      icon: <Smartphone size={20} className="text-emerald-400" />
    },
    {
      title: "Families in the loop",
      desc: "A private window for relatives — meals, mood, activities and photos, without staff lifting the phone.",
      icon: <UserCheck size={20} className="text-emerald-400" />
    }
  ];

  const coreModules = [
    {
      tag: "Care Assignment",
      title: "Every caregiver knows exactly who's theirs",
      subtitle: "“My residents” — the app opens on your own people",
      points: [
        "A caregiver taps a star to claim their residents; the home screen opens on just their people, their tasks first.",
        "The nurse's board assigns and covers a whole shift in a tap — anyone off, one button fills the gap. Nobody is missed.",
        "Handover and escalation route to the accountable caregiver; every log is attributable."
      ],
      highlight: "Room-by-room, colour-coded, “Everyone is covered” at a glance",
      icon: <UserCheck className="w-6 h-6 text-cyan-400" />
    },
    {
      tag: "Resident Records",
      title: "Every resident, one living record",
      subtitle: "Profile, conditions, allergies, meds — always current",
      points: [
        "Everything in one place — conditions, diet, allergies, care level, next-of-kin, consent and code status.",
        "The allergy badge stays pinned to the resident's header everywhere — it can't be missed at the point of care.",
        "Photos on every card, so a new or relief caregiver knows each resident on sight."
      ],
      highlight: "Pinned allergy alerts travel with the resident on every screen",
      icon: <HeartHandshake className="w-6 h-6 text-purple-400" />
    },
    {
      tag: "Care Logging",
      title: "Tap, don't type — logging built for 40+ hands",
      subtitle: "Guided forms, big targets, three languages",
      points: [
        "Vitals on a number pad; meals, fluids, toileting, mood and repositioning as one-tap picture forms.",
        "A blood pressure of 162/96 is auto-flagged the moment it's entered — the nurse is pushed, not left to notice.",
        "Voice dictation understands how Malaysians actually speak — Malay, English and 中文, rojak included."
      ],
      highlight: "Instant clinical breach alerts pushed straight to the nursing team",
      icon: <Activity className="w-6 h-6 text-pink-400" />
    },
    {
      tag: "Shift Handoff",
      title: "Handover that can't slip through the cracks",
      subtitle: "Auto-built at the end of every shift",
      points: [
        "An auto-generated summary — meds given, care logged, incidents and anything missed this shift.",
        "The oncoming caregiver acknowledges it in one tap; an unacknowledged handover escalates to the supervisor.",
        "No more scrolling a chat thread and hoping. The record is complete, timestamped and signed."
      ],
      highlight: "Complete, timestamped, and auditable shift transition reports",
      icon: <ClipboardCheck className="w-6 h-6 text-emerald-400" />
    },
    {
      tag: "Facility Oversight & Reports",
      title: "The whole home, at a glance",
      subtitle: "Occupancy, quality and today's picture — for the manager",
      points: [
        "Rooms and beds are built visually — add a wing, name the beds, move a resident in. Census, occupancy and length-of-stay follow automatically.",
        "Quality indicators: incidents, medication compliance, missed care, open wounds — surfaced, not buried.",
        "Download a spreadsheet (CSV) or print-ready A4 in one tap — med-compliance, workforce hours, and monthly QI summaries.",
        "Role-zoned: nurses see clinical reports, owners see the business — the oversight an operator and regulator expects."
      ],
      highlight: "Beds are the single source of capacity — no spreadsheets to keep in step",
      icon: <Building2 className="w-6 h-6 text-amber-400" />
    }
  ];

  const addonModules = [
    {
      title: "Hospital Transfer Packet",
      tag: "Documents Add-On",
      desc: "When a resident goes to hospital, assemble the medical face-sheet and clinical summary into a clean, branded A4 in one tap. Allergies and DNR status are shown big and first.",
      icon: <Printer className="w-6 h-6 text-cyan-400" />
    },
    {
      title: "Malaysian AI Assist",
      tag: "AI Assist Module",
      desc: "Voice dictation supporting Malay, English, and 中文 (rojak included). Auto-drafts daily care log summaries for nurses and friendly staff-reviewed family updates. Bring your own AI key with strict spend caps.",
      icon: <Bot className="w-6 h-6 text-purple-400" />
    },
    {
      title: "Roster & Workforce",
      tag: "Workforce Add-On",
      desc: "Monthly shift planning, clock-in/out, leave management, overtime calculations, and instant shift-swapping directly integrated with care assignments.",
      icon: <Calendar className="w-6 h-6 text-emerald-400" />
    },
    {
      title: "Controlled Drugs (DDA)",
      tag: "Clinical Add-On",
      desc: "Strict witnessed administration workflows and automated digital controlled-drug registers ensuring zero compliance lapses during audits.",
      icon: <Pill className="w-6 h-6 text-pink-400" />
    },
    {
      title: "Billing & Invoicing",
      tag: "Finance Add-On",
      desc: "Automated per-resident monthly invoicing, itemized statements, and payment tracking built specifically for senior living fee structures.",
      icon: <Receipt className="w-6 h-6 text-amber-400" />
    }
  ];

  const careCoreIncludes = [
    "Resident records, consent & DNR",
    "Structured care logging — 13 activity types",
    "Medication engine + allergy stop-check",
    "Vitals early-warning (NEWS-style score)",
    "Assessments — Barthel ADL, Braden, MUST",
    "Care plans & scheduled reviews",
    "Care assignment — “My residents”",
    "Shift handoff + escalation",
    "Incidents, infections & wounds",
    "Rooms, beds & live census",
    "Family portal & two-way chat",
    "In-app trilingual guide & coach tour"
  ];

  const addonList = [
    { name: "Roster & workforce", desc: "Monthly planning, clock-in/out, leave, overtime, shift-swap" },
    { name: "Documents", desc: "Printable MAR, hospital transfer packet, incident packs" },
    { name: "Controlled drugs (DDA)", desc: "Witnessed administration + the controlled-drug register" },
    { name: "Billing", desc: "Per-resident invoicing and statements" },
    { name: "AI Assist", desc: "Dictation, daily summaries, family draft updates — your own key" }
  ];

  return (
    <div style={{ background: 'var(--bg-primary)', color: 'var(--text-primary)', minHeight: '100vh', overflowX: 'hidden' }}>
      {/* Navigation */}
      <Navbar items={slosNavItems} />

      {/* Hero Section */}
      <section id="overview" style={{ 
        padding: '180px 0 90px', 
        textAlign: 'center',
        background: 'radial-gradient(circle at 50% 25%, rgba(6, 182, 212, 0.15) 0%, rgba(139, 92, 246, 0.1) 40%, transparent 70%)'
      }}>
        <div className="container animate-slide">
          {/* Badge Pill */}
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            background: 'rgba(6, 182, 212, 0.12)',
            border: '1px solid rgba(6, 182, 212, 0.3)',
            color: '#22d3ee',
            padding: '8px 18px',
            borderRadius: '100px',
            fontSize: '0.85rem',
            fontWeight: 600,
            letterSpacing: '0.05em',
            textTransform: 'uppercase',
            marginBottom: '24px'
          }}>
            <HeartHandshake size={16} /> Senior Living Operating System (SLOS)
          </div>

          <h1 style={{ fontSize: 'clamp(2.4rem, 5.5vw, 4.4rem)', maxWidth: '980px', margin: '0 auto 20px', lineHeight: 1.15 }}>
            Malaysia&apos;s Care Operating System for <span className="gradient-text">Elderly & Hospice Care</span>
          </h1>

          <p style={{ 
            fontSize: 'clamp(1rem, 2vw, 1.2rem)', 
            color: 'var(--text-secondary)', 
            maxWidth: '740px', 
            margin: '0 auto 36px',
            lineHeight: 1.65
          }}>
            One unified platform replacing the WhatsApp groups, paper logs, and spreadsheets your facility runs on today. Built, deployed, and trilingual for Malaysian care teams.
          </p>

          {/* Core Pillars */}
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '24px',
            flexWrap: 'wrap',
            marginBottom: '40px',
            fontSize: '0.95rem',
            color: '#e4e4e7',
            fontWeight: 500
          }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              <CheckCircle2 size={16} className="text-cyan-400" /> Compassionate
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              <CheckCircle2 size={16} className="text-purple-400" /> Accountable
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              <CheckCircle2 size={16} className="text-emerald-400" /> Transparent
            </span>
          </div>

          {/* Primary Action Buttons */}
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap', alignItems: 'center' }}>
            <a 
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary" 
              style={{ 
                padding: '16px 36px', 
                fontSize: '1.05rem', 
                display: 'inline-flex', 
                alignItems: 'center', 
                gap: '10px', 
                textDecoration: 'none',
                fontWeight: 600,
                boxShadow: '0 8px 24px rgba(6, 182, 212, 0.25)'
              }}
            >
              <MessageCircle size={20} /> Book a Demo Now
            </a>
            <a 
              href="#features" 
              className="glass-card" 
              style={{ 
                padding: '15px 30px', 
                fontSize: '1rem', 
                display: 'inline-flex', 
                alignItems: 'center', 
                gap: '8px', 
                textDecoration: 'none', 
                color: 'var(--text-primary)' 
              }}
            >
              Explore Capabilities <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* Problem vs Fix Section */}
      <section id="problem-fix" style={{ padding: 'var(--section-padding)', borderTop: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.01)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto 60px' }}>
            <h2 className="gradient-text" style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', marginBottom: '16px' }}>
              Transforming Facility Operations
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem' }}>
              Move away from fragmented communication and missing records to a purpose-built system designed for real care environments.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px' }}>
            {/* The Problem Card Container */}
            <div className="glass-card" style={{ 
              padding: '36px 30px', 
              borderRadius: '24px', 
              border: '1px solid rgba(239, 68, 68, 0.2)',
              background: 'radial-gradient(circle at 10% 10%, rgba(239, 68, 68, 0.05) 0%, rgba(18, 18, 22, 0.7) 100%)'
            }}>
              <div style={{ 
                display: 'inline-block', 
                padding: '4px 12px', 
                borderRadius: '100px', 
                background: 'rgba(239, 68, 68, 0.15)', 
                color: '#f87171', 
                fontSize: '0.8rem', 
                fontWeight: 700,
                textTransform: 'uppercase',
                marginBottom: '16px',
                letterSpacing: '0.05em'
              }}>
                The Problem
              </div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '24px', color: '#fff' }}>
                Right now, your facility runs on WhatsApp and paper
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {problemItems.map((item, idx) => (
                  <div key={idx} style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                    <div style={{ 
                      minWidth: '36px', 
                      height: '36px', 
                      borderRadius: '10px', 
                      background: 'rgba(239, 68, 68, 0.1)', 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center',
                      flexShrink: 0
                    }}>
                      {item.icon}
                    </div>
                    <div>
                      <h4 style={{ fontSize: '1rem', color: '#fff', marginBottom: '4px' }}>{item.title}</h4>
                      <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.5 }}>{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* The Fix Card Container */}
            <div className="glass-card" style={{ 
              padding: '36px 30px', 
              borderRadius: '24px', 
              border: '1px solid rgba(16, 185, 129, 0.3)',
              background: 'radial-gradient(circle at 10% 10%, rgba(16, 185, 129, 0.08) 0%, rgba(18, 18, 22, 0.7) 100%)'
            }}>
              <div style={{ 
                display: 'inline-block', 
                padding: '4px 12px', 
                borderRadius: '100px', 
                background: 'rgba(16, 185, 129, 0.15)', 
                color: '#34d399', 
                fontSize: '0.8rem', 
                fontWeight: 700,
                textTransform: 'uppercase',
                marginBottom: '16px',
                letterSpacing: '0.05em'
              }}>
                The Fix
              </div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '24px', color: '#fff' }}>
                One platform, purpose-built for elderly & hospice care
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {fixItems.map((item, idx) => (
                  <div key={idx} style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                    <div style={{ 
                      minWidth: '36px', 
                      height: '36px', 
                      borderRadius: '10px', 
                      background: 'rgba(16, 185, 129, 0.12)', 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center',
                      flexShrink: 0
                    }}>
                      {item.icon}
                    </div>
                    <div>
                      <h4 style={{ fontSize: '1rem', color: '#fff', marginBottom: '4px' }}>{item.title}</h4>
                      <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.5 }}>{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Features / Live Today Section */}
      <section id="features" style={{ padding: 'var(--section-padding)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto 70px' }}>
            <div style={{ 
              display: 'inline-block', 
              padding: '4px 14px', 
              borderRadius: '100px', 
              background: 'rgba(6, 182, 212, 0.1)', 
              color: '#22d3ee', 
              fontSize: '0.8rem', 
              fontWeight: 600,
              marginBottom: '14px'
            }}>
              LIVE TODAY IN THE CARE CORE
            </div>
            <h2 className="gradient-text" style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', marginBottom: '16px' }}>
              Core Operational Modules
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem' }}>
              Engineered specifically for elderly & hospice caregivers, nurses, and home managers.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '36px' }}>
            {coreModules.map((mod, idx) => (
              <div 
                key={idx} 
                className="glass-card" 
                style={{ 
                  padding: 'clamp(24px, 4vw, 36px)', 
                  borderRadius: '24px',
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                  gap: '30px',
                  alignItems: 'center'
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                    <div style={{ 
                      width: '42px', 
                      height: '42px', 
                      borderRadius: '12px', 
                      background: 'rgba(255,255,255,0.04)', 
                      border: '1px solid var(--glass-border)',
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center' 
                    }}>
                      {mod.icon}
                    </div>
                    <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--accent-secondary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                      {mod.tag}
                    </span>
                  </div>
                  <h3 style={{ fontSize: '1.5rem', marginBottom: '8px', lineHeight: 1.3 }}>{mod.title}</h3>
                  <p style={{ color: '#c084fc', fontSize: '0.95rem', fontWeight: 500, marginBottom: '16px' }}>
                    {mod.subtitle}
                  </p>
                  <div style={{ 
                    display: 'inline-block',
                    background: 'rgba(255,255,255,0.03)', 
                    border: '1px solid rgba(255,255,255,0.08)',
                    padding: '8px 14px', 
                    borderRadius: '8px', 
                    fontSize: '0.82rem', 
                    color: 'var(--text-secondary)'
                  }}>
                    ✨ {mod.highlight}
                  </div>
                </div>

                <div style={{ borderLeft: '1px solid var(--glass-border)', paddingLeft: 'clamp(0px, 3vw, 24px)' }}>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '14px' }}>
                    {mod.points.map((pt, pIdx) => (
                      <li key={pIdx} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.55 }}>
                        <CheckCircle2 size={18} className="text-cyan-400" style={{ flexShrink: 0, marginTop: '2px' }} />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Add-on Modules Showcase */}
      <section id="addons" style={{ padding: 'var(--section-padding)', background: 'rgba(255,255,255,0.01)', borderTop: '1px solid var(--glass-border)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto 60px' }}>
            <div style={{ 
              display: 'inline-block', 
              padding: '4px 14px', 
              borderRadius: '100px', 
              background: 'rgba(139, 92, 246, 0.1)', 
              color: '#c084fc', 
              fontSize: '0.8rem', 
              fontWeight: 600,
              marginBottom: '14px'
            }}>
              EXPAND AS YOU GROW
            </div>
            <h2 className="gradient-text" style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', marginBottom: '16px' }}>
              Licensed Add-On Modules
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem' }}>
              Switched on per facility directly from the owner console to extend operational capabilities.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
            {addonModules.map((addon, idx) => (
              <div key={idx} className="glass-card" style={{ padding: '32px', display: 'flex', flexDirection: 'column', borderRadius: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                  <div style={{ 
                    width: '48px', 
                    height: '48px', 
                    borderRadius: '14px', 
                    background: 'rgba(255,255,255,0.03)', 
                    border: '1px solid var(--glass-border)',
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center' 
                  }}>
                    {addon.icon}
                  </div>
                  <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--accent-secondary)', background: 'rgba(6, 182, 212, 0.1)', padding: '4px 10px', borderRadius: '100px' }}>
                    {addon.tag}
                  </span>
                </div>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '12px' }}>{addon.title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6, flexGrow: 1 }}>
                  {addon.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Built for Malaysian Care Homes & Enterprise Security */}
      <section style={{ padding: 'var(--section-padding)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto 60px' }}>
            <h2 className="gradient-text" style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', marginBottom: '16px' }}>
              Built for Malaysian Care Homes
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem' }}>
              Designed for your real staff on their real phones, backed by rock-solid enterprise security.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '24px', marginBottom: '60px' }}>
            <div className="glass-card" style={{ padding: '28px', borderRadius: '18px' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(6, 182, 212, 0.1)', color: '#22d3ee', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
                <Smartphone size={20} />
              </div>
              <h4 style={{ fontSize: '1.1rem', marginBottom: '8px' }}>For 40yrs+ Caregivers</h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.5 }}>
                No tech background needed. Big touch targets, pictures over words, and minimal steps.
              </p>
            </div>

            <div className="glass-card" style={{ padding: '28px', borderRadius: '18px' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(139, 92, 246, 0.1)', color: '#c084fc', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
                <Languages size={20} />
              </div>
              <h4 style={{ fontSize: '1.1rem', marginBottom: '8px' }}>Trilingual Interface</h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.5 }}>
                Bahasa Malaysia, English, and 中文 — available across every screen for every caregiver.
              </p>
            </div>

            <div className="glass-card" style={{ padding: '28px', borderRadius: '18px' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(16, 185, 129, 0.1)', color: '#34d399', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
                <WifiOff size={20} />
              </div>
              <h4 style={{ fontSize: '1.1rem', marginBottom: '8px' }}>Works Offline (PWA)</h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.5 }}>
                Logs entered during weak signals are queued and automatically synced. A dose is never lost.
              </p>
            </div>

            <div className="glass-card" style={{ padding: '28px', borderRadius: '18px' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(244, 114, 182, 0.1)', color: '#f472b6', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
                <Lock size={20} />
              </div>
              <h4 style={{ fontSize: '1.1rem', marginBottom: '8px' }}>White-Label & Secure</h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.5 }}>
                Your brand on the front, row-level data isolation behind. Self-host on your own server or let us run it.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Scope Breakdown: Care Core vs Add-ons */}
      <section id="scope" style={{ padding: 'var(--section-padding)', background: 'rgba(255,255,255,0.01)', borderTop: '1px solid var(--glass-border)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto 60px' }}>
            <h2 className="gradient-text" style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', marginBottom: '16px' }}>
              Built and Deployed — Not a Roadmap
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem' }}>
              The care core is included. Business modules are licensed per facility and switched on from the owner console.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px' }}>
            {/* Included in Care Core */}
            <div className="glass-card" style={{ padding: '36px', borderRadius: '24px', border: '1px solid rgba(6, 182, 212, 0.3)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h3 style={{ fontSize: '1.35rem', color: '#fff' }}>Care Core</h3>
                <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#22d3ee', background: 'rgba(6, 182, 212, 0.15)', padding: '4px 12px', borderRadius: '100px', textTransform: 'uppercase' }}>
                  Included
                </span>
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', marginBottom: '24px' }}>
                The essential foundation for resident records, care logging, and clinical safety.
              </p>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {careCoreIncludes.map((item, idx) => (
                  <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                    <Check size={16} className="text-cyan-400" style={{ flexShrink: 0 }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Add-on Modules */}
            <div className="glass-card" style={{ padding: '36px', borderRadius: '24px', border: '1px solid rgba(139, 92, 246, 0.3)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h3 style={{ fontSize: '1.35rem', color: '#fff' }}>Add-On Modules</h3>
                <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#c084fc', background: 'rgba(139, 92, 246, 0.15)', padding: '4px 12px', borderRadius: '100px', textTransform: 'uppercase' }}>
                  Licensed Per Facility
                </span>
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', marginBottom: '24px' }}>
                Switch on modular enhancements tailored to your facility&apos;s administration needs.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {addonList.map((item, idx) => (
                  <div key={idx} style={{ borderBottom: idx < addonList.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none', paddingBottom: '12px' }}>
                    <h4 style={{ fontSize: '0.95rem', color: '#fff', marginBottom: '4px' }}>{item.name}</h4>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Rapid Onboarding Section & WhatsApp Demo CTA */}
      <section id="onboarding" style={{ 
        padding: '100px 0', 
        textAlign: 'center', 
        background: 'radial-gradient(circle at 50% 50%, rgba(6, 182, 212, 0.12) 0%, transparent 60%)',
        borderTop: '1px solid var(--glass-border)' 
      }}>
        <div className="container">
          <div style={{ maxWidth: '800px', margin: '0 auto 60px' }}>
            <h2 className="gradient-text" style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', marginBottom: '16px' }}>
              Onboarding in Days — Not Months
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem' }}>
              Seamless implementation designed to get your staff operational quickly without workflow disruption.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px', maxWidth: '960px', margin: '0 auto 50px' }}>
            {/* Step 1 */}
            <div className="glass-card" style={{ padding: '30px 24px', borderRadius: '20px', textAlign: 'center' }}>
              <div style={{ 
                width: '44px', 
                height: '44px', 
                borderRadius: '50%', 
                background: 'rgba(6, 182, 212, 0.15)', 
                color: '#22d3ee', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                margin: '0 auto 16px',
                fontWeight: 700,
                fontSize: '1.1rem'
              }}>
                1
              </div>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '10px' }}>Walkthrough</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.5 }}>
                A 30-minute demo on your own residents&apos; workflows.
              </p>
            </div>

            {/* Step 2 */}
            <div className="glass-card" style={{ padding: '30px 24px', borderRadius: '20px', textAlign: 'center' }}>
              <div style={{ 
                width: '44px', 
                height: '44px', 
                borderRadius: '50%', 
                background: 'rgba(139, 92, 246, 0.15)', 
                color: '#c084fc', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                margin: '0 auto 16px',
                fontWeight: 700,
                fontSize: '1.1rem'
              }}>
                2
              </div>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '10px' }}>Set up</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.5 }}>
                We brand it, load your residents and staff, and switch on the modules you need.
              </p>
            </div>

            {/* Step 3 */}
            <div className="glass-card" style={{ padding: '30px 24px', borderRadius: '20px', textAlign: 'center' }}>
              <div style={{ 
                width: '44px', 
                height: '44px', 
                borderRadius: '50%', 
                background: 'rgba(16, 185, 129, 0.15)', 
                color: '#34d399', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                margin: '0 auto 16px',
                fontWeight: 700,
                fontSize: '1.1rem'
              }}>
                3
              </div>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '10px' }}>Go live</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.5 }}>
                Your team logs in on their own phones. We&apos;re on hand through week one.
              </p>
            </div>
          </div>

          {/* Book a Demo WhatsApp Button */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '14px' }}>
            <a 
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary" 
              style={{ 
                padding: '16px 40px', 
                fontSize: '1.1rem', 
                display: 'inline-flex', 
                alignItems: 'center', 
                gap: '10px', 
                textDecoration: 'none',
                fontWeight: 600,
                boxShadow: '0 8px 24px rgba(6, 182, 212, 0.3)'
              }}
            >
              <MessageCircle size={22} /> Book a Demo Now
            </a>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              Direct WhatsApp booking with our senior living care consultants
            </span>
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
                Professional digital agency specializing in custom healthcare software, AI solutions, web development, and business automation.
              </p>
            </div>
            <div>
              <h4 style={{ marginBottom: '20px' }}>Quick Links</h4>
              <ul style={{ listStyle: 'none', color: 'var(--text-secondary)', fontSize: '0.9rem', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <li><Link href="/" style={{ color: 'inherit', textDecoration: 'none' }}>Home</Link></li>
                <li><Link href="/crm" style={{ color: 'inherit', textDecoration: 'none' }}>CRM Platform</Link></li>
                <li><Link href="/slos" style={{ color: 'inherit', textDecoration: 'none' }}>SLOS Care System</Link></li>
                <li><Link href="/hosting" style={{ color: 'inherit', textDecoration: 'none' }}>Server Hosting</Link></li>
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
            paddingTop: '30px', 
            borderTop: '1px solid var(--glass-border)', 
            color: 'var(--text-secondary)', 
            fontSize: '0.85rem' 
          }}>
            <p>&copy; {new Date().getFullYear()} Creativate Studio. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Floating Chatbot */}
      <Chatbot />
    </div>
  );
}
