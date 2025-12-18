import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface Testimonial {
  name: string;
  role: string;
  company: string;
  quote: string;
}

const testimonials: Testimonial[] = [
  {
    name: "Cem Ortabas",
    role: "Co-founder & CEO",
    company: "HubX",
    quote:
      "Migrating off RevenueCat wasn't an easy decision, but Adapty proved to be the right partner as we grew. Their support team guided us through every step.",
  },
  {
    name: "Chris Bick",
    role: "Founder & CEO",
    company: "Bickster",
    quote:
      "Adapty keeps shipping features that actually move the needle. Analytics, experiments and integrations all live in one place and help us grow faster.",
  },
  {
    name: "Yalçın Özdemir",
    role: "Founder & CEO",
    company: "AppNation",
    quote:
      "Adapty's paywall A/B testing became a core part of our monetization stack. We can iterate on pricing, design and copy without waiting for app releases.",
  },
  {
    name: "Roi Mulia",
    role: "Founder & CEO",
    company: "SocialKit",
    quote:
      "With Adapty we tested hundreds of paywalls in a few months and doubled our subscription revenue. I didn't expect one tool to have such an impact.",
  },
];

export function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 9000);

    return () => window.clearInterval(id);
  }, []);

  const active = testimonials[activeIndex];

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <section className="bg-[rgb(248,244,242)] py-16 text-slate-900 md:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Developers from all kinds of apps move to Adapty
            </h2>
            <p className="mt-4 text-sm text-slate-700 md:text-base">
              From indie tools to top-charting consumer apps, teams switch to
              Adapty to unlock serious subscription growth.
            </p>
          </div>
          <Badge className="self-start bg-slate-900 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-50 md:self-auto">
            15,000+ apps trust Adapty
          </Badge>
        </div>

        <div className="relative mt-10">
          <Card className="border-slate-200 bg-white shadow-lg shadow-slate-900/5">
            <CardHeader className="flex flex-row items-center gap-3 pb-3">
              <Avatar>
                <AvatarFallback>{active.name.slice(0, 2)}</AvatarFallback>
              </Avatar>
              <div>
                <CardTitle className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                  {active.name}
                  <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.16em] text-slate-500">
                    {active.company}
                  </span>
                </CardTitle>
                <p className="text-xs text-slate-500">{active.role}</p>
              </div>
              <Quote
                className="ml-auto h-5 w-5 text-slate-300"
                aria-hidden="true"
              />
            </CardHeader>
            <CardContent className="pt-0 text-sm text-slate-800">
              {active.quote}
            </CardContent>
          </Card>

          <div className="mt-4 flex items-center justify-between gap-4 text-xs text-slate-500">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handlePrev}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm hover:bg-slate-50"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm hover:bg-slate-50"
                aria-label="Next testimonial"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <span>
                {activeIndex + 1} of {testimonials.length}
              </span>
            </div>

            <div className="flex items-center gap-2">
              {testimonials.map((item, index) => (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className={`h-1.5 w-6 rounded-full transition-colors ${
                    index === activeIndex ? "bg-slate-900" : "bg-slate-300"
                  }`}
                  aria-label={`Show testimonial from ${item.name}`}
                  aria-pressed={index === activeIndex}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
