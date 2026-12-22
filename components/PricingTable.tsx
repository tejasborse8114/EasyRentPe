"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import type { PricingPlan } from "@/lib/content";

export default function PricingTable({ plans }: { plans: PricingPlan[] }) {
  return (
    <div className="mx-auto grid grid-cols-1 gap-6 sm:grid-cols-2 sm:max-w-2xl">
      {plans.map((plan, index) => (
        <motion.div
          key={plan.name}
          initial={{ opacity: 0, scale: 0.95, y: 16 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.4, delay: index * 0.1 }}
          className={`card flex h-full flex-col border bg-white dark:bg-slate-900 p-7 shadow-sm transition-all rounded-2xl ${
            plan.highlighted
              ? "border-2 border-[#00A859] shadow-md ring-2 ring-[#00A859]/20"
              : "border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700"
          }`}
        >
          {plan.highlighted && (
            <span className="mb-3 inline-block w-fit rounded-full bg-[#E6F7F0] dark:bg-emerald-500/15 px-3 py-1 text-xs font-bold uppercase tracking-wide text-[#00A859] dark:text-emerald-400">
              Most popular
            </span>
          )}
          <h3 className="text-xl font-extrabold text-[#0B2545] dark:text-white">{plan.name}</h3>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{plan.bestFor}</p>

          <ul className="mt-6 flex-1 space-y-3">
            {plan.included.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#00A859] dark:text-emerald-400 font-bold" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <Link
            href="/contact"
            className={plan.highlighted ? "btn-primary mt-8 w-full text-center" : "btn-secondary mt-8 w-full text-center"}
          >
            Talk to Sales
          </Link>
        </motion.div>
      ))}
    </div>
  );
}
