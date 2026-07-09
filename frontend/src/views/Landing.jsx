/**
 * views/Landing.jsx
 *
 * Public landing page — shown before login.
 *
 * Sections:
 *   1. Hero          — system name, tagline, CTA button
 *   2. Problem       — what problem this solves
 *   3. How it works  — three-step process (collect → hash → verify)
 *   4. Features      — six capability cards
 *   5. Roles         — who uses it and what they can do
 *   6. Tech stack    — what it is built on
 *   7. Footer CTA    — login button
 *
 * No external dependencies — pure React + Tailwind classes.
 * The "Enter System" button calls onLogin() which the parent
 * App.jsx routes to the Login view.
 */

import { useState, useEffect } from 'react'

export default function Landing({ onEnter }) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="min-h-screen bg-terminal-bg text-terminal-text font-sans overflow-x-hidden">

      {/* ── GRID BACKGROUND ────────────────────────────────────────────────── */}
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.025]"
        style={{
          backgroundImage:
            'linear-gradient(#3fb950 1px, transparent 1px), linear-gradient(90deg, #3fb950 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* ── NAVBAR ─────────────────────────────────────────────────────────── */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-terminal-bg/95 backdrop-blur border-b border-terminal-border'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-terminal-green/15 border border-terminal-green/30 flex items-center justify-center">
              <span className="text-terminal-green font-mono font-bold text-sm">⬡</span>
            </div>
            <span className="font-mono font-bold text-sm text-terminal-text tracking-wide">
              DFECPIMS
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-6 text-xs font-mono text-terminal-muted">
            <a href="#how-it-works" className="hover:text-terminal-text transition-colors">How It Works</a>
            <a href="#features"     className="hover:text-terminal-text transition-colors">Features</a>
            <a href="#roles"        className="hover:text-terminal-text transition-colors">Roles</a>
            <a href="#stack"        className="hover:text-terminal-text transition-colors">Tech Stack</a>
          </div>

          <button
            onClick={onEnter}
            className="bg-terminal-accent hover:bg-blue-500 transition-colors text-white font-mono text-xs font-medium px-4 py-2 rounded"
          >
            → Enter System
          </button>
        </div>
      </nav>

      {/* ── HERO ───────────────────────────────────────────────────────────── */}
      <section className="relative pt-28 pb-20 sm:pt-36 sm:pb-28 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">

          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-terminal-green/10 border border-terminal-green/25 rounded-full px-4 py-1.5 mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-terminal-green animate-pulse" />
            <span className="font-mono text-xs text-terminal-green tracking-wide">
              Final Year Project · NOUN 2026
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-mono font-bold text-3xl sm:text-5xl lg:text-6xl text-terminal-text leading-tight mb-6">
            Digital Forensics<br />
            <span className="text-terminal-blue">Evidence Management</span><br />
            <span className="text-terminal-green">& Integrity Verification</span>
          </h1>

          <p className="text-terminal-muted text-base sm:text-lg max-w-2xl mx-auto leading-relaxed mb-10">
            A production-grade system for collecting, storing, and cryptographically
            verifying digital forensic evidence — with an append-only audit trail
            and formal chain-of-custody documentation.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={onEnter}
              className="bg-terminal-accent hover:bg-blue-500 transition-colors text-white font-mono font-medium px-8 py-3 rounded-lg text-sm flex items-center justify-center gap-2"
            >
              → Enter System
            </button>
            <a
              href="#how-it-works"
              className="border border-terminal-border hover:border-terminal-blue hover:text-terminal-blue transition-colors text-terminal-muted font-mono text-sm px-8 py-3 rounded-lg flex items-center justify-center gap-2"
            >
              ↓ See How It Works
            </a>
          </div>

          {/* Stats row */}
          <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto">
            {[
              { value: 'SHA-256',  label: 'Hash Algorithm' },
              { value: '8',       label: 'Core Modules' },
              { value: '3',       label: 'Access Roles' },
              { value: '100%',    label: 'Server-Side Hashing' },
            ].map(s => (
              <div key={s.label} className="bg-terminal-surface border border-terminal-border rounded-lg px-4 py-3">
                <div className="font-mono font-bold text-lg text-terminal-blue">{s.value}</div>
                <div className="text-xs text-terminal-muted mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROBLEM STATEMENT ──────────────────────────────────────────────── */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 bg-terminal-surface/40 border-y border-terminal-border">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="font-mono text-xs text-terminal-muted uppercase tracking-widest mb-3">The Problem</p>
            <h2 className="font-mono font-bold text-2xl sm:text-3xl text-terminal-text">
              Why Digital Evidence Needs a Better System
            </h2>
          </div>

          <div className="grid sm:grid-cols-3 gap-6">
            {[
              {
                icon: '⚠',
                color: 'text-terminal-red',
                bg: 'bg-terminal-red/8 border-terminal-red/20',
                title: 'Evidence Tampering',
                body:
                  'Without a cryptographic fingerprint recorded at the moment of collection, there is no objective way to prove a file has not been modified since it was seized. A single byte changed makes evidence unreliable in court.',
              },
              {
                icon: '◎',
                color: 'text-terminal-orange',
                bg: 'bg-terminal-orange/8 border-terminal-orange/20',
                title: 'No Verifiable Audit Trail',
                body:
                  'Manual logbooks and spreadsheets can be altered, are difficult to query, and provide no guarantee the record itself has not changed. Who accessed this evidence and when should have a provable answer.',
              },
              {
                icon: '⬡',
                color: 'text-terminal-blue',
                bg: 'bg-terminal-blue/8 border-terminal-blue/20',
                title: 'Missing Chain of Custody',
                body:
                  'Chain of custody is the documented record of who collected, handled, and analysed evidence. Without it, opposing counsel can challenge admissibility entirely. Producing it manually is error-prone and time-consuming.',
              },
            ].map(p => (
              <div key={p.title} className={`border rounded-xl p-6 ${p.bg}`}>
                <div className={`text-2xl mb-4 ${p.color}`}>{p.icon}</div>
                <h3 className="font-mono font-bold text-sm text-terminal-text mb-3">{p.title}</h3>
                <p className="text-sm text-terminal-muted leading-relaxed">{p.body}</p>
              </div>
            ))}
          </div>

          {/* Resolution banner */}
          <div className="mt-8 bg-terminal-green/8 border border-terminal-green/25 rounded-xl px-6 py-5 text-center">
            <p className="text-terminal-green font-mono text-sm font-medium">
              ✓ DFECPIMS addresses all three through technical enforcement — not just policy.
            </p>
            <p className="text-terminal-muted text-xs mt-1.5">
              The SHA-256 hash cannot be faked. The audit log cannot be altered. The chain of custody writes itself.
            </p>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ───────────────────────────────────────────────────── */}
      <section id="how-it-works" className="py-16 sm:py-24 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="font-mono text-xs text-terminal-muted uppercase tracking-widest mb-3">Process</p>
            <h2 className="font-mono font-bold text-2xl sm:text-3xl text-terminal-text">
              How DFECPIMS Works
            </h2>
            <p className="text-terminal-muted text-sm mt-3 max-w-xl mx-auto">
              Three steps. Every one of them recorded, timestamped, and cryptographically protected.
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-8 relative">
            {/* Connector line — desktop only */}
            <div className="hidden sm:block absolute top-10 left-1/3 right-1/3 h-px bg-terminal-border" />

            {[
              {
                step: '01',
                icon: '◈',
                color: 'text-terminal-blue',
                border: 'border-terminal-blue/30',
                bg: 'bg-terminal-blue/10',
                title: 'Collect & Ingest',
                body:
                  'An investigator uploads the evidence file through the browser. The server reads the raw bytes, detects the file type from its magic signature, stores it at a namespaced path, and computes its SHA-256 hash — all in one atomic operation.',
                detail: 'EVIDENCE_UPLOADED → audit_log',
              },
              {
                step: '02',
                icon: '⬡',
                color: 'text-terminal-green',
                border: 'border-terminal-green/30',
                bg: 'bg-terminal-green/10',
                title: 'Hash & Store',
                body:
                  'The 64-character SHA-256 digest is stored permanently in the database alongside the evidence record. This hash is the ground truth. It is never modified, never overwritten, and never supplied by the client — always computed server-side.',
                detail: 'sha256_hash → evidence table',
              },
              {
                step: '03',
                icon: '◉',
                color: 'text-terminal-orange',
                border: 'border-terminal-orange/30',
                bg: 'bg-terminal-orange/10',
                title: 'Verify & Report',
                body:
                  'At any point, the system re-reads the file from disk and recomputes the hash. If it matches, integrity is confirmed. If not, a tamper alert fires immediately and is written to the append-only audit log. The result appears in the PDF report.',
                detail: 'HASH_VERIFIED or HASH_FAILED → audit_log',
              },
            ].map((s, i) => (
              <div key={s.step} className="flex flex-col">
                <div className={`w-20 h-20 rounded-2xl ${s.bg} border ${s.border} flex items-center justify-center mb-6 mx-auto sm:mx-0`}>
                  <span className={`text-3xl ${s.color}`}>{s.icon}</span>
                </div>
                <div className={`font-mono font-bold text-xs ${s.color} mb-2`}>STEP {s.step}</div>
                <h3 className="font-mono font-bold text-base text-terminal-text mb-3">{s.title}</h3>
                <p className="text-sm text-terminal-muted leading-relaxed mb-4">{s.body}</p>
                <div className="mt-auto bg-terminal-surface border border-terminal-border rounded px-3 py-2">
                  <code className="font-mono text-xs text-terminal-muted">{s.detail}</code>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURES ───────────────────────────────────────────────────────── */}
      <section id="features" className="py-16 sm:py-24 px-4 sm:px-6 bg-terminal-surface/40 border-y border-terminal-border">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="font-mono text-xs text-terminal-muted uppercase tracking-widest mb-3">Capabilities</p>
            <h2 className="font-mono font-bold text-2xl sm:text-3xl text-terminal-text">
              What the System Does
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                icon: '◈',
                color: 'text-terminal-blue',
                bg: 'bg-terminal-blue/8 border-terminal-blue/20',
                title: 'Evidence Ingestion',
                body: 'Upload any file type as evidence. The server computes SHA-256 server-side at the moment of ingestion, detects the MIME type from magic bytes, and stores the file at a namespaced path. Filename sanitisation prevents directory traversal attacks.',
              },
              {
                icon: '⬡',
                color: 'text-terminal-green',
                bg: 'bg-terminal-green/8 border-terminal-green/20',
                title: 'Hash Verification',
                body: 'Re-hash any evidence file on demand and compare against the stored ingestion-time hash. Three outcomes: VERIFIED (file unchanged), HASH_MISMATCH (tampered), FILE_MISSING (deleted or moved). Bulk verify all evidence in a case with one click.',
              },
              {
                icon: '◉',
                color: 'text-terminal-purple',
                bg: 'bg-terminal-purple/8 border-terminal-purple/20',
                title: 'Append-Only Audit Log',
                body: 'Every event is recorded — case creation, evidence uploads, hash checks, status changes, logins, report exports. PostgreSQL-level triggers prevent any row from being modified or deleted. The audit trail is tamper-evident by mathematical guarantee.',
              },
              {
                icon: '▦',
                color: 'text-terminal-orange',
                bg: 'bg-terminal-orange/8 border-terminal-orange/20',
                title: 'Case Management',
                body: 'Organise investigations into cases with unique CASE-YYYY-NNNN identifiers. Assign severity levels (LOW through CRITICAL) and manage lifecycle status with enforced transitions: Active → Under Review → Archived or Closed.',
              },
              {
                icon: '⊕',
                color: 'text-terminal-red',
                bg: 'bg-terminal-red/8 border-terminal-red/20',
                title: 'PDF Chain-of-Custody',
                body: 'Export a formal chain-of-custody report for any case. Includes cover page, full evidence inventory with SHA-256 hashes (never truncated), and the complete chronological audit trail. Generated in memory — nothing written to server disk.',
              },
              {
                icon: '◎',
                color: 'text-terminal-blue',
                bg: 'bg-terminal-blue/8 border-terminal-blue/20',
                title: 'Role-Based Access',
                body: 'Three roles: Supervisor (full access), Investigator (operational access), Read-Only (view only). JWT tokens carry the role; every sensitive route verifies it before processing. The setup screen creates the first supervisor and then locks permanently.',
              },
            ].map(f => (
              <div key={f.title} className={`border rounded-xl p-5 ${f.bg} flex flex-col gap-3`}>
                <span className={`text-2xl ${f.color}`}>{f.icon}</span>
                <h3 className="font-mono font-bold text-sm text-terminal-text">{f.title}</h3>
                <p className="text-sm text-terminal-muted leading-relaxed">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ROLES ──────────────────────────────────────────────────────────── */}
      <section id="roles" className="py-16 sm:py-24 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="font-mono text-xs text-terminal-muted uppercase tracking-widest mb-3">Access Control</p>
            <h2 className="font-mono font-bold text-2xl sm:text-3xl text-terminal-text">
              Who Uses DFECPIMS
            </h2>
            <p className="text-terminal-muted text-sm mt-3 max-w-xl mx-auto">
              Three roles with clearly separated permissions. Access is enforced at the API level on every request — not just in the UI.
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-6">
            {[
              {
                role: 'Supervisor',
                color: 'text-terminal-orange',
                border: 'border-terminal-orange/30',
                bg: 'bg-terminal-orange/8',
                dot: 'bg-terminal-orange',
                icon: '◎',
                desc: 'Full system access. Manages users, oversees all cases, exports formal PDF reports.',
                can: [
                  'Create and manage user accounts',
                  'View all cases and evidence',
                  'Archive and close cases',
                  'Export chain-of-custody PDF',
                  'View system-wide audit log',
                  'Reassign lead investigators',
                ],
              },
              {
                role: 'Investigator',
                color: 'text-terminal-blue',
                border: 'border-terminal-blue/30',
                bg: 'bg-terminal-blue/8',
                dot: 'bg-terminal-blue',
                icon: '▦',
                desc: 'Operational role. Creates cases, collects evidence, and runs integrity verification.',
                can: [
                  'Create and manage own cases',
                  'Upload evidence files',
                  'Run SHA-256 hash verification',
                  'Transition case status',
                  'View case audit log',
                  'View evidence details',
                ],
              },
              {
                role: 'Read-Only',
                color: 'text-terminal-muted',
                border: 'border-terminal-border',
                bg: 'bg-terminal-surface',
                dot: 'bg-terminal-muted',
                icon: '◈',
                desc: 'Observation access. Suitable for external reviewers, auditors, or legal counsel.',
                can: [
                  'View cases and evidence',
                  'View SHA-256 hash values',
                  'View integrity status',
                  'View case audit log',
                  'Cannot create or modify anything',
                  'Cannot trigger verification',
                ],
              },
            ].map(r => (
              <div key={r.role} className={`border ${r.border} rounded-xl overflow-hidden`}>
                <div className={`${r.bg} px-5 py-5 border-b ${r.border}`}>
                  <div className="flex items-center gap-3 mb-2">
                    <div className={`w-8 h-8 rounded-lg ${r.bg} border ${r.border} flex items-center justify-center`}>
                      <span className={r.color}>{r.icon}</span>
                    </div>
                    <span className={`font-mono font-bold text-sm ${r.color}`}>{r.role}</span>
                  </div>
                  <p className="text-xs text-terminal-muted leading-relaxed">{r.desc}</p>
                </div>
                <div className="px-5 py-4 space-y-2.5">
                  {r.can.map(item => (
                    <div key={item} className="flex items-start gap-2.5">
                      <div className={`w-1.5 h-1.5 rounded-full ${r.dot} mt-1.5 flex-shrink-0`} />
                      <span className="text-xs text-terminal-muted">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── INTEGRITY DEMO ─────────────────────────────────────────────────── */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 bg-terminal-surface/40 border-y border-terminal-border">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <p className="font-mono text-xs text-terminal-muted uppercase tracking-widest mb-3">Integrity Engine</p>
            <h2 className="font-mono font-bold text-2xl sm:text-3xl text-terminal-text">
              What a Verification Result Looks Like
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {/* PASS */}
            <div className="bg-terminal-bg border border-terminal-green/30 rounded-xl overflow-hidden">
              <div className="bg-terminal-green/10 border-b border-terminal-green/20 px-4 py-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-terminal-green" />
                <span className="font-mono text-xs text-terminal-green font-bold">VERIFIED — INTEGRITY CONFIRMED</span>
              </div>
              <div className="p-4 space-y-3">
                <div>
                  <p className="font-mono text-xs text-terminal-muted mb-1.5">Stored hash (ingestion time)</p>
                  <div className="bg-terminal-surface border border-terminal-border rounded px-3 py-2 font-mono text-xs text-terminal-blue break-all">
                    a3f8c2d1e9b4076f5c8a2e3d7b1f9e4c6a8d2f5b7e9c1a4d6f8b3e7c2a9f1d4
                  </div>
                </div>
                <div>
                  <p className="font-mono text-xs text-terminal-muted mb-1.5">Recomputed hash (now)</p>
                  <div className="bg-terminal-surface border border-terminal-border rounded px-3 py-2 font-mono text-xs text-terminal-blue break-all">
                    a3f8c2d1e9b4076f5c8a2e3d7b1f9e4c6a8d2f5b7e9c1a4d6f8b3e7c2a9f1d4
                  </div>
                </div>
                <div className="bg-terminal-green/10 border border-terminal-green/20 rounded px-3 py-2">
                  <p className="font-mono text-xs text-terminal-green">
                    ✓ Hashes match. Evidence is unmodified since ingestion.
                  </p>
                </div>
              </div>
            </div>

            {/* FAIL */}
            <div className="bg-terminal-bg border border-terminal-red/30 rounded-xl overflow-hidden">
              <div className="bg-terminal-red/10 border-b border-terminal-red/20 px-4 py-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-terminal-red animate-pulse" />
                <span className="font-mono text-xs text-terminal-red font-bold">HASH_MISMATCH — TAMPER DETECTED</span>
              </div>
              <div className="p-4 space-y-3">
                <div>
                  <p className="font-mono text-xs text-terminal-muted mb-1.5">Stored hash (ingestion time)</p>
                  <div className="bg-terminal-surface border border-terminal-border rounded px-3 py-2 font-mono text-xs text-terminal-blue break-all">
                    a3f8c2d1e9b4076f5c8a2e3d7b1f9e4c6a8d2f5b7e9c1a4d6f8b3e7c2a9f1d4
                  </div>
                </div>
                <div>
                  <p className="font-mono text-xs text-terminal-muted mb-1.5">Recomputed hash (now)</p>
                  <div className="bg-terminal-surface border border-terminal-red/30 rounded px-3 py-2 font-mono text-xs text-terminal-red break-all">
                    f7b2e9d4c1a8f3e6b9d2c5a8e1f4b7c2d5a8f1e4b7c3d6a9f2e5b8c1d4a7f3e6
                  </div>
                </div>
                <div className="bg-terminal-red/10 border border-terminal-red/20 rounded px-3 py-2">
                  <p className="font-mono text-xs text-terminal-red">
                    ✗ SHA-256 mismatch. This evidence may have been tampered with since ingestion. Event logged.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── TECH STACK ─────────────────────────────────────────────────────── */}
      <section id="stack" className="py-16 sm:py-24 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="font-mono text-xs text-terminal-muted uppercase tracking-widest mb-3">Built With</p>
            <h2 className="font-mono font-bold text-2xl sm:text-3xl text-terminal-text">
              Technology Stack
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {[
              { name: 'FastAPI',      role: 'Backend Framework',    color: 'text-terminal-green' },
              { name: 'PostgreSQL',   role: 'Database',             color: 'text-terminal-blue' },
              { name: 'SQLAlchemy',   role: 'ORM (Async)',          color: 'text-terminal-orange' },
              { name: 'React 18',     role: 'Frontend',             color: 'text-terminal-blue' },
              { name: 'JWT / bcrypt', role: 'Auth & Hashing',       color: 'text-terminal-purple' },
              { name: 'SHA-256',      role: 'Integrity Hashing',    color: 'text-terminal-green' },
              { name: 'ReportLab',    role: 'PDF Generation',       color: 'text-terminal-red' },
              { name: 'Tailwind CSS', role: 'Styling',              color: 'text-terminal-blue' },
            ].map(t => (
              <div key={t.name} className="bg-terminal-surface border border-terminal-border rounded-lg px-4 py-4 flex flex-col gap-1">
                <span className={`font-mono font-bold text-sm ${t.color}`}>{t.name}</span>
                <span className="text-xs text-terminal-muted">{t.role}</span>
              </div>
            ))}
          </div>

          {/* Standards */}
          <div className="mt-8 bg-terminal-surface border border-terminal-border rounded-xl p-5">
            <p className="font-mono text-xs text-terminal-muted uppercase tracking-widest mb-4">
              Aligned With
            </p>
            <div className="flex flex-wrap gap-3">
              {[
                'ACPO Good Practice Guide',
                'SWGDE Best Practices',
                'ISO/IEC 27037:2012',
                'NIST SHA-256 (FIPS 180-4)',
                'OWASP Top 10',
                'NIST RBAC (SP 800-207)',
              ].map(s => (
                <span key={s} className="bg-terminal-bg border border-terminal-border rounded px-3 py-1.5 font-mono text-xs text-terminal-muted">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER CTA ─────────────────────────────────────────────────────── */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 bg-terminal-surface/40 border-t border-terminal-border">
        <div className="max-w-2xl mx-auto text-center">
          <div className="w-14 h-14 rounded-2xl bg-terminal-green/10 border border-terminal-green/25 flex items-center justify-center mx-auto mb-6">
            <span className="text-terminal-green text-2xl">⬡</span>
          </div>
          <h2 className="font-mono font-bold text-2xl sm:text-3xl text-terminal-text mb-4">
            Ready to Begin?
          </h2>
          <p className="text-terminal-muted text-sm sm:text-base leading-relaxed mb-8 max-w-lg mx-auto">
            Log in to create cases, upload evidence, and generate court-ready
            chain-of-custody reports. Every action is recorded and every file
            is cryptographically protected.
          </p>
          <button
            onClick={onEnter}
            className="bg-terminal-accent hover:bg-blue-500 transition-colors text-white font-mono font-medium px-10 py-3.5 rounded-lg text-sm"
          >
            → Enter DFECPIMS
          </button>
          <p className="text-terminal-muted font-mono text-xs mt-6 opacity-50">
            All sessions are logged. Unauthorised access is prohibited.
          </p>
        </div>
      </section>

      {/* ── FOOTER ─────────────────────────────────────────────────────────── */}
      <footer className="border-t border-terminal-border px-4 sm:px-6 py-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="text-terminal-green font-mono font-bold text-sm">⬡</span>
            <span className="font-mono text-xs text-terminal-muted">DFECPIMS v1.0</span>
          </div>
          <p className="font-mono text-xs text-terminal-muted text-center">
            
          </p>
          <p className="font-mono text-xs text-terminal-muted">
            Built with FastAPI + React
          </p>
        </div>
      </footer>

    </div>
  )
}
