import Link from "next/link";
import {
  Users,
  IndianRupee,
  MessageSquare,
  FileText,
  FileSignature,
  FileSpreadsheet,
  Languages,
  CalendarClock,
  ArrowRight,
} from "lucide-react";

const FEATURES = [
  {
    icon: FileSignature,
    title: "Digital Agreement & Selfie Verification",
    desc: "Paperless rental agreements with digital signature capture, selfie verification, and ID proof.",
    href: "/features",
  },
  {
    icon: CalendarClock,
    title: "Short-Term Tenant (Guest)",
    desc: "Handle short-term guest check-ins and check-outs with automatic bed release.",
    href: "/features",
  },
  {
    icon: IndianRupee,
    title: "Rent Tracking & PDF Receipts",
    desc: "Collect rent via UPI or cash and generate instant PDF payment receipts for owner & tenant.",
    href: "/features",
  },
  {
    icon: FileText,
    title: "Statements & Dues Summary PDFs",
    desc: "Download tenant statements, dues-summary PDFs, and monthly owner dues summaries anytime.",
    href: "/features",
  },
  {
    icon: FileSpreadsheet,
    title: "Excel & PDF Export",
    desc: "Export rent ledgers, dues summaries, and property expense reports in both Excel and PDF formats.",
    href: "/features",
  },
  {
    icon: Languages,
    title: "Hindi & English App Languages",
    desc: "Owners and managers can use the app comfortably in both Hindi and English.",
    href: "/features",
  },
  {
    icon: Users,
    title: "Tenant Management",
    desc: "Keep tenant records, room assignments, and lifecycle status organized and up to date.",
    href: "/features",
  },
  {
    icon: MessageSquare,
    title: "Complaints & Maintenance",
    desc: "Resolve tenant issues faster with photo attachments and keep everyone informed.",
    href: "/features",
  },
];

export default function ConceptFeatureCards() {
  return (
    <section className="py-16 sm:py-24 bg-white dark:bg-slate-950 transition-colors duration-200">
      <div className="container-page">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-left sm:text-left mb-12">
          <div className="inline-flex items-center rounded-full bg-[#E6F7F0] dark:bg-emerald-500/15 px-3.5 py-1 text-xs font-bold text-[#00A859] dark:text-emerald-400 mb-3">
            Powerful Features
          </div>
          <h2 className="text-3xl font-extrabold text-[#0B2545] dark:text-white sm:text-4xl">
            Everything you need to manage your PG
          </h2>
          <p className="mt-3 text-base text-slate-500 dark:text-slate-400">
            Simple tools to keep your property running smoothly and efficiently.
          </p>
        </div>

        {/* 8 Cards Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map(({ icon: Icon, title, desc, href }) => (
            <Link
              key={title}
              href={href}
              className="group relative flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white dark:border-slate-800 dark:bg-slate-900 p-7 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#00A859]/40 dark:hover:border-emerald-500/50 hover:shadow-md"
            >
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E6F7F0] text-[#00A859] dark:bg-emerald-500/15 dark:text-emerald-400 transition-colors group-hover:bg-[#00A859] group-hover:text-white">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mt-6 text-lg font-bold text-[#0B2545] dark:text-white">{title}</h3>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{desc}</p>
              </div>

              <div className="mt-8 flex items-center text-sm font-semibold text-[#00A859] dark:text-emerald-400 group-hover:text-[#008A48]">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#E6F7F0] text-[#00A859] dark:bg-emerald-500/15 dark:text-emerald-400 transition-transform group-hover:translate-x-1">
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
