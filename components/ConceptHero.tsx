import Link from "next/link";
import {
  ArrowRight,
  TrendingUp,
  IndianRupee,
  ChevronDown,
  BarChart3,
} from "lucide-react";

export default function ConceptHero() {
  return (
    <section className="relative overflow-hidden bg-white dark:bg-slate-950 pt-8 pb-16 sm:pt-12 sm:pb-20 lg:pt-16 lg:pb-24 transition-colors duration-200">
      <div className="container-page">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          
          {/* Left Column: Strong Hook Headlines & CTA */}
          <div className="lg:col-span-5 text-left space-y-6">
            {/* Pill Eyebrow */}
            <div className="inline-flex items-center gap-2 rounded-full bg-[#E6F7F0] dark:bg-emerald-500/15 px-3.5 py-1 text-xs font-bold text-[#00A859] dark:text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-[#00A859] animate-pulse" />
              <span>#1 Hostel &amp; PG Operating System</span>
            </div>

            {/* Strong Hook Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-black tracking-tight text-[#0B2545] dark:text-white leading-[1.1]">
              Stop Chasing Rent.
              <br />
              <span className="text-[#00A859] dark:text-emerald-400">
                Run Your PG on Autopilot.
              </span>
            </h1>

            {/* Subheadline */}
            <p className="text-base sm:text-lg text-slate-500 dark:text-slate-400 leading-relaxed max-w-lg">
              Collect rent 3x faster via UPI &amp; cash, onboard tenants with digital signature &amp; selfie verification, and track live occupancy &amp; profit analytics — all from one dashboard.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/contact"
                className="btn-primary rounded-xl px-7 py-3.5 text-base font-bold shadow-md hover:shadow-lg flex items-center gap-2"
              >
                <span>Start Free Trial</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href="/features"
                className="btn-secondary rounded-xl px-6 py-3.5 text-base font-semibold border-slate-300 text-[#0B2545] dark:border-slate-700 dark:text-slate-100"
              >
                Explore Features
              </Link>
            </div>
          </div>

          {/* Right Column: Analytics-Rich Dashboard Laptop & Mobile Preview */}
          <div className="lg:col-span-7 flex justify-center items-center relative">
            <div className="relative w-full max-w-2xl">
              
              {/* Laptop Frame */}
              <div className="relative rounded-2xl border border-slate-300 dark:border-slate-700 bg-slate-900 p-2 sm:p-2.5 shadow-2xl">
                {/* Webcam Notch */}
                <div className="mx-auto mb-1.5 flex h-1.5 w-1.5 items-center justify-center rounded-full bg-slate-700" />
                
                {/* Screen Canvas — Inverted contrast: Dark in light mode, Light in dark mode */}
                <div className="overflow-hidden rounded-xl bg-slate-950 border border-slate-800 text-slate-100 dark:bg-slate-50 dark:border-slate-200 dark:text-slate-800 text-xs transition-colors duration-200">
                  
                  {/* Laptop OS / App Header */}
                  <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900 dark:border-slate-200 dark:bg-white px-3 py-2">
                    <div className="flex items-center gap-2">
                      <div className="h-3.5 w-3.5 rounded-full bg-[#00A859]" />
                      <span className="font-bold text-white dark:text-[#0B2545] text-xs">EasyRentPe Analytics</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="hidden sm:inline-flex items-center gap-1 rounded-full bg-emerald-500/15 dark:bg-[#E6F7F0] px-2 py-0.5 text-[9px] font-bold text-emerald-400 dark:text-[#00A859]">
                        <TrendingUp className="h-2.5 w-2.5" /> +18.4% MoM
                      </span>
                      <div className="flex items-center gap-1 rounded-md border border-slate-700 bg-slate-800 text-slate-200 dark:border-slate-200 dark:bg-slate-50 dark:text-slate-700 px-2 py-0.5 text-[10px] font-semibold">
                        <span>Sunrise PG</span>
                        <ChevronDown className="h-3 w-3 text-slate-400" />
                      </div>
                    </div>
                  </div>

                  {/* Laptop Dashboard Interior */}
                  <div className="p-3 sm:p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xs sm:text-sm font-bold text-white dark:text-[#0B2545] flex items-center gap-1.5">
                        <BarChart3 className="h-3.5 w-3.5 text-emerald-400 dark:text-[#00A859]" />
                        Revenue &amp; Occupancy Analytics
                      </h3>
                      <span className="text-[10px] text-slate-400 font-medium">June 2026 • Live</span>
                    </div>

                    {/* 4 Analytics KPI Cards */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {/* Total Occupancy */}
                      <div className="rounded-xl border border-slate-800 bg-slate-900 dark:border-slate-200/80 dark:bg-white p-2.5 shadow-sm">
                        <p className="text-[9px] text-slate-400 dark:text-slate-500 font-semibold">Occupancy</p>
                        <div className="mt-0.5 flex items-baseline gap-1">
                          <span className="text-sm font-black text-white dark:text-[#0B2545]">18/20</span>
                          <span className="rounded-full bg-emerald-500/15 dark:bg-[#E6F7F0] px-1.5 text-[8px] font-bold text-emerald-400 dark:text-[#00A859]">
                            90%
                          </span>
                        </div>
                        <p className="text-[8px] text-slate-500 dark:text-slate-400 mt-0.5">2 vacant beds</p>
                      </div>

                      {/* Rent Collected */}
                      <div className="rounded-xl border border-slate-800 bg-slate-900 dark:border-slate-200/80 dark:bg-white p-2.5 shadow-sm">
                        <p className="text-[9px] text-slate-400 dark:text-slate-500 font-semibold">Rent Collected</p>
                        <p className="mt-0.5 text-sm font-black text-emerald-400 dark:text-[#00A859]">₹1,24,000</p>
                        <p className="text-[8px] text-emerald-400/90 dark:text-emerald-600 font-semibold mt-0.5">94% on time</p>
                      </div>

                      {/* Net Profit */}
                      <div className="rounded-xl border border-slate-800 bg-slate-900 dark:border-slate-200/80 dark:bg-white p-2.5 shadow-sm">
                        <p className="text-[9px] text-slate-400 dark:text-slate-500 font-semibold">Net Cashflow</p>
                        <p className="mt-0.5 text-sm font-black text-white dark:text-[#0B2545]">₹96,500</p>
                        <p className="text-[8px] text-slate-500 dark:text-slate-400 mt-0.5">₹27.5k expenses</p>
                      </div>

                      {/* Pending Dues */}
                      <div className="rounded-xl border border-slate-800 bg-slate-900 dark:border-slate-200/80 dark:bg-white p-2.5 shadow-sm">
                        <p className="text-[9px] text-slate-400 dark:text-slate-500 font-semibold">Pending Dues</p>
                        <p className="mt-0.5 text-sm font-black text-rose-400 dark:text-rose-600">₹18,000</p>
                        <p className="text-[8px] text-slate-500 dark:text-slate-400 mt-0.5">3 reminders sent</p>
                      </div>
                    </div>

                    {/* Charts Section */}
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
                      {/* Revenue vs Expense Bar Chart (7 cols) */}
                      <div className="sm:col-span-7 rounded-xl border border-slate-800 bg-slate-900 dark:border-slate-200/80 dark:bg-white p-2.5 shadow-sm">
                        <div className="flex items-center justify-between mb-2">
                          <p className="text-[10px] font-bold text-white dark:text-[#0B2545]">Monthly Revenue vs Expenses</p>
                          <div className="flex items-center gap-2 text-[8px] text-slate-400 dark:text-slate-500">
                            <span className="flex items-center gap-1">
                              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 dark:bg-[#00A859]" /> Rent
                            </span>
                            <span className="flex items-center gap-1">
                              <span className="h-1.5 w-1.5 rounded-full bg-slate-500 dark:bg-[#0B2545]/40" /> Expense
                            </span>
                          </div>
                        </div>
                        <div className="flex items-end justify-between h-20 gap-2 px-1 pt-2 border-b border-slate-800 dark:border-slate-100">
                          {[
                            { month: "Jan", rev: "52%", exp: "20%" },
                            { month: "Feb", rev: "64%", exp: "24%" },
                            { month: "Mar", rev: "58%", exp: "22%" },
                            { month: "Apr", rev: "78%", exp: "26%" },
                            { month: "May", rev: "88%", exp: "25%" },
                            { month: "Jun", rev: "96%", exp: "22%" },
                          ].map((b) => (
                            <div key={b.month} className="flex-1 h-full flex flex-col items-center justify-end gap-1">
                              <div className="w-full h-full flex items-end justify-center gap-0.5">
                                <div
                                  style={{ height: b.rev }}
                                  className="w-2.5 rounded-t bg-emerald-400 dark:bg-[#00A859] transition-all"
                                />
                                <div
                                  style={{ height: b.exp }}
                                  className="w-1.5 rounded-t bg-slate-600 dark:bg-[#0B2545]/30"
                                />
                              </div>
                              <span className="text-[8px] font-medium text-slate-500 dark:text-slate-400">{b.month}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Room Status & Payment Mix (5 cols) */}
                      <div className="sm:col-span-5 rounded-xl border border-slate-800 bg-slate-900 dark:border-slate-200/80 dark:bg-white p-2.5 shadow-sm flex flex-col justify-between">
                        <p className="text-[10px] font-bold text-white dark:text-[#0B2545]">Collection Mix &amp; Status</p>
                        <div className="flex items-center gap-3 my-1.5">
                          <div className="relative h-12 w-12 shrink-0 rounded-full border-4 border-emerald-400 border-t-slate-700 dark:border-[#00A859] dark:border-t-slate-200 flex items-center justify-center">
                            <span className="text-[9px] font-black text-white dark:text-[#0B2545]">90%</span>
                          </div>
                          <div className="text-[9px] space-y-1 text-slate-300 dark:text-slate-600">
                            <div className="flex items-center justify-between gap-2">
                              <span className="flex items-center gap-1">
                                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 dark:bg-[#00A859]" /> UPI
                              </span>
                              <span className="font-bold text-white dark:text-[#0B2545]">78%</span>
                            </div>
                            <div className="flex items-center justify-between gap-2">
                              <span className="flex items-center gap-1">
                                <span className="h-1.5 w-1.5 rounded-full bg-blue-400 dark:bg-blue-500" /> Cash OTP
                              </span>
                              <span className="font-bold text-white dark:text-[#0B2545]">22%</span>
                            </div>
                          </div>
                        </div>
                        <div className="rounded-lg bg-emerald-500/15 dark:bg-[#E6F7F0] px-2 py-1 text-[8px] font-bold text-emerald-400 dark:text-[#00A859] text-center">
                          PDF &amp; Excel Reports Ready
                        </div>
                      </div>
                    </div>

                    {/* Recent Activities */}
                    <div className="rounded-xl border border-slate-800 bg-slate-900 dark:border-slate-200/80 dark:bg-white p-2.5 shadow-sm">
                      <p className="text-[10px] font-bold text-white dark:text-[#0B2545] mb-1.5">Live Activity Feed</p>
                      <div className="space-y-1 text-[9px]">
                        <div className="flex items-center justify-between border-b border-slate-800 dark:border-slate-50 pb-1">
                          <div className="flex items-center gap-1.5">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 dark:bg-[#00A859]" />
                            <span className="font-semibold text-slate-200 dark:text-slate-700">Rahul Sharma • ₹8,500 UPI Receipt Generated</span>
                          </div>
                          <span className="rounded bg-emerald-500/15 dark:bg-[#E6F7F0] px-1.5 font-bold text-emerald-400 dark:text-[#00A859]">Verified</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1.5">
                            <span className="h-1.5 w-1.5 rounded-full bg-blue-400 dark:bg-blue-500" />
                            <span className="font-semibold text-slate-200 dark:text-slate-700">Ankit Verma • Digital Agreement &amp; Selfie Signed</span>
                          </div>
                          <span className="rounded bg-blue-500/15 dark:bg-blue-50 px-1.5 font-bold text-blue-400 dark:text-blue-600">Approved</span>
                        </div>
                      </div>
                    </div>

                  </div>
                </div>
              </div>

              {/* Laptop Base Stand */}
              <div className="mx-auto h-2.5 w-3/4 rounded-b-xl bg-slate-400 dark:bg-slate-700 shadow-md" />

              {/* Overlapping Realistic Phone Mockup on Right — Inverted contrast */}
              <div className="hidden md:block absolute -right-5 -bottom-3 w-44 rounded-3xl border-4 border-slate-700 bg-slate-950 dark:border-slate-900 dark:bg-white p-2.5 shadow-2xl transition-colors duration-200">
                {/* Notch */}
                <div className="mx-auto mb-2 h-2 w-12 rounded-full bg-slate-800 dark:bg-slate-900" />
                
                {/* Mobile screen */}
                <div className="space-y-2 text-[10px]">
                  <div>
                    <h5 className="font-extrabold text-white dark:text-[#0B2545]">Hello, Rahul</h5>
                    <p className="text-[8px] text-slate-400">Sunrise PG • Room 101</p>
                  </div>

                  <div className="rounded-lg bg-emerald-500/15 dark:bg-[#E6F7F0] p-2">
                    <p className="text-[8px] text-emerald-400 dark:text-[#00A859] font-bold">Agreement Verified ✓</p>
                    <p className="font-bold text-white dark:text-[#0B2545] text-[9px]">Next Rent: ₹8,500</p>
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center justify-between rounded-lg bg-[#00A859] dark:bg-[#0B2545] p-1.5 text-white font-bold text-[9px]">
                      <span>Pay Rent via UPI</span>
                      <IndianRupee className="h-3 w-3" />
                    </div>
                    <div className="flex items-center justify-between rounded-lg bg-slate-900 border border-slate-800 text-slate-200 dark:bg-slate-50 dark:border-slate-100 dark:text-slate-700 p-1.5 font-semibold text-[8px]">
                      <span>Download PDF Receipt</span>
                    </div>
                    <div className="flex items-center justify-between rounded-lg bg-slate-900 border border-slate-800 text-slate-200 dark:bg-slate-50 dark:border-slate-100 dark:text-slate-700 p-1.5 font-semibold text-[8px]">
                      <span>Raise Complaint</span>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
