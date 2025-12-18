import { Award } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const awards = [
  "Best Results",
  "High Performer",
  "Best Usability",
  "Best Relationship",
  "Most Implementable",
];

export function Awards() {
  return (
    <section className="bg-[rgb(248,244,242)] py-16 text-slate-900 md:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl text-balance text-center">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Trusted for usability and customer service
          </h2>
          <p className="mt-3 text-sm text-slate-700 md:text-base">
            Based on 500+ reviews from product teams and app founders.
          </p>
          <Badge className="mt-4 bg-slate-900 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-50">
            G2 Winter 2025
          </Badge>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {awards.map((title) => (
            <Card
              key={title}
              className="border-slate-200 bg-white/90 shadow-sm shadow-slate-900/5"
            >
              <CardContent className="flex flex-col items-center gap-3 p-5 text-sm text-slate-800">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-slate-50">
                  <Award className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="text-center font-semibold">{title}</div>
                <div className="text-[11px] uppercase tracking-[0.16em] text-slate-500">
                  G2 • Subscription management
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Awards;
