"use client";

import Link from "next/link";
import Chatbot from "@/components/Chatbot";
import Navbar from "@/components/Navbar";
import BeadSculpture from "@/components/BeadSculpture";
import { 
  HeartHandshake, 
  ShieldCheck, 
  Users, 
  Smartphone, 
  FileText, 
  AlertTriangle, 
  ClipboardCheck, 
  Building2, 
  Languages, 
  WifiOff, 
  Lock, 
  CheckCircle2, 
  ArrowRight, 
  MessageCircle,
  Clock,
  Activity,
  UserCheck,
  Check,
  Server,
  FileSpreadsheet
} from "lucide-react";

export default function SLOSPage() {
  const whatsappUrl = "https://wa.me/60177430696?text=Hi%2C%20I%20would%20like%20to%20book%20a%20demo%20for%20SLOS%20(Senior%20Living%20Operating%20System).";

  const slosNavItems = [
    { label: "Overview", href: "#overview" },
    { label: "The Problem", href: "#problem" },
    { label: "The Fix", href: "#fix" },
    { label: "Live Today", href: "#live-today" },
    { label: "Core Included", href: "#core-included" },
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

  const liveTodayModules = [
    {
      category: "LIVE TODAY · CARE ASSIGNMENT",
      title: "Every caregiver knows exactly who's theirs",
      subtitle: "“My residents” — the app opens on your own people",
      points: [
        "A caregiver taps a star to claim their residents; the home screen opens on just their people, their tasks first.",
        "The nurse's board assigns and covers a whole shift in a tap — anyone off, one button fills the gap. Nobody is missed.",
        "Handover and escalation route to the accountable caregiver; every log is attributable."
      ],
      caption: "Room-by-room, colour-coded, “Everyone is covered” at a glance",
      icon: <UserCheck className="w-6 h-6 text-cyan-400" />
    },
    {
      category: "LIVE TODAY · RESIDENT RECORDS",
      title: "Every resident, one living record",
      subtitle: "Profile, conditions, allergies, meds — always current",
      points: [
        "Everything in one place — conditions, diet, allergies, care level, next-of-kin, consent and code status.",
        "The allergy badge stays pinned to the resident's header, everywhere — it can't be missed at the point of care.",
        "Photos on every card, so a new or relief caregiver knows each resident on sight."
      ],
      caption: "Puan Fatimah's Penicillin allergy travels with her, on every screen",
      icon: <HeartHandshake className="w-6 h-6 text-purple-400" />
    },
    {
      category: "LIVE TODAY · CARE LOGGING",
      title: "Tap, don't type — logging built for 40+ hands",
      subtitle: "Guided forms, big targets, three languages",
      points: [
        "Vitals on a number pad; meals, fluids, toileting, mood and repositioning as one-tap picture forms.",
        "A blood pressure of 162/96 is auto-flagged the moment it's entered — the nurse is pushed, not left to notice.",
        "Voice dictation understands how Malaysians actually speak — Malay, English and 中文, rojak included."
      ],
      icon: <Activity className="w-6 h-6 text-pink-400" />
    },
    {
      category: "LIVE TODAY · SHIFT HANDOFF",
      title: "Handover that can't slip through the cracks",
      subtitle: "Auto-built at the end of every shift",
      points: [
        "An auto-generated summary — meds given, care logged, incidents and anything missed this shift.",
        "The oncoming caregiver acknowledges it in one tap; an unacknowledged handover escalates to the supervisor.",
        "No more scrolling a chat thread and hoping. The record is complete, timestamped and signed."
      ],
      icon: <ClipboardCheck className="w-6 h-6 text-emerald-400" />
    },
    {
      category: "LIVE TODAY · REPORTS",
      title: "Every report and download, in one place",
      subtitle: "Census, quality, compliance — a tap away",
      points: [
        "A single Reports hub: occupancy, quality indicators, incident and controlled-drugs registers, audit trail.",
        "Download a spreadsheet (CSV) or a print-ready A4 in one tap — med-compliance, workforce hours, a monthly QI summary.",
        "Role-zoned: nurses see clinical reports, owners see the business — the oversight an operator (and a regulator) expects."
      ],
      icon: <FileSpreadsheet className="w-6 h-6 text-blue-400" />
    },
    {
      category: "LIVE TODAY · FACILITY OVERSIGHT",
      title: "The whole home, at a glance",
      subtitle: "Occupancy, quality and today's picture — for the manager",
      points: [
        "Rooms and beds are built visually — add a wing, name the beds, move a resident in. Census, occupancy and length-of-stay follow automatically.",
        "Quality indicators: incidents, medication compliance, missed care, open wounds — surfaced, not buried.",
        "Roster and workforce — monthly planning, clock-in/out, leave, overtime and shift-swap (Roster add-on)."
      ],
      caption: "Beds are the single source of capacity — no spreadsheet to keep in step",
      icon: <Building2 className="w-6 h-6 text-amber-400" />
    }
  ];

  const builtForStaff = [
    {
      title: "For 40yrs+ caregivers",
      desc: "No tech background needed. Big targets, pictures over words, minimal steps.",
      icon: <Smartphone size={20} />
    },
    {
      title: "Trilingual",
      desc: "Bahasa Malaysia, English and 中文 — every screen, every caregiver.",
      icon: <Languages size={20} />
    },
    {
      title: "Works offline",
      desc: "Logs on a weak-signal shift are queued and synced — a dose is never lost.",
      icon: <WifiOff size={20} />
    },
    {
      title: "Installs like an app",
      desc: "A PWA on any Android or iPhone — no app store, no MDM, no new hardware.",
      icon: <Smartphone size={20} />
    }
  ];

  const whiteLabelSecurity = [
    {
      title: "Fully white-label",
      desc: "Your logo, colours and facility name — on the app, the install icon and every printout."
    },
    {
      title: "Your data, isolated",
      desc: "Per-facility data separation (row-level security). One tenant can never see another's residents."
    },
    {
      title: "Role-based access + audit",
      desc: "Care, clinical and business are separated by role; every change is logged with who and when."
    },
    {
      title: "Own it or we host it",
      desc: "Self-host on your own server, or let us run it. Encrypted backups and point-in-time restore either way."
    }
  ];

  const careCoreIncluded = [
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

  return (
    <div style={{ background: 'var(--bg-primary)', color: 'var(--text-primary)', minHeight: '100vh', overflowX: 'hidden' }}>
      {/* Navigation */}
      <Navbar items={slosNavItems} />

      {/* Slide 1: Hero Section */}
      <section id="overview" style={{ 
        padding: '96px 0 90px', 
        textAlign: 'center',
        background: 'radial-gradient(circle at 50% 25%, rgba(6, 182, 212, 0.15) 0%, rgba(139, 92, 246, 0.1) 40%, transparent 70%)'
      }}>
        <div className="container animate-slide">
          <BeadSculpture shape="heart" className="sculpture-page" />
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            background: 'rgba(6, 182, 212, 0.12)',
            border: '1px solid rgba(6, 182, 212, 0.3)',
            color: '#22d3ee',
            padding: '6px 16px',
            borderRadius: '100px',
            fontSize: '0.85rem',
            fontWeight: 700,
            letterSpacing: '0.05em',
            textTransform: 'uppercase',
            marginBottom: '20px'
          }}>
            SLOS · SENIOR LIVING OPERATING SYSTEM
          </div>

          <h1 style={{ fontSize: 'clamp(2.4rem, 5.5vw, 4.4rem)', maxWidth: '980px', margin: '0 auto 20px', lineHeight: 1.15 }}>
            Malaysia&apos;s care operating system
          </h1>

          <p style={{ 
            fontSize: 'clamp(1rem, 2vw, 1.2rem)', 
            color: 'var(--text-secondary)', 
            maxWidth: '780px', 
            margin: '0 auto 32px',
            lineHeight: 1.65
          }}>
            One platform for elderly & hospice care — replacing the WhatsApp groups, paper logs and spreadsheets your facility runs on today. Built, deployed and trilingual, now entering pilot.
          </p>

          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '24px',
            flexWrap: 'wrap',
            marginBottom: '40px',
            fontSize: '0.95rem',
            color: '#e4e4e7',
            fontWeight: 600
          }}>
            <span>Compassionate</span>
            <span>·</span>
            <span>Accountable</span>
            <span>·</span>
            <span>Transparent</span>
          </div>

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
              <MessageCircle size={20} /> Book a Demo now
            </a>
            <a 
              href="#problem" 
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
              Learn More <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* Slide 2: The Problem */}
      <section id="problem" style={{ padding: 'var(--section-padding)', borderTop: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.01)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto 50px' }}>
            <div style={{ 
              display: 'inline-block', 
              padding: '4px 12px', 
              borderRadius: '100px', 
              background: 'rgba(239, 68, 68, 0.15)', 
              color: '#f87171', 
              fontSize: '0.8rem', 
              fontWeight: 700,
              textTransform: 'uppercase',
              marginBottom: '14px',
              letterSpacing: '0.05em'
            }}>
              THE PROBLEM
            </div>
            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.6rem)', marginBottom: '12px' }}>
              Right now, your facility runs on WhatsApp and paper
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '24px' }}>
            {problemItems.map((item, idx) => (
              <div key={idx} className="glass-card" style={{ padding: '28px', borderRadius: '18px', border: '1px solid rgba(239, 68, 68, 0.2)' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(239, 68, 68, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
                  {item.icon}
                </div>
                <h3 style={{ fontSize: '1.15rem', marginBottom: '8px', color: '#fff' }}>{item.title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.5 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Slide 3: The Fix */}
      <section id="fix" style={{ padding: 'var(--section-padding)', borderTop: '1px solid var(--glass-border)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto 50px' }}>
            <div style={{ 
              display: 'inline-block', 
              padding: '4px 12px', 
              borderRadius: '100px', 
              background: 'rgba(16, 185, 129, 0.15)', 
              color: '#34d399', 
              fontSize: '0.8rem', 
              fontWeight: 700,
              textTransform: 'uppercase',
              marginBottom: '14px',
              letterSpacing: '0.05em'
            }}>
              THE FIX
            </div>
            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.6rem)', marginBottom: '12px' }}>
              One platform, purpose-built for elderly & hospice care
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '24px' }}>
            {fixItems.map((item, idx) => (
              <div key={idx} className="glass-card" style={{ padding: '28px', borderRadius: '18px', border: '1px solid rgba(16, 185, 129, 0.25)' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(16, 185, 129, 0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
                  {item.icon}
                </div>
                <h3 style={{ fontSize: '1.15rem', marginBottom: '8px', color: '#fff' }}>✓ {item.title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.5 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Slides 4, 5, 6, 7, 8, 10: Live Today Modules */}
      <section id="live-today" style={{ padding: 'var(--section-padding)', background: 'rgba(255,255,255,0.01)', borderTop: '1px solid var(--glass-border)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto 60px' }}>
            <h2 className="gradient-text" style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', marginBottom: '16px' }}>
              Live Today
            </h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
            {liveTodayModules.map((mod, idx) => (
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
                      width: '40px', 
                      height: '40px', 
                      borderRadius: '12px', 
                      background: 'rgba(255,255,255,0.04)', 
                      border: '1px solid var(--glass-border)',
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center' 
                    }}>
                      {mod.icon}
                    </div>
                    <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--accent-secondary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                      {mod.category}
                    </span>
                  </div>
                  <h3 style={{ fontSize: '1.45rem', marginBottom: '8px', lineHeight: 1.3 }}>{mod.title}</h3>
                  <p style={{ color: '#c084fc', fontSize: '0.95rem', fontWeight: 500, marginBottom: mod.caption ? '14px' : '0' }}>
                    {mod.subtitle}
                  </p>
                  {mod.caption && (
                    <div style={{ 
                      display: 'inline-block',
                      background: 'rgba(255,255,255,0.03)', 
                      border: '1px solid rgba(255,255,255,0.08)',
                      padding: '6px 12px', 
                      borderRadius: '8px', 
                      fontSize: '0.82rem', 
                      color: 'var(--text-secondary)'
                    }}>
                      {mod.caption}
                    </div>
                  )}
                </div>

                <div style={{ borderLeft: '1px solid var(--glass-border)', paddingLeft: 'clamp(0px, 3vw, 24px)' }}>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {mod.points.map((pt, pIdx) => (
                      <li key={pIdx} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.55 }}>
                        <span style={{ color: '#22d3ee', fontWeight: 700 }}>●</span>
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

      {/* Slide 12: Built For Malaysian Care Homes */}
      <section style={{ padding: 'var(--section-padding)', borderTop: '1px solid var(--glass-border)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto 50px' }}>
            <div style={{ 
              display: 'inline-block', 
              padding: '4px 14px', 
              borderRadius: '100px', 
              background: 'rgba(6, 182, 212, 0.1)', 
              color: '#22d3ee', 
              fontSize: '0.8rem', 
              fontWeight: 700,
              textTransform: 'uppercase',
              marginBottom: '14px'
            }}>
              BUILT FOR MALAYSIAN CARE HOMES
            </div>
            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.6rem)', marginBottom: '12px' }}>
              Designed for your real staff, on their real phones
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px' }}>
            {builtForStaff.map((item, idx) => (
              <div key={idx} className="glass-card" style={{ padding: '28px', borderRadius: '18px' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(6, 182, 212, 0.1)', color: '#22d3ee', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
                  {item.icon}
                </div>
                <h3 style={{ fontSize: '1.15rem', marginBottom: '8px', color: '#fff' }}>● {item.title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.5 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Slide 13: White-Label & Data Safety */}
      <section style={{ padding: 'var(--section-padding)', background: 'rgba(255,255,255,0.01)', borderTop: '1px solid var(--glass-border)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto 50px' }}>
            <div style={{ 
              display: 'inline-block', 
              padding: '4px 14px', 
              borderRadius: '100px', 
              background: 'rgba(139, 92, 246, 0.1)', 
              color: '#c084fc', 
              fontSize: '0.8rem', 
              fontWeight: 700,
              textTransform: 'uppercase',
              marginBottom: '14px'
            }}>
              WHITE-LABEL & DATA SAFETY
            </div>
            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.6rem)', marginBottom: '12px' }}>
              Your brand on the front, your data locked down behind
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px' }}>
            {whiteLabelSecurity.map((item, idx) => (
              <div key={idx} className="glass-card" style={{ padding: '28px', borderRadius: '18px' }}>
                <h3 style={{ fontSize: '1.15rem', marginBottom: '8px', color: '#fff' }}>{item.title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.5 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Slide 14: Built and deployed — not a roadmap (Care Core Included) */}
      <section id="core-included" style={{ padding: 'var(--section-padding)', borderTop: '1px solid var(--glass-border)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto 50px' }}>
            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.6rem)', marginBottom: '12px' }}>
              Built and deployed — not a roadmap
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1rem' }}>
              The care core is included.
            </p>
          </div>

          <div style={{ maxWidth: '860px', margin: '0 auto' }}>
            <div className="glass-card" style={{ padding: '40px', borderRadius: '24px', border: '1px solid rgba(6, 182, 212, 0.3)' }}>
              <div style={{ marginBottom: '24px' }}>
                <h3 style={{ fontSize: '1.3rem', color: '#22d3ee', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '6px' }}>
                  CARE CORE — INCLUDED
                </h3>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '14px' }}>
                {careCoreIncluded.map((item, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.92rem', color: '#e4e4e7' }}>
                    <Check size={16} className="text-cyan-400" style={{ flexShrink: 0 }} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <div style={{ borderTop: '1px solid var(--glass-border)', marginTop: '28px', paddingTop: '20px', color: 'var(--text-secondary)', fontSize: '0.88rem', textAlign: 'center' }}>
                White-label, trilingual (BM · EN · 中文) and offline-tolerant throughout
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Slide 15: Onboarding in days — not months & Book a Demo now CTA */}
      <section id="onboarding" style={{ 
        padding: '100px 0', 
        textAlign: 'center', 
        background: 'radial-gradient(circle at 50% 50%, rgba(6, 182, 212, 0.12) 0%, transparent 60%)',
        borderTop: '1px solid var(--glass-border)' 
      }}>
        <div className="container">
          <div style={{ maxWidth: '800px', margin: '0 auto 50px' }}>
            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.6rem)', marginBottom: '12px' }}>
              Onboarding in days — not months
            </h2>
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
                We brand it, load your residents and staff, switch on the modules you need.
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

          {/* Book a Demo now Button */}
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
              <MessageCircle size={22} /> Book a Demo now
            </a>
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
