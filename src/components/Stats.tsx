import { useEffect, useState } from "react";

import { Card, CardContent } from "@/components/ui/card";

interface StatProps {
  label: string;
  prefix?: string;
  suffix?: string;
  target: number;
  decimals?: number;
}

function useCountUp(target: number, duration = 2200) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    let frameId: number;
    const start = performance.now();

    const step = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      setValue(target * progress);
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);

    return () => cancelAnimationFrame(frameId);
  }, [target, duration]);

  return value;
}

function Stat({ label, prefix, suffix, target, decimals = 1 }: StatProps) {
  const value = useCountUp(target);
  const formatted = value.toFixed(decimals);

  return (
    <Card className="border-white/10 bg-slate-900/60">
      <CardContent className="space-y-2 p-5">
        <div className="text-xs font-medium uppercase tracking-[0.18em] text-slate-400">
          {label}
        </div>
        <div className="text-2xl font-semibold tracking-tight text-slate-50 md:text-3xl">
          {prefix}
          {formatted}
          {suffix}
        </div>
      </CardContent>
    </Card>
  );
}

export function Stats() {
  return (
    <section className="bg-gradient-to-b from-slate-950 via-slate-950 to-slate-950 py-16 text-slate-50 md:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl text-balance text-center">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl md:text-4xl">
            Adapty processes subscription revenue with the industry's highest
            SLA Rate
          </h2>
          <p className="mt-4 text-sm text-slate-300 md:text-base">
            Handle tens of millions of users and billions of events per month
            with a battle-tested subscription backend.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:mt-14 md:grid-cols-2 lg:grid-cols-4">
          <Stat
            label="Tracked revenue"
            prefix="$"
            suffix="B tracked revenue"
            target={2.4}
          />
          <Stat
            label="Historical uptime"
            suffix="% historical uptime"
            target={99.99}
            decimals={2}
          />
          <Stat label="Users served" suffix="B users served" target={1.1} />
          <Stat label="API calls" suffix="B API calls / month" target={3.2} />
        </div>
      </div>
    </section>
  );
}

export default Stats;
