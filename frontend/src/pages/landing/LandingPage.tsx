import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  Clock,
  FileText,
  Headphones,
  Layers,
  Menu,
  PlayCircle,
  Plus,
  Search,
  Shield,
  ShieldCheck,
  Sparkles,
  Ticket as TicketIcon,
  User as UserIcon,
  Users,
  X,
} from 'lucide-react';

// Optional: replace null with your Employee Dashboard screenshot URL/import later
const EMPLOYEE_DASHBOARD_DESKTOP_IMAGE: string | null = null;
const EMPLOYEE_DASHBOARD_MOBILE_IMAGE: string | null = null;

const FEATURE_CARDS = [
  {
    icon: TicketIcon,
    title: 'Smart Ticket Management',
    description:
      'Automated priority sorting, multi-channel intake triage, and dynamic tagging categorize incidents before human agents intervene.',
    tag: 'Auto-triage v2.4',
  },
  {
    icon: Layers,
    title: 'Efficient Issue Assignment',
    description:
      'Intelligent agent routing engines balance real-time team workload and pair requests based on specific technical skill matrices.',
    tag: 'Dynamic dispatch',
  },
  {
    icon: Clock,
    title: 'Real-Time Ticket Tracking',
    description:
      'Live countdown SLA counters, step-by-step resolution milestones, and cryptographically verified chronological audit trails.',
    tag: 'Microsecond SLAs',
  },
  {
    icon: Shield,
    title: 'Centralized Support Hub',
    description:
      'Unified multi-role visibility, granular role-based access permissions, governance dashboards, and AI-unified fleet analytics.',
    tag: 'RBAC & SSO',
  },
];

const LIFECYCLE_STEPS = [
  {
    step: '01',
    icon: FileText,
    title: 'Report an Issue',
    description:
      'Employees submit issues via frictionless self-service portals with context-aware dynamic forms, error log paste bins, and asset auto-detection.',
    pill: 'Self-Service Intake Portal',
  },
  {
    step: '02',
    icon: Sparkles,
    title: 'Assign to Support Agent',
    description:
      'Smart queue triage identifies urgency and routes the incident automatically to the highest-qualified tier agent currently available.',
    pill: 'AI Skill-Based Routing Engine',
  },
  {
    step: '03',
    icon: CheckCircle2,
    title: 'Resolve the Problem',
    description:
      'Live progress streaming, in-ticket contextual chat, runbook execution links, and verified customer sign-off with closure verification.',
    pill: 'Zero-Downtime Closure',
  },
];

function ResolveXMark({ className = 'h-7 w-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="36" height="36" rx="9" fill="url(#rx_grad)" />
      <path
        d="M11 11L18 18M25 11L18 18M18 18L11 25M18 18L25 25"
        stroke="#FFFFFF"
        strokeWidth="2.7"
        strokeLinecap="round"
      />
      <circle cx="18" cy="18" r="2.6" fill="#38BDF8" />
      <defs>
        <linearGradient
          id="rx_grad"
          x1="0"
          y1="0"
          x2="36"
          y2="36"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#2563EB" />
          <stop offset="1" stopColor="#0EA5E9" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function EmployeeDashboardMockScreen() {
  if (EMPLOYEE_DASHBOARD_DESKTOP_IMAGE) {
    return (
      <img
        src={EMPLOYEE_DASHBOARD_DESKTOP_IMAGE}
        alt="ResolveX Employee Dashboard"
        className="h-full w-full object-cover object-top"
      />
    );
  }

  return (
    <div className="flex h-full w-full flex-col bg-[#eef3fb] text-slate-800 select-none">
      {/* Top Mock Browser / App Header */}
      <div className="flex items-center justify-between border-b border-slate-200/90 bg-gradient-to-r from-[#24488f] via-[#2b58b0] to-[#1e3f82] px-3.5 py-2 text-white">
        <div className="flex items-center gap-2">
          <div className="flex h-4 w-4 items-center justify-center rounded bg-white/15 text-[9px] font-bold">
            RX
          </div>
          <span className="text-[10px] font-semibold tracking-tight">
            ResolveX · Employee Portal
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="hidden rounded bg-white/15 px-2 py-0.5 text-[8px] font-medium sm:inline-block">
            My Requests
          </span>
          <span className="inline-flex items-center gap-1 rounded bg-sky-400 px-2 py-0.5 text-[8px] font-semibold text-slate-950">
            <Plus className="h-2.5 w-2.5" />
            New Ticket
          </span>
        </div>
      </div>

      {/* Dashboard Body */}
      <div className="grid flex-1 grid-cols-12 gap-2.5 p-3">
        {/* Left Main Chart + Queue */}
        <div className="col-span-8 flex flex-col gap-2.5">
          {/* Ticket Activity Area Chart Card */}
          <div className="rounded-lg border border-slate-200 bg-white p-2.5 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-[9px] font-bold text-slate-700">
                Resolution Activity
              </span>
              <span className="rounded bg-blue-50 px-1.5 py-0.5 text-[8px] font-semibold text-blue-600">
                Last 30 Days
              </span>
            </div>
            <svg
              viewBox="0 0 280 86"
              className="mt-1.5 h-20 w-full"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="empChartFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#4f46e5" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.06" />
                </linearGradient>
              </defs>
              <path
                d="M0 72 L18 72 L24 22 L42 20 L50 70 L72 70 L82 28 L108 18 L120 72 L145 72 L156 26 L180 22 L192 70 L214 70 L226 16 L252 24 L264 72 L280 72 L280 86 L0 86 Z"
                fill="url(#empChartFill)"
              />
              <path
                d="M0 72 L18 72 L24 22 L42 20 L50 70 L72 70 L82 28 L108 18 L120 72 L145 72 L156 26 L180 22 L192 70 L214 70 L226 16 L252 24 L264 72 L280 72"
                fill="none"
                stroke="#4338ca"
                strokeWidth="1.6"
              />
            </svg>
          </div>

          {/* Bottom 2 Cards */}
          <div className="grid flex-1 grid-cols-2 gap-2.5">
            <div className="rounded-lg border border-slate-200 bg-white p-2.5 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-bold text-rose-600">
                  Open Requests
                </span>
                <span className="font-mono text-[9px] font-bold text-slate-700">03</span>
              </div>
              <div className="mt-2 space-y-1.5 text-[8px]">
                <div className="flex items-center justify-between rounded bg-slate-50 px-1.5 py-1">
                  <span className="truncate font-medium text-slate-700">
                    VPN Token Reset
                  </span>
                  <span className="rounded bg-amber-100 px-1 text-[7px] font-semibold text-amber-700">
                    HIGH
                  </span>
                </div>
                <div className="flex items-center justify-between rounded bg-slate-50 px-1.5 py-1">
                  <span className="truncate font-medium text-slate-700">
                    Docking Display Sync
                  </span>
                  <span className="rounded bg-blue-100 px-1 text-[7px] font-semibold text-blue-700">
                    MED
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-2.5 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-bold text-amber-600">
                  In Progress
                </span>
                <span className="font-mono text-[9px] font-bold text-slate-700">02</span>
              </div>
              <div className="mt-2 space-y-1.5 text-[8px]">
                <div className="flex items-center justify-between rounded bg-slate-50 px-1.5 py-1">
                  <span className="truncate font-medium text-slate-700">
                    Figma Seat Provision
                  </span>
                  <span className="rounded bg-sky-100 px-1 text-[7px] font-semibold text-sky-700">
                    AGENT
                  </span>
                </div>
                <div className="flex items-center justify-between rounded bg-slate-50 px-1.5 py-1">
                  <span className="truncate font-medium text-slate-700">
                    Okta MFA Enrollment
                  </span>
                  <span className="rounded bg-emerald-100 px-1 text-[7px] font-semibold text-emerald-700">
                    ACTIVE
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column Summary + Recent Updates */}
        <div className="col-span-4 flex flex-col gap-2.5">
          <div className="rounded-lg border border-slate-200 bg-white p-2.5 shadow-sm">
            <span className="text-[9px] font-bold text-blue-700">
              My SLA Overview
            </span>
            <div className="mt-2 space-y-1.5 text-[8px]">
              <div className="flex justify-between text-slate-600">
                <span>Avg Response</span>
                <span className="font-bold text-slate-900">6m</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Resolved</span>
                <span className="font-bold text-emerald-600">18</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                <div className="h-full w-4/5 rounded-full bg-blue-600" />
              </div>
            </div>
          </div>

          <div className="flex-1 rounded-lg border border-slate-200 bg-white p-2.5 shadow-sm">
            <span className="text-[9px] font-bold text-slate-700">
              Recent Activity
            </span>
            <div className="mt-2 space-y-1.5 text-[8px] text-slate-600">
              <div className="border-l-2 border-blue-500 pl-1.5">
                <div className="font-semibold text-slate-800">REQ-4012</div>
                <div className="truncate text-[7px] text-slate-500">
                  Assigned to Marcus V.
                </div>
              </div>
              <div className="border-l-2 border-emerald-500 pl-1.5">
                <div className="font-semibold text-slate-800">REQ-3988</div>
                <div className="truncate text-[7px] text-slate-500">
                  Marked Resolved
                </div>
              </div>
              <div className="border-l-2 border-sky-400 pl-1.5">
                <div className="font-semibold text-slate-800">REQ-3964</div>
                <div className="truncate text-[7px] text-slate-500">
                  Comment added
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function EmployeeMobileMockScreen() {
  if (EMPLOYEE_DASHBOARD_MOBILE_IMAGE) {
    return (
      <img
        src={EMPLOYEE_DASHBOARD_MOBILE_IMAGE}
        alt="ResolveX Mobile Employee Portal"
        className="h-full w-full object-cover object-top"
      />
    );
  }

  return (
    <div className="flex h-full w-full flex-col bg-[#080e1c] px-2.5 pb-3 pt-5 text-slate-100 select-none">
      <div className="flex items-center justify-between">
        <span className="text-[9px] font-bold text-white">My Tickets</span>
        <span className="rounded-full bg-blue-600 px-1.5 py-0.5 text-[7px] font-semibold text-white">
          + New
        </span>
      </div>

      <div className="mt-2 flex items-center gap-1 rounded-md border border-white/10 bg-[#0d162a] px-2 py-1 text-[8px] text-slate-400">
        <Search className="h-2.5 w-2.5" />
        <span>Search requests...</span>
      </div>

      <div className="mt-2.5 space-y-1.5">
        {[
          { code: 'REQ-4012', title: 'VPN Access Token', badge: 'In Progress', tone: 'text-sky-400' },
          { code: 'REQ-3988', title: 'MacBook USB-C Dock', badge: 'Assigned', tone: 'text-amber-300' },
          { code: 'REQ-3964', title: 'Okta MFA Re-sync', badge: 'Resolved', tone: 'text-emerald-400' },
          { code: 'REQ-3921', title: 'IDE License Request', badge: 'Closed', tone: 'text-slate-400' },
        ].map((item) => (
          <div
            key={item.code}
            className="rounded-lg border border-white/[0.07] bg-[#0e172c] p-2"
          >
            <div className="flex items-center justify-between text-[7px]">
              <span className="font-mono text-sky-400">{item.code}</span>
              <span className={`font-semibold ${item.tone}`}>{item.badge}</span>
            </div>
            <div className="mt-0.5 truncate text-[8px] font-medium text-slate-200">
              {item.title}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function DigitalHorizonBackdrop() {
  return (
    <div
      className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[250px] overflow-hidden sm:h-[300px]"
      aria-hidden="true"
    >
      {/* Right-to-left blue atmospheric glow like Earth horizon */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 75% 85% at 76% 52%, rgba(56, 189, 248, 0.36) 0%, rgba(37, 99, 235, 0.24) 34%, rgba(14, 116, 144, 0.1) 60%, rgba(0, 0, 0, 0) 82%)',
        }}
      />

      {/* Faded digital matrix / grid / circuit layer masked right-to-left & top-to-bottom */}
      <div
        className="absolute inset-0"
        style={{
          WebkitMaskImage:
            'linear-gradient(to left, rgba(0,0,0,0.95) 18%, rgba(0,0,0,0.45) 58%, rgba(0,0,0,0.05) 94%), linear-gradient(to bottom, rgba(0,0,0,0) 24%, rgba(0,0,0,0.95) 48%, rgba(0,0,0,0.12) 96%)',
          WebkitMaskComposite: 'source-in',
          maskImage:
            'linear-gradient(to left, rgba(0,0,0,0.95) 18%, rgba(0,0,0,0.45) 58%, rgba(0,0,0,0.05) 94%), linear-gradient(to bottom, rgba(0,0,0,0) 24%, rgba(0,0,0,0.95) 48%, rgba(0,0,0,0.12) 96%)',
          maskComposite: 'intersect',
        }}
      >
        <svg
          viewBox="0 0 1440 300"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          <defs>
            <linearGradient id="horizonArcGrad" x1="100%" y1="0%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#E0F2FE" stopOpacity="0.95" />
              <stop offset="28%" stopColor="#38BDF8" stopOpacity="0.88" />
              <stop offset="62%" stopColor="#2563EB" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#1E3A8A" stopOpacity="0" />
            </linearGradient>

            <linearGradient id="horizonBodyFill" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#0EA5E9" stopOpacity="0.28" />
              <stop offset="35%" stopColor="#1D4ED8" stopOpacity="0.18" />
              <stop offset="75%" stopColor="#0F172A" stopOpacity="0.06" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0" />
            </linearGradient>

            <pattern
              id="digitalDotMatrix"
              width="24"
              height="20"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="2" cy="2" r="1.1" fill="#38BDF8" fillOpacity="0.34" />
              <circle cx="14" cy="12" r="0.8" fill="#60A5FA" fillOpacity="0.22" />
            </pattern>

            <filter id="arcSoftGlow" x="-10%" y="-40%" width="120%" height="180%">
              <feGaussianBlur stdDeviation="5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Curved planetary surface fill below the horizon */}
          <path
            d="M -40 225 Q 690 85 1480 125 L 1480 320 L -40 320 Z"
            fill="url(#horizonBodyFill)"
          />

          {/* Faded dot matrix across the lower digital terrain */}
          <path
            d="M -40 225 Q 690 85 1480 125 L 1480 320 L -40 320 Z"
            fill="url(#digitalDotMatrix)"
          />

          {/* Perspective digital latitude & longitude curves */}
          <path
            d="M -40 250 Q 700 118 1480 154"
            fill="none"
            stroke="#38BDF8"
            strokeOpacity="0.16"
            strokeWidth="1"
          />
          <path
            d="M -40 278 Q 710 155 1480 188"
            fill="none"
            stroke="#60A5FA"
            strokeOpacity="0.12"
            strokeWidth="1"
          />
          <path
            d="M 120 300 Q 480 210 820 132"
            fill="none"
            stroke="#38BDF8"
            strokeOpacity="0.14"
            strokeWidth="1"
          />
          <path
            d="M 420 300 Q 760 202 1040 120"
            fill="none"
            stroke="#38BDF8"
            strokeOpacity="0.18"
            strokeWidth="1"
          />
          <path
            d="M 740 300 Q 1020 202 1240 122"
            fill="none"
            stroke="#7DD3FC"
            strokeOpacity="0.22"
            strokeWidth="1"
          />
          <path
            d="M 1060 300 Q 1240 212 1390 124"
            fill="none"
            stroke="#7DD3FC"
            strokeOpacity="0.25"
            strokeWidth="1"
          />

          {/* Subtle faded digital circuit traces & telemetry nodes */}
          <g stroke="#38BDF8" strokeOpacity="0.26" strokeWidth="1" fill="none">
            <polyline points="830,192 910,192 940,164 1040,164" />
            <polyline points="960,234 1065,234 1098,204 1220,204" />
            <polyline points="1130,174 1210,174 1245,148 1360,148" />
            <polyline points="620,238 715,238 745,212 815,212" />
          </g>
          <g fill="#7DD3FC" fillOpacity="0.45">
            <circle cx="940" cy="164" r="2.2" />
            <circle cx="1040" cy="164" r="2.2" />
            <circle cx="1098" cy="204" r="2.4" />
            <circle cx="1220" cy="204" r="2" />
            <circle cx="1245" cy="148" r="2.5" />
            <circle cx="1360" cy="148" r="2.2" />
            <circle cx="745" cy="212" r="1.8" />
          </g>

          {/* Subtle faded digital telemetry labels */}
          <g
            fill="#93C5FD"
            fillOpacity="0.25"
            fontFamily="JetBrains Mono, monospace"
            fontSize="10"
          >
            <text x="1150" y="166">RX-NODE // 04</text>
            <text x="985" y="226">SLA: 99.94%</text>
            <text x="1255" y="228">0x8F4A :: SYNC</text>
            <text x="760" y="205">EDGE_MESH</text>
          </g>

          {/* Main glowing right-to-left blue horizon line */}
          <path
            d="M -40 225 Q 690 85 1480 125"
            fill="none"
            stroke="url(#horizonArcGrad)"
            strokeWidth="2.5"
            filter="url(#arcSoftGlow)"
          />
        </svg>
      </div>

      {/* Crisp top horizon rim glow right-to-left */}
      <svg
        viewBox="0 0 1440 300"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id="rimLightGrad" x1="100%" y1="0%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#F0F9FF" stopOpacity="0.95" />
            <stop offset="26%" stopColor="#38BDF8" stopOpacity="0.9" />
            <stop offset="58%" stopColor="#2563EB" stopOpacity="0.45" />
            <stop offset="92%" stopColor="#1D4ED8" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M -40 225 Q 690 85 1480 125"
          fill="none"
          stroke="url(#rimLightGrad)"
          strokeWidth="2"
        />
      </svg>

      {/* Bottom fade into pure black so transition to next section is seamless */}
      <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black via-black/75 to-transparent" />
    </div>
  );
}

function DeviceShowcaseMockup() {
  return (
    <div className="relative mx-auto w-full max-w-[640px] pb-4 pt-2">
      {/* Subtle Ambient Glow Behind Laptop */}
      <div className="pointer-events-none absolute -inset-x-4 top-6 -z-10 h-60 rounded-full bg-sky-500/15 blur-[95px]" />

      {/* Modern Laptop Frame */}
      <div className="relative mx-auto w-[92%] sm:w-[90%]">
        {/* Lid / Screen Bezel */}
        <div className="relative overflow-hidden rounded-t-2xl border-[6px] border-[#181b22] bg-black shadow-[0_25px_70px_-15px_rgba(0,0,0,0.95)] ring-1 ring-white/15">
          {/* Top Camera Notch */}
          <div className="absolute left-1/2 top-0 z-20 flex h-3.5 w-20 -translate-x-1/2 items-center justify-center rounded-b-lg bg-[#181b22]">
            <span className="h-1.5 w-1.5 rounded-full bg-zinc-600 ring-1 ring-zinc-500/40" />
          </div>

          {/* 16:10 Laptop Screen */}
          <div className="aspect-[16/10] w-full overflow-hidden bg-[#eef3fb]">
            <EmployeeDashboardMockScreen />
          </div>
        </div>

        {/* Aluminum Laptop Base */}
        <div className="relative -mx-[5.5%] h-3.5 rounded-b-xl bg-gradient-to-b from-zinc-300 via-zinc-400 to-zinc-600 shadow-[0_12px_30px_rgba(0,0,0,0.9)]">
          <div className="mx-auto h-1.5 w-20 rounded-b-md bg-zinc-700/80" />
        </div>
      </div>

      {/* Overlapping Modern Smartphone Frame */}
      <div className="absolute bottom-0 right-0 z-20 w-[124px] sm:right-1 sm:w-[144px]">
        <div className="relative overflow-hidden rounded-[26px] border-[5px] border-[#1a1d24] bg-black shadow-[0_20px_50px_rgba(0,0,0,0.95)] ring-1 ring-white/20">
          {/* Dynamic Island */}
          <div className="absolute left-1/2 top-1.5 z-20 h-2.5 w-10 -translate-x-1/2 rounded-full bg-black" />

          {/* 9:18 Phone Screen */}
          <div className="aspect-[9/18.5] w-full overflow-hidden">
            <EmployeeMobileMockScreen />
          </div>

          {/* Home Indicator */}
          <div className="absolute bottom-1 left-1/2 h-1 w-10 -translate-x-1/2 rounded-full bg-white/30" />
        </div>
      </div>
    </div>
  );
}

function AdminConsolePreview() {
  return (
    <div className="relative h-44 w-full overflow-hidden rounded-t-xl border-b border-white/[0.06] bg-gradient-to-br from-[#071126] via-[#0b1936] to-[#070f21] p-4">
      <div
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            'radial-gradient(circle at 75% 30%, rgba(56, 189, 248, 0.35), transparent 55%)',
        }}
      />
      <span className="relative z-10 inline-flex items-center rounded border border-white/15 bg-[#060b18]/85 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-slate-200 backdrop-blur">
        ADMIN CONSOLE
      </span>

      <div className="relative z-10 mt-3 grid grid-cols-3 gap-2">
        <div className="rounded-lg border border-sky-400/20 bg-[#081329]/90 p-2">
          <div className="h-1.5 w-10 rounded bg-sky-400/50" />
          <div className="mt-2 font-mono text-sm font-bold text-white">99.4%</div>
          <div className="mt-1 flex items-end gap-1 pt-1">
            {[40, 65, 50, 82, 70, 95].map((h, i) => (
              <span
                key={i}
                className="w-1.5 rounded-t bg-sky-400/70"
                style={{ height: `${Math.round(h * 0.28)}px` }}
              />
            ))}
          </div>
        </div>
        <div className="col-span-2 rounded-lg border border-blue-500/20 bg-[#081329]/90 p-2.5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[9px] text-sky-300">SLA MATRIX</span>
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          </div>
          <div className="mt-2 space-y-1.5">
            <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
              <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-blue-500 to-sky-400" />
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
              <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-indigo-500 to-blue-400" />
            </div>
            <div className="flex justify-between pt-1 font-mono text-[9px] text-slate-400">
              <span>NODES: 48</span>
              <span className="text-sky-400">ACTIVE</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function EngineerWorkbenchPreview() {
  return (
    <div className="relative h-44 w-full overflow-hidden rounded-t-xl border-b border-white/[0.06] bg-gradient-to-br from-[#070d1c] via-[#0c1428] to-[#070c18] p-4">
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'radial-gradient(circle at 60% 50%, rgba(37, 99, 235, 0.4), transparent 60%)',
        }}
      />
      <span className="relative z-10 inline-flex items-center rounded border border-white/15 bg-[#060b18]/85 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-slate-200 backdrop-blur">
        ENGINEER WORKBENCH
      </span>

      <div className="relative z-10 mt-3 rounded-lg border border-slate-700/60 bg-[#050914]/90 p-2.5 font-mono text-[10px]">
        <div className="flex items-center justify-between border-b border-white/[0.06] pb-1.5 text-slate-400">
          <span>queue://tier-2-infra</span>
          <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 text-[9px] text-emerald-400">
            LIVE
          </span>
        </div>
        <div className="mt-2 space-y-1.5">
          <div className="flex items-center justify-between text-slate-300">
            <span className="truncate text-sky-400">INC-84718</span>
            <span className="text-slate-400">Okta SSO Token</span>
            <span className="rounded bg-amber-500/15 px-1 text-[9px] text-amber-300">
              P1
            </span>
          </div>
          <div className="flex items-center justify-between text-slate-300">
            <span className="truncate text-sky-400">INC-84602</span>
            <span className="text-slate-400">VPN Cert Sync</span>
            <span className="rounded bg-blue-500/15 px-1 text-[9px] text-blue-300">
              P2
            </span>
          </div>
          <div className="rounded bg-slate-900/90 px-2 py-1 text-[9px] text-emerald-400">
            $ runbook exec --verify-edge-pool ✓
          </div>
        </div>
      </div>
    </div>
  );
}

function SelfServicePreview() {
  return (
    <div className="relative h-44 w-full overflow-hidden rounded-t-xl border-b border-white/[0.06] bg-gradient-to-br from-[#0c1324] via-[#131d36] to-[#090e1c] p-4">
      <div
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            'radial-gradient(circle at 40% 70%, rgba(14, 165, 233, 0.35), transparent 60%)',
        }}
      />
      <span className="relative z-10 inline-flex items-center rounded border border-white/15 bg-[#060b18]/85 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-slate-200 backdrop-blur">
        SELF-SERVICE
      </span>

      <div className="relative z-10 mx-auto mt-3 max-w-[230px] rounded-lg border border-slate-600/50 bg-[#091122]/95 p-2.5 shadow-lg">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-semibold text-white">
            Submit IT Request
          </span>
          <span className="h-1.5 w-8 rounded-full bg-sky-400/70" />
        </div>
        <div className="mt-2 grid grid-cols-2 gap-1.5">
          <div className="rounded border border-white/[0.08] bg-slate-900/80 px-2 py-1 text-[9px] text-slate-300">
            Hardware Asset
          </div>
          <div className="rounded border border-sky-500/40 bg-sky-500/10 px-2 py-1 text-[9px] text-sky-300">
            Access &amp; SSO
          </div>
        </div>
        <div className="mt-2 flex items-center justify-between rounded bg-[#050914] px-2 py-1 text-[9px] text-slate-400">
          <span>REQ-38294</span>
          <span className="text-emerald-400">In Progress</span>
        </div>
      </div>
    </div>
  );
}

export default function LandingPage() {
  const [activeNav, setActiveNav] = useState<'Home' | 'About' | 'Portals' | 'Contact'>('Home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (
    sectionId: string,
    navName: 'Home' | 'About' | 'Portals' | 'Contact'
  ) => {
    setActiveNav(navName);
    setMobileMenuOpen(false);
    if (sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-black text-slate-100">
      {/* Navigation Header */}
      <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-black/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-8 lg:px-12">
          <button
            type="button"
            onClick={() => scrollToSection('top', 'Home')}
            className="flex items-center gap-2.5 text-left"
          >
            <ResolveXMark className="h-7 w-7" />
            <span className="text-lg font-bold tracking-tight text-white">
              ResolveX
            </span>
          </button>

          <nav className="hidden items-center gap-2 md:flex" aria-label="Primary">
            {(
              [
                { label: 'Home', target: 'top' },
                { label: 'About', target: 'about' },
                { label: 'Portals', target: 'portals' },
                { label: 'Contact', target: 'contact' },
              ] as const
            ).map((item) => {
              const isActive = activeNav === item.label;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => scrollToSection(item.target, item.label)}
                  className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition ${
                    isActive
                      ? 'bg-[#2563eb] text-white shadow-sm shadow-blue-600/40'
                      : 'text-zinc-300 hover:bg-white/[0.06] hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <Link
              to="/login"
              className="rounded-lg bg-[#2563eb] px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:bg-blue-500"
            >
              Login to Portals
            </Link>
            <Link
              to="/login"
              aria-label="User portal profile"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-zinc-900 text-zinc-300 transition hover:border-sky-400/50 hover:text-white"
            >
              <UserIcon className="h-4 w-4" />
            </Link>
          </div>

          <button
            type="button"
            className="inline-flex items-center justify-center rounded-lg border border-white/10 p-2 text-zinc-300 hover:bg-white/5 md:hidden"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="border-t border-white/[0.08] bg-[#060709] px-4 py-4 md:hidden">
            <div className="flex flex-col gap-2">
              {(
                [
                  { label: 'Home', target: 'top' },
                  { label: 'About', target: 'about' },
                  { label: 'Portals', target: 'portals' },
                  { label: 'Contact', target: 'contact' },
                ] as const
              ).map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => scrollToSection(item.target, item.label)}
                  className={`rounded-lg px-3 py-2 text-left text-sm font-medium ${
                    activeNav === item.label
                      ? 'bg-[#2563eb] text-white'
                      : 'text-zinc-300 hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <Link
                to="/login"
                className="mt-2 inline-flex items-center justify-center rounded-lg bg-[#2563eb] px-4 py-2.5 text-sm font-semibold text-white"
              >
                Login to Portals
              </Link>
            </div>
          </div>
        )}
      </header>

      <main className="relative z-10">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-black pb-28 pt-14 sm:pb-32 sm:pt-20 lg:pb-36 lg:pt-24">
          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
            <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
              {/* Hero Copy */}
              <div className="lg:col-span-6">
                <h1 className="text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-[2.85rem]">
                  <span className="block sm:whitespace-nowrap">
                    IT Support, Simplified.
                  </span>
                  <span className="mt-1.5 block bg-gradient-to-r from-sky-300 via-sky-400 to-blue-500 bg-clip-text text-transparent sm:whitespace-nowrap">
                    Problems, Resolved.
                  </span>
                </h1>

                <p className="mt-5 max-w-xl text-sm leading-relaxed text-zinc-300 sm:text-base">
                  ResolveX brings IT support into one centralized platform. Report issues,
                  manage requests, and resolve problems with greater clarity and efficiency.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => scrollToSection('portals', 'Portals')}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#2563eb] px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:bg-blue-500"
                  >
                    Explore Portals
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToSection('about', 'About')}
                    className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#0a0b0e] px-5 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-white/30 hover:bg-zinc-900"
                  >
                    <PlayCircle className="h-4 w-4 text-zinc-400" />
                    Discover More
                  </button>
                </div>
              </div>

              {/* Hero Device Mockup (Modern Laptop + Phone Frames) */}
              <div className="lg:col-span-6">
                <DeviceShowcaseMockup />
              </div>
            </div>
          </div>

          {/* Right-to-Left Blue Horizon Gradient & Faded Digital Backdrop */}
          <DigitalHorizonBackdrop />
        </section>

        {/* Trusted By Strip */}
        <section className="border-y border-white/[0.08] bg-[#050608]">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 py-6 sm:px-8 md:flex-row md:items-center lg:px-12">
            <p className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-zinc-500">
              TRUSTED BY MISSION-CRITICAL INFRASTRUCTURE TEAMS
            </p>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-2 text-xs font-extrabold tracking-widest text-zinc-400 sm:text-sm">
              <span>
                NEXUS<span className="font-medium text-zinc-500">CLOUD</span>
              </span>
              <span>
                SYNTH<span className="font-medium text-zinc-500">LABS</span>
              </span>
              <span>
                AERO<span className="font-medium text-zinc-500">SEC</span>
              </span>
              <span>
                CYBER<span className="font-medium text-zinc-500">GRID</span>
              </span>
            </div>
          </div>
        </section>

        {/* Architecture & Execution / Features */}
        <section
          id="about"
          className="mx-auto max-w-7xl scroll-mt-20 px-4 py-20 sm:px-8 lg:px-12"
        >
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-sky-400">
                ARCHITECTURE &amp; EXECUTION
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Designed for velocity. Built for zero failure.
              </h2>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-zinc-400 sm:text-sm">
              Every component in ResolveX is calibrated to eliminate ticket bottlenecks
              and automate operational routing.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURE_CARDS.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#090a0d] p-6 transition hover:border-sky-500/40 hover:bg-[#0e1015]"
                >
                  <div>
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-sky-500/20 bg-sky-500/10 text-sky-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 text-base font-bold text-white">
                      {feature.title}
                    </h3>
                    <p className="mt-2.5 text-xs leading-relaxed text-zinc-400">
                      {feature.description}
                    </p>
                  </div>
                  <div className="mt-6 flex items-center gap-1 border-t border-white/[0.07] pt-4 font-mono text-[11px] font-medium text-sky-400">
                    <span>{feature.tag}</span>
                    <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Triage Lifecycle Section */}
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-8 lg:px-12 lg:py-16">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-sky-400">
              TRIAGE LIFECYCLE
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              How ResolveX accelerates recovery
            </h2>
            <p className="mt-3 text-xs leading-relaxed text-zinc-400 sm:text-sm">
              From the first symptom to post-incident review, our automated pipeline keeps
              engineers focused on fixing, not logging.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {LIFECYCLE_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#090a0d] p-6 transition hover:border-white/20"
                >
                  <div>
                    <div className="flex items-start justify-between">
                      <span className="font-mono text-3xl font-bold text-zinc-700">
                        {item.step}
                      </span>
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-sky-500/20 bg-sky-500/10 text-sky-400">
                        <Icon className="h-4 w-4" />
                      </span>
                    </div>
                    <h3 className="mt-5 text-base font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-xs leading-relaxed text-zinc-400">
                      {item.description}
                    </p>
                  </div>
                  <div className="mt-6 flex items-center gap-2 rounded-lg border border-white/[0.07] bg-black px-3 py-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                    <span className="font-mono text-[11px] font-medium text-sky-300">
                      {item.pill}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Role-Centric Workspaces / Portals */}
        <section
          id="portals"
          className="mx-auto max-w-7xl scroll-mt-20 px-4 py-16 sm:px-8 lg:px-12"
        >
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-sky-400">
              ROLE-CENTRIC EXPERIENCES
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Dedicated workspaces for every stakeholder
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {/* Admin Portal */}
            <div className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#090a0d] transition hover:border-sky-500/40">
              <div>
                <AdminConsolePreview />
                <div className="p-6">
                  <h3 className="text-lg font-bold text-white">Admin Portal</h3>
                  <p className="mt-2.5 text-xs leading-relaxed text-zinc-400">
                    Manage users, monitor support tickets and assign requests to agents.
                    Complete visibility into system SLAs, agent capacity, and platform
                    configurations.
                  </p>
                </div>
              </div>
              <div className="px-6 pb-6">
                <Link
                  to="/login?role=admin"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/10 bg-[#101218] px-4 py-2.5 text-xs font-semibold text-zinc-200 transition hover:border-sky-500/40 hover:bg-[#161a24] hover:text-white"
                >
                  Access Admin Portal
                  <Shield className="h-3.5 w-3.5 text-sky-400" />
                </Link>
              </div>
            </div>

            {/* Support Agent Portal */}
            <div className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#090a0d] transition hover:border-sky-500/40">
              <div>
                <EngineerWorkbenchPreview />
                <div className="p-6">
                  <h3 className="text-lg font-bold text-white">Support Agent Portal</h3>
                  <p className="mt-2.5 text-xs leading-relaxed text-zinc-400">
                    Handle assigned IT issues, update ticket progress and resolve
                    requests. Access internal knowledge bases, runbook scripts, and
                    multi-user debugging channels.
                  </p>
                </div>
              </div>
              <div className="px-6 pb-6">
                <Link
                  to="/login?role=agent"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/10 bg-[#101218] px-4 py-2.5 text-xs font-semibold text-zinc-200 transition hover:border-sky-500/40 hover:bg-[#161a24] hover:text-white"
                >
                  Access Agent Portal
                  <Headphones className="h-3.5 w-3.5 text-sky-400" />
                </Link>
              </div>
            </div>

            {/* Employee Portal */}
            <div className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#090a0d] transition hover:border-sky-500/40">
              <div>
                <SelfServicePreview />
                <div className="p-6">
                  <h3 className="text-lg font-bold text-white">Employee Portal</h3>
                  <p className="mt-2.5 text-xs leading-relaxed text-zinc-400">
                    Submit IT support requests and track their progress in real time.
                    Request hardware assets, request password re-syncs, and access guided
                    self-help manuals.
                  </p>
                </div>
              </div>
              <div className="px-6 pb-6">
                <Link
                  to="/login?role=employee"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/10 bg-[#101218] px-4 py-2.5 text-xs font-semibold text-zinc-200 transition hover:border-sky-500/40 hover:bg-[#161a24] hover:text-white"
                >
                  Access Employee Portal
                  <Users className="h-3.5 w-3.5 text-sky-400" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Bottom CTA Banner */}
        <section className="mx-auto max-w-7xl px-4 pb-20 pt-4 sm:px-8 lg:px-12">
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#0c0d11] via-[#07080b] to-black p-8 sm:p-10">
            <div className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-sky-500/10 blur-[80px]" />
            <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div className="max-w-xl">
                <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  Ready to simplify your IT support?
                </h2>
                <p className="mt-2.5 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                  Switch to the unified enterprise IT service management console trusted
                  by over 120,000 incident responders worldwide.
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-5 text-[11px] font-medium text-zinc-300">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-sky-400" />
                    99.9% Uptime SLA Guaranteed
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5 text-sky-400" />
                    SOC2 Type II &amp; ISO 27001 Certified
                  </span>
                </div>
              </div>
              <Link
                to="/login"
                className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#2563eb] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:bg-blue-500"
              >
                Explore Portals
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer
        id="contact"
        className="border-t border-white/[0.08] bg-black text-zinc-400"
      >
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-8 lg:px-12">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-6">
              <div className="flex items-center gap-2.5">
                <ResolveXMark className="h-7 w-7" />
                <span className="text-base font-bold text-white">ResolveX</span>
              </div>
              <p className="mt-4 max-w-sm text-xs leading-relaxed text-zinc-400">
                ResolveX brings IT support into one centralized platform. Report issues,
                manage requests, and resolve problems with greater clarity and
                efficiency.
              </p>
            </div>

            <div className="md:col-span-3">
              <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-300">
                PLATFORM
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs">
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToSection('top', 'Home')}
                    className="transition hover:text-white"
                  >
                    Home
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToSection('about', 'About')}
                    className="transition hover:text-white"
                  >
                    About
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToSection('portals', 'Portals')}
                    className="transition hover:text-white"
                  >
                    Portals
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToSection('contact', 'Contact')}
                    className="transition hover:text-white"
                  >
                    Contact
                  </button>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3">
              <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-300">
                ASSURANCE
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs">
                <li>
                  <a href="#top" className="transition hover:text-white">
                    System Status
                  </a>
                </li>
                <li>
                  <a href="#about" className="transition hover:text-white">
                    Security
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] pt-6 text-[11px] sm:flex-row sm:items-center">
            <p className="text-zinc-500">
              &copy; 2026 ResolveX Enterprise Inc. All rights reserved.
            </p>
            <div className="inline-flex items-center gap-2 text-sky-400">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span className="font-medium">Systems Operational</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
