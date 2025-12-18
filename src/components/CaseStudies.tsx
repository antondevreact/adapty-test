import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface CaseStudy {
  app: string;
  label: string;
  category: string;
  metric: string;
  summary: string;
}

const cases: CaseStudy[] = [
  {
    app: "Productivity App",
    label: "Productivity app",
    category: "Productivity",
    metric: "+50% in total revenue",
    summary: "How pricing tests unlocked app's potential",
  },
  {
    app: "Text on Pic",
    label: "Text on Pic",
    category: "Photo & Video",
    metric: "Over 30% MRR growth",
    summary: "How to boost revenue with the right experiments",
  },
  {
    app: "Secret app",
    label: "Secret app",
    category: "Travel",
    metric: "+102% ARPU growth",
    summary: "New onboarding and pricing strategy doubled revenue per user",
  },
  {
    app: "Going Merry",
    label: "Going Merry",
    category: "App publisher",
    metric: "5x MRR growth",
    summary: "How to scale subscription revenue with Paywall Builder",
  },
  {
    app: "Shmoody",
    label: "Shmoody",
    category: "Mental health",
    metric: "ARR scaled from $0 to $2M",
    summary: "How to grow from a free app to $2M ARR with Adapty",
  },
  {
    app: "Lively",
    label: "Lively",
    category: "Health & Fitness",
    metric: "Refund rate dropped by 83%",
    summary: "Saved 82% of potentially lost revenue",
  },
  {
    app: "Glam AI",
    label: "Glam AI",
    category: "Makeup & Beauty",
    metric: "ROAS from Adapty 108%",
    summary: "How to scale to $1.2M ARR in 3 months",
  },
  {
    app: "Pepapp",
    label: "Pepapp",
    category: "Health & Fitness",
    metric: "400% ROI on Adapty",
    summary: "How to make Adapty free with Refund Saver",
  },
  {
    app: "Fotorama",
    label: "Fotorama",
    category: "Photo & Video",
    metric: "Refund rate dropped 40%",
    summary: "How to decrease the refund rate with Adapty",
  },
];

export function CaseStudies() {
  return (
    <section className="bg-[rgb(248,244,242)] py-16 text-slate-900 md:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Read the real cases of our customers
            </h2>
            <p className="mt-3 max-w-xl text-sm text-slate-700 md:text-base">
              Explore how different apps use Adapty to grow subscription
              revenue, cut refunds and scale globally.
            </p>
          </div>
          <Button
            variant="outline"
            className="self-start border-slate-300 bg-white text-xs font-semibold uppercase tracking-[0.18em] text-slate-900 hover:bg-slate-50 md:self-auto"
          >
            Read all cases
            <ArrowRight className="ml-1.5 h-3.5 w-3.5" aria-hidden="true" />
          </Button>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cases.map((item) => (
            <Card
              key={item.app}
              className="h-full border-slate-200 bg-white shadow-sm shadow-slate-900/5"
            >
              <CardContent className="flex h-full flex-col gap-3 p-4 text-sm text-slate-800">
                <div>
                  <div className="text-xs font-medium uppercase tracking-[0.18em] text-slate-500">
                    {item.category}
                  </div>
                  <div className="mt-1 text-base font-semibold text-slate-900">
                    {item.app}
                  </div>
                  <div className="text-xs text-slate-500">{item.label}</div>
                </div>
                <div className="mt-1 text-sm font-semibold text-slate-900">
                  {item.metric}
                </div>
                <p className="text-xs text-slate-600">{item.summary}</p>
                <button
                  type="button"
                  className="mt-auto inline-flex items-center text-xs font-semibold text-violet-600 hover:text-violet-700"
                >
                  Read more
                  <ArrowRight className="ml-1 h-3 w-3" aria-hidden="true" />
                </button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CaseStudies;
