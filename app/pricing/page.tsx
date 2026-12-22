import type { Metadata } from "next";
import Link from "next/link";
import { Sparkles, CheckCircle2, ArrowRight } from "lucide-react";
import PricingTable from "@/components/PricingTable";
import CTASection from "@/components/CTASection";
import { PRICING_PLANS } from "@/lib/content";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Simple, transparent, per-bed pricing for Easy RentPe. Pay only for the beds you manage — no setup fees, no long-term lock-in.",
  alternates: { canonical: "/pricing" },
  openGraph: {
    title: "Pricing | Easy RentPe",
    description:
      "Simple, transparent, per-bed pricing for Easy RentPe. Pay only for the beds you manage — no setup fees, no long-term lock-in.",
    url: "/pricing",
  },
  twitter: {
    title: "Pricing | Easy RentPe",
    description:
      "Simple, transparent, per-bed pricing for Easy RentPe. Pay only for the beds you manage — no setup fees, no long-term lock-in.",
  },
};

export default function PricingPage() {
  return (
    <>
      <section className="section bg-white dark:bg-slate-950 transition-colors duration-200">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <div className="inline-flex items-center rounded-full bg-[#E6F7F0] dark:bg-emerald-500/15 px-3.5 py-1 text-xs font-bold text-[#00A859] dark:text-emerald-400 mb-3">
              Pricing
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0B2545] dark:text-white">
              Simple, Transparent, Per-Bed Pricing
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-500 dark:text-slate-400">
              Pay only for the beds you manage. No setup fees. No long-term lock-in.
            </p>
          </div>

          {/* New Owner Free Trial Offer Banner */}
          <div className="mx-auto mt-10 max-w-3xl rounded-2xl border-2 border-[#00A859] bg-gradient-to-br from-[#E6F7F0] via-white to-[#F0FDF8] dark:from-emerald-950/50 dark:via-slate-900 dark:to-slate-900 p-6 sm:p-8 shadow-md">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="space-y-2.5 text-left">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-[#00A859] px-3 py-1 text-xs font-bold uppercase tracking-wider text-white shadow-sm">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>New Owner Offer • Free Trial</span>
                </div>
                <h2 className="text-2xl font-black text-[#0B2545] dark:text-white">
                  Start with a Free Trial Period
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed">
                  New hostel &amp; PG owners get a free trial period with full access to every feature — set up rooms, onboard tenants, collect UPI/cash rent, and generate PDF receipts before billing begins.
                </p>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs font-semibold text-[#0B2545] dark:text-slate-200">
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-[#00A859] dark:text-emerald-400" aria-hidden="true" />
                    Zero setup fee
                  </span>
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-[#00A859] dark:text-emerald-400" aria-hidden="true" />
                    All features unlocked
                  </span>
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-[#00A859] dark:text-emerald-400" aria-hidden="true" />
                    No long-term lock-in
                  </span>
                </div>
              </div>

              <div className="shrink-0">
                <Link
                  href="/contact"
                  className="btn-primary w-full sm:w-auto px-6 py-3 text-sm font-bold whitespace-nowrap"
                >
                  <span>Claim Free Trial</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          <div className="mx-auto mt-6 max-w-xl rounded-2xl border border-[#00A859]/30 bg-[#E6F7F0]/60 dark:border-emerald-500/30 dark:bg-emerald-500/10 p-6 text-center shadow-sm">
            <p className="text-3xl sm:text-4xl font-extrabold text-[#0B2545] dark:text-white">
              ₹25<span className="text-base font-medium text-slate-500 dark:text-slate-400"> / Bed</span>
            </p>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              After your free trial, pay a simple monthly platform fee calculated per bed.
            </p>
          </div>

          <div className="mt-16">
            <PricingTable plans={PRICING_PLANS} />
          </div>

          <p className="mx-auto mt-10 max-w-2xl text-center text-sm text-slate-500 dark:text-slate-400">
            Billing is calculated automatically per bed each cycle — no manual invoicing
            needed.
          </p>
        </div>
      </section>

      <CTASection
        heading="Have questions about your plan?"
        subheading="Talk to our sales team or book a free personalized demo."
        ctaLabel="Talk to Sales"
      />
    </>
  );
}
