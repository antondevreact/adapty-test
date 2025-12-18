import { ArrowRight, Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

export function Hero() {
  return (
    <section
      id="hero"
      className="bg-[rgb(248,244,242)] pb-16 pt-12 text-slate-900 md:pb-24 md:pt-20 lg:pb-32 lg:pt-24"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:px-8">
        <div>
          <Badge
            variant="secondary"
            className="mb-4 border-0 bg-white text-xs font-semibold uppercase tracking-[0.16em] text-slate-700"
          >
            Revenue management for in-app purchases
          </Badge>

          <h1 className="text-balance text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            <span className="block">Revenue management for</span>
            <span className="mt-2 block bg-gradient-to-r from-violet-500 via-fuchsia-500 to-rose-500 bg-clip-text text-transparent">
              in-app purchases
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-lg text-slate-700">
            Save months on integrating subscriptions and double your app revenue
            with paywall management. Launch experiments, localizations and price
            tests without new app releases.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button
              size="lg"
              className="bg-gradient-to-r from-violet-500 via-fuchsia-500 to-rose-500 text-sm font-semibold uppercase tracking-wide text-white shadow-lg shadow-fuchsia-500/40 hover:from-violet-400 hover:to-rose-400"
            >
              Book a demo
              <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
            </Button>

            <button
              type="button"
              className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900"
            >
              <Check className="h-4 w-4 text-emerald-500" aria-hidden="true" />
              <span>No SDK required to explore the demo</span>
            </button>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-2 text-xs text-slate-600">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/10 text-[11px] font-semibold text-emerald-600">
                99.9%
              </span>
              <span>historical uptime</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-violet-500/10 text-[11px] font-semibold text-violet-600">
                $500M+
              </span>
              <span>subscription revenue processed yearly</span>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="pointer-events-none absolute -inset-x-12 -top-16 -z-10 h-[420px] rounded-[2.5rem] bg-[radial-gradient(circle_at_top,_rgba(129,140,248,0.35),_transparent_60%),_radial-gradient(circle_at_bottom,_rgba(244,114,182,0.35),_transparent_55%)] opacity-60" />

          <Card className="relative overflow-hidden border-slate-200 bg-white">
            <CardHeader className="flex flex-row items-center justify-between p-4">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-slate-900 text-[10px] font-semibold text-slate-50">
                  A
                </span>
                <div>
                  <div className="text-[11px] font-medium text-slate-900">
                    Adapty paywall
                  </div>
                  <div className="text-[10px] text-slate-500">
                    iOS · Global · Live
                  </div>
                </div>
              </div>
              <Badge
                variant="outline"
                className="border-emerald-400/60 bg-emerald-50 text-[11px] text-emerald-700"
              >
                Running 3 A/B tests
              </Badge>
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="grid grid-cols-[1.1fr_minmax(0,0.9fr)] gap-4">
                <div className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-3">
                  <div className="flex items-center justify-between text-[11px] text-slate-500">
                    <span>Paywall variants</span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-white px-2 py-0.5 text-[10px] text-slate-700">
                      Live
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-xs">
                    <div className="space-y-1 rounded-xl bg-slate-900 p-2 text-slate-50">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-medium">
                          Variant A
                        </span>
                        <span className="text-[10px] text-emerald-300">
                          +28%
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-200">
                        Annual plan focus
                      </p>
                    </div>
                    <div className="space-y-1 rounded-xl bg-slate-800 p-2 text-slate-50">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-medium">
                          Variant B
                        </span>
                        <span className="text-[10px] text-sky-300">+14%</span>
                      </div>
                      <p className="text-[11px] text-slate-200">
                        Monthly first
                      </p>
                    </div>
                    <div className="space-y-1 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-2">
                      <div className="text-[11px] font-medium text-slate-600">
                        Variant C
                      </div>
                      <p className="text-[11px] text-slate-400">
                        Draft · local test
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-3">
                  <div className="flex items-center justify-between text-[11px] text-slate-500">
                    <span>Revenue lift</span>
                    <span className="text-[10px] text-slate-500">
                      Last 30 days
                    </span>
                  </div>
                  <div className="h-20 rounded-xl bg-gradient-to-br from-violet-500/40 via-fuchsia-500/30 to-emerald-400/40">
                    <div className="h-full w-full bg-[radial-gradient(circle_at_10%_0,_rgba(15,23,42,0.1),_transparent_55%),_radial-gradient(circle_at_90%_100%,_rgba(15,23,42,0.25),_transparent_55%)]" />
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-slate-700">
                    <span>+34% uplift</span>
                    <span>$120K additional MRR</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-3 text-[11px] text-slate-600">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-1 rounded-full bg-slate-900 px-2 py-1 text-slate-50">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    <span>Production environment</span>
                  </span>
                  <span>Connected to App Store & Google Play</span>
                </div>
                <span>
                  Syncs with: Appsflyer, Amplitude, Firebase, and more
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

export default Hero;
