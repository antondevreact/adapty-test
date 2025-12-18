import { ArrowRight, CheckCircle2 } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const benefits = [
  "Run unlimited paywall experiments without app releases",
  "Localize prices, copy and layouts for every market",
  "Target segments with different offers, trials and promos",
];

export function PaywallSection() {
  return (
    <section
      id="paywalls"
      className="bg-[rgb(248,244,242)] py-16 text-slate-900 md:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-center">
          <div>
            <Badge
              variant="secondary"
              className="mb-4 border-0 bg-slate-900 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-50"
            >
              Paywall A/B testing
            </Badge>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
              Increase subscription revenue without app releases
            </h2>
            <p className="mt-4 max-w-xl text-base text-slate-700 md:text-lg">
              Manage, target, localize and personalize paywalls directly from
              the Adapty dashboard. Ship new pricing, layouts and offers without
              resubmitting your app to the stores.
            </p>

            <ul className="mt-6 space-y-3 text-sm text-slate-800">
              {benefits.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 flex-none text-emerald-500" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button className="bg-gradient-to-r from-violet-500 via-fuchsia-500 to-rose-500 text-sm font-semibold uppercase tracking-wide text-white shadow-lg shadow-fuchsia-500/40 hover:from-violet-400 hover:to-rose-400">
                Increase app revenue
                <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
              </Button>
              <span className="text-xs text-slate-500">
                No additional SDK required to start experimenting
              </span>
            </div>
          </div>

          <div className="space-y-4">
            <Card className="border-slate-200 bg-white shadow-lg shadow-slate-900/5">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <div>
                  <CardTitle className="text-sm font-semibold text-slate-900">
                    Paywall experiment #27
                  </CardTitle>
                  <p className="text-xs text-slate-500">
                    Global · iOS & Android
                  </p>
                </div>
                <Badge className="bg-emerald-500 text-[11px] font-semibold uppercase tracking-[0.14em] text-white">
                  +31% LTV
                </Badge>
              </CardHeader>
              <CardContent className="space-y-4 pt-2 text-xs text-slate-700">
                <div className="grid grid-cols-3 gap-2">
                  <div className="space-y-1 rounded-xl bg-slate-900 p-2 text-slate-50">
                    <div className="flex items-center justify-between text-[11px]">
                      <span>Variant A</span>
                      <span className="text-emerald-300">Control</span>
                    </div>
                    <p className="text-[10px] text-slate-200">
                      Annual-first, 3-day trial
                    </p>
                    <p className="mt-1 text-[11px] font-semibold">
                      4.2% paywall CR
                    </p>
                  </div>
                  <div className="space-y-1 rounded-xl bg-violet-600/90 p-2 text-slate-50">
                    <div className="flex items-center justify-between text-[11px]">
                      <span>Variant B</span>
                      <span className="text-emerald-200">Winner</span>
                    </div>
                    <p className="text-[10px] text-violet-100">
                      Localized prices, social proof
                    </p>
                    <p className="mt-1 text-[11px] font-semibold">
                      5.5% paywall CR
                    </p>
                  </div>
                  <div className="space-y-1 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-2">
                    <div className="text-[11px] font-medium text-slate-700">
                      Variant C
                    </div>
                    <p className="text-[10px] text-slate-500">
                      Onboarding paywall · draft
                    </p>
                    <p className="mt-1 text-[11px] text-slate-500">
                      Not enough data
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between rounded-xl bg-slate-50 p-3 text-[11px] text-slate-700">
                  <div>
                    <div className="text-slate-500">Expected uplift</div>
                    <div className="mt-0.5 text-sm font-semibold text-slate-900">
                      +18% subscription revenue
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-slate-500">Experiment status</div>
                    <div className="mt-0.5 text-sm font-semibold text-emerald-600">
                      Reached significance
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-slate-200 bg-white/80">
              <CardContent className="flex items-center gap-3 p-4 text-sm text-slate-700">
                <Avatar>
                  <AvatarFallback>IT</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium text-slate-900">
                    “We shipped dozens of paywall experiments without a single
                    app release. Adapty quickly became our main growth lever.”
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Ilgar Tali, Founder &amp; Chief Vision Officer at Smartist
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}

export default PaywallSection;
