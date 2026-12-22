"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FileSignature,
  IndianRupee,
  CalendarClock,
  BedDouble,
  FileText,
  FileSpreadsheet,
  Languages,
  MessageSquare,
  Zap,
  Users,
  ArrowRight,
  Pause,
  Play,
} from "lucide-react";

type OrbitFeature = {
  id: string;
  title: string;
  shortLabel: string;
  desc: string;
  icon: React.ElementType;
  iconBg: string;
  iconColor: string;
};

const ORBIT_FEATURES: OrbitFeature[] = [
  {
    id: "agreement",
    title: "Digital Agreement & Selfie Verification",
    shortLabel: "Agreements",
    desc: "Paperless rental agreements with digital signature capture, live selfie verification, and Govt ID uploads reviewed by the owner.",
    icon: FileSignature,
    iconBg: "bg-pink-500/15 border-pink-500/30",
    iconColor: "text-pink-500 dark:text-pink-400",
  },
  {
    id: "rent",
    title: "UPI & Cash Rent + PDF Receipts",
    shortLabel: "Rent & PDFs",
    desc: "Collect rent via per-property UPI ID/QR or OTP-verified cash, and auto-generate instant PDF payment receipts for owner & tenant.",
    icon: IndianRupee,
    iconBg: "bg-blue-500/15 border-blue-500/30",
    iconColor: "text-blue-600 dark:text-blue-400",
  },
  {
    id: "guest",
    title: "Short-Term Tenant (Guest)",
    shortLabel: "Guest Stays",
    desc: "Manage short-term guest check-in and check-out dates with automatic checkout and instant bed release.",
    icon: CalendarClock,
    iconBg: "bg-emerald-500/15 border-emerald-500/30",
    iconColor: "text-emerald-600 dark:text-emerald-400",
  },
  {
    id: "rooms",
    title: "Rooms & Real-Time Occupancy",
    shortLabel: "Rooms",
    desc: "Configure 1/2/3/4-bed or dormitory rooms, track live bed availability, and approve tenant room-change requests.",
    icon: BedDouble,
    iconBg: "bg-violet-500/15 border-violet-500/30",
    iconColor: "text-violet-600 dark:text-violet-400",
  },
  {
    id: "complaints",
    title: "Complaints & Maintenance",
    shortLabel: "Complaints",
    desc: "Tenants raise categorized complaints with photo attachments, tracked from pending to resolved.",
    icon: MessageSquare,
    iconBg: "bg-amber-500/15 border-amber-500/30",
    iconColor: "text-amber-600 dark:text-amber-400",
  },
  {
    id: "expenses",
    title: "Excel & PDF Export + Expenses",
    shortLabel: "Excel & PDF",
    desc: "Export rent registers, pending dues, and property expense reports in both Excel and PDF formats.",
    icon: FileSpreadsheet,
    iconBg: "bg-rose-500/15 border-rose-500/30",
    iconColor: "text-rose-600 dark:text-rose-400",
  },
  {
    id: "statements",
    title: "Tenant Statements & Dues-Summary PDFs",
    shortLabel: "Statements",
    desc: "Download complete tenant statements, dues-summary PDFs, and monthly owner dues summaries in one click.",
    icon: FileText,
    iconBg: "bg-cyan-500/15 border-cyan-500/30",
    iconColor: "text-cyan-600 dark:text-cyan-400",
  },
  {
    id: "languages",
    title: "Hindi & English App Languages",
    shortLabel: "Hindi & English",
    desc: "Owners and property managers can switch seamlessly between Hindi and English across the mobile app.",
    icon: Languages,
    iconBg: "bg-teal-500/15 border-teal-500/30",
    iconColor: "text-teal-600 dark:text-teal-400",
  },
  {
    id: "team",
    title: "Managers & Per-Property Permissions",
    shortLabel: "Team Access",
    desc: "Assign managers to specific properties with granular view or edit permissions across modules.",
    icon: Users,
    iconBg: "bg-indigo-500/15 border-indigo-500/30",
    iconColor: "text-indigo-600 dark:text-indigo-400",
  },
  {
    id: "utilities",
    title: "Electricity Readings & Penalties",
    shortLabel: "Meters & Dues",
    desc: "Track electricity meter readings, utility splits, security deposits, and late-payment penalties accurately.",
    icon: Zap,
    iconBg: "bg-orange-500/15 border-orange-500/30",
    iconColor: "text-orange-600 dark:text-orange-400",
  },
];

export default function EasyRentPeOrbit() {
  const [selected, setSelected] = useState<OrbitFeature>(ORBIT_FEATURES[0]);
  const [isPaused, setIsPaused] = useState(false);
  const [rotationOffset, setRotationOffset] = useState(0);
  const rafRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);

  useEffect(() => {
    const animate = (time: number) => {
      if (lastTimeRef.current !== null && !isPaused) {
        const delta = (time - lastTimeRef.current) / 1000;
        // Smooth gentle orbit (~10 deg per second)
        setRotationOffset((prev) => (prev + delta * 0.18) % (Math.PI * 2));
      }
      lastTimeRef.current = time;
      rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [isPaused]);

  const radiusX = 250;
  const radiusY = 105;

  return (
    <section className="relative overflow-hidden bg-slate-50/70 dark:bg-[#060908] py-16 sm:py-24 border-b border-slate-200/80 dark:border-slate-800/80 transition-colors duration-200">
      <div className="container-page">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center mb-10 lg:mb-14">
          <div className="inline-flex items-center rounded-full bg-[#E6F7F0] dark:bg-emerald-500/15 px-3.5 py-1 text-xs font-bold text-[#00A859] dark:text-emerald-400 mb-3">
            Connected Ecosystem
          </div>
          <h2 className="text-3xl font-extrabold text-[#0B2545] dark:text-white sm:text-4xl lg:text-5xl">
            Every PG &amp; Hostel Feature,{" "}
            <span className="text-[#00A859] dark:text-emerald-400">Orbiting One Platform</span>
          </h2>
          <p className="mt-4 text-base text-slate-500 dark:text-slate-400 sm:text-lg">
            Click any orbiting feature to explore how Easy RentPe connects agreements, UPI rent, PDFs, guests, and managers around one central hub.
          </p>
        </div>

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left: 3D Elliptical Orbital Stage (Desktop/Tablet) + Mobile Pills */}
          <div className="lg:col-span-7 flex flex-col items-center justify-center">
            {/* Desktop / Tablet 3D Elliptical Orbit */}
            <div
              className="relative hidden sm:flex h-[360px] w-full max-w-[600px] items-center justify-center select-none"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              {/* Soft Emerald Halo behind center sphere */}
              <div className="pointer-events-none absolute h-64 w-64 rounded-full bg-[#00A859]/25 dark:bg-emerald-500/25 blur-3xl" />

              {/* Tilted Elliptical Orbit Track (SVG) */}
              <svg
                viewBox="-300 -150 600 300"
                className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
                aria-hidden="true"
              >
                <ellipse
                  cx="0"
                  cy="0"
                  rx={radiusX}
                  ry={radiusY}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.25"
                  strokeDasharray="5 6"
                  className="text-slate-300 dark:text-slate-700/80"
                />
                <ellipse
                  cx="0"
                  cy="0"
                  rx={radiusX * 0.72}
                  ry={radiusY * 0.72}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                  className="text-slate-200/80 dark:text-slate-800/70"
                />
              </svg>

              {/* CENTER 3D GLOWING SPHERE: Easy RentPe */}
              <div
                style={{
                  zIndex: 20,
                  background:
                    "radial-gradient(circle at 35% 30%, #6EE7B7 0%, #10B981 38%, #047857 78%, #064E3B 100%)",
                }}
                className="relative flex h-36 w-36 md:h-40 md:w-40 flex-col items-center justify-center rounded-full shadow-[0_0_60px_rgba(16,185,129,0.45),inset_0_-8px_20px_rgba(0,0,0,0.3)] ring-4 ring-emerald-400/20 p-3 text-center"
              >
                {/* Thin outer concentric ring around sphere */}
                <div className="pointer-events-none absolute -inset-3 rounded-full border border-emerald-400/25" />

                <div className="relative h-11 w-11 md:h-12 md:w-12 rounded-full bg-white p-1 shadow-md overflow-hidden mb-1.5">
                  <Image
                    src="/images/logo.png"
                    alt="Easy RentPe Logo"
                    width={48}
                    height={48}
                    className="h-full w-full rounded-full object-contain"
                  />
                </div>
                <span className="text-base md:text-lg font-black tracking-tight leading-none text-white drop-shadow-sm">
                  EasyRentPe
                </span>
              </div>

              {/* ORBITING 3D NODES */}
              {ORBIT_FEATURES.map((feature, index) => {
                const Icon = feature.icon;
                const isActive = selected.id === feature.id;
                const angle = (index / ORBIT_FEATURES.length) * Math.PI * 2 + rotationOffset;
                const x = Math.cos(angle) * radiusX;
                const y = Math.sin(angle) * radiusY;

                // Depth from 0 (far back) to 1 (front)
                const depth = (Math.sin(angle) + 1) / 2;
                const scale = 0.68 + depth * 0.4;
                const opacity = isActive ? 1 : 0.45 + depth * 0.55;
                const zIndex = Math.sin(angle) >= 0 ? 30 : 10;

                return (
                  <button
                    key={feature.id}
                    type="button"
                    onClick={() => setSelected(feature)}
                    style={{
                      transform: `translate(${x}px, ${y}px) scale(${isActive ? Math.max(scale, 1.05) : scale})`,
                      opacity,
                      zIndex: isActive ? 40 : zIndex,
                    }}
                    className="absolute flex flex-col items-center gap-1.5 cursor-pointer transition-shadow focus:outline-none group"
                  >
                    {/* Squircle Icon Box */}
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl border backdrop-blur-md shadow-lg transition-all ${
                        isActive
                          ? "border-[#00A859] bg-[#00A859] text-white shadow-[0_0_24px_rgba(0,168,89,0.5)]"
                          : `${feature.iconBg} bg-white/95 dark:bg-slate-900/95 ${feature.iconColor} group-hover:scale-105`
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>

                    {/* Pill Label underneath */}
                    <span
                      className={`rounded-full border px-3 py-0.5 text-[11px] font-bold shadow-sm whitespace-nowrap transition-colors ${
                        isActive
                          ? "border-[#00A859] bg-[#0B2545] text-white dark:bg-[#00A859]"
                          : "border-slate-200/90 bg-white/95 text-[#0B2545] dark:border-slate-700/90 dark:bg-slate-900/95 dark:text-slate-100"
                      }`}
                    >
                      {feature.shortLabel}
                    </span>
                  </button>
                );
              })}

              {/* Pause / Play Orbit Control */}
              <button
                type="button"
                onClick={() => setIsPaused((p) => !p)}
                aria-label={isPaused ? "Resume orbit animation" : "Pause orbit animation"}
                className="absolute -bottom-4 right-2 z-40 inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white/90 px-3 py-1.5 text-[11px] font-semibold text-slate-600 shadow-sm hover:text-[#0B2545] dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-300 dark:hover:text-white"
              >
                {isPaused ? (
                  <>
                    <Play className="h-3 w-3 text-[#00A859]" /> Resume Orbit
                  </>
                ) : (
                  <>
                    <Pause className="h-3 w-3 text-[#00A859]" /> Pause Orbit
                  </>
                )}
              </button>
            </div>

            {/* Mobile View: Glowing Center Sphere + Tappable Feature Pills */}
            <div className="flex sm:hidden flex-col items-center w-full space-y-6">
              <div
                style={{
                  background:
                    "radial-gradient(circle at 35% 30%, #6EE7B7 0%, #10B981 38%, #047857 78%, #064E3B 100%)",
                }}
                className="flex h-32 w-32 flex-col items-center justify-center rounded-full shadow-[0_0_40px_rgba(16,185,129,0.4)] ring-4 ring-emerald-400/20 p-3 text-center"
              >
                <div className="relative h-10 w-10 rounded-full bg-white p-0.5 shadow-sm overflow-hidden mb-1">
                  <Image
                    src="/images/logo.png"
                    alt="Easy RentPe Logo"
                    width={40}
                    height={40}
                    className="h-full w-full rounded-full object-contain"
                  />
                </div>
                <span className="text-sm font-black tracking-tight leading-none text-white">
                  EasyRentPe
                </span>
              </div>

              <div className="flex flex-wrap justify-center gap-2">
                {ORBIT_FEATURES.map((feature) => {
                  const Icon = feature.icon;
                  const isActive = selected.id === feature.id;
                  return (
                    <button
                      key={feature.id}
                      type="button"
                      onClick={() => setSelected(feature)}
                      className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold transition-all ${
                        isActive
                          ? "border-[#00A859] bg-[#00A859] text-white shadow-sm"
                          : "border-slate-200 bg-white text-[#0B2545] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{feature.shortLabel}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Selected Feature Inspector Card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 p-7 sm:p-9 shadow-md transition-all">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center rounded-full bg-[#E6F7F0] dark:bg-emerald-500/15 px-3 py-1 text-xs font-bold text-[#00A859] dark:text-emerald-400">
                  Interactive Feature Preview
                </span>
                <span className="text-xs font-semibold text-slate-400">
                  {ORBIT_FEATURES.findIndex((f) => f.id === selected.id) + 1} / {ORBIT_FEATURES.length}
                </span>
              </div>

              <div className={`mt-6 flex h-14 w-14 items-center justify-center rounded-2xl border ${selected.iconBg} ${selected.iconColor}`}>
                <selected.icon className="h-7 w-7" aria-hidden="true" />
              </div>

              <h3 className="mt-5 text-2xl font-extrabold text-[#0B2545] dark:text-white">
                {selected.title}
              </h3>

              <p className="mt-3 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {selected.desc}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3 pt-6 border-t border-slate-100 dark:border-slate-800">
                <Link href="/features" className="btn-primary text-sm">
                  <span>Explore All Features</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link href="/contact" className="btn-secondary text-sm">
                  Book a Demo
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
