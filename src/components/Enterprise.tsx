import { ShieldCheck, Signal, Smile } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const items = [
  {
    icon: ShieldCheck,
    title: "Secure",
    points: [
      "SOC 2 compliant",
      "Encryption in transit & at rest",
      "24/7 fraud monitoring",
    ],
  },
  {
    icon: Signal,
    title: "Reliable",
    points: [
      "99.99% SLA",
      "$500M+ in subscription revenue processed yearly",
      "Battle-tested at scale",
    ],
  },
  {
    icon: Smile,
    title: "Responsive",
    points: [
      "Dedicated Customer Success Manager",
      "Slack channel with the team",
      "Live chat and priority support",
    ],
  },
];

export function Enterprise() {
  return (
    <section className="bg-slate-950 py-16 text-slate-50 md:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl text-balance text-center">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
            Enterprise-grade platform
          </h2>
          <p className="mt-4 text-sm text-slate-300 md:text-base">
            Adapty powers subscription infrastructure for apps with millions of
            users. Security, reliability and support are built into the core of
            the platform.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {items.map((item) => (
            <Card
              key={item.title}
              className="border-white/10 bg-slate-900/70 shadow-[0_0_0_1px_rgba(15,23,42,1)]"
            >
              <CardHeader className="flex flex-row items-center gap-3 pb-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-800 text-slate-50">
                  <item.icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <CardTitle className="text-base font-semibold">
                  {item.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 pt-0 text-sm text-slate-300">
                {item.points.map((point) => (
                  <div key={point} className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-violet-400" />
                    <span>{point}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Enterprise;
