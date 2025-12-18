import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const cards = [
  {
    title: "For developers",
    subtitle:
      "Ship subscription infrastructure without months of backend work.",
    imageLabel: "SDK install",
    features: [
      "Subscriptions SDK",
      "Refund Saver",
      "Remote config",
      "Fallback paywalls",
    ],
  },
  {
    title: "For app owners",
    subtitle: "Understand every dollar of subscription revenue in real time.",
    imageLabel: "Charts",
    features: [
      "Revenue analytics",
      "LTV analytics",
      "AI LTV & revenue predictions",
    ],
  },
  {
    title: "For marketers",
    subtitle:
      "Run pricing, creatives and funnels without waiting for releases.",
    imageLabel: "Paywalls",
    features: ["A/B testing", "No-code Builder", "Localizations", "Targeting"],
  },
];

export function HelpTeam() {
  return (
    <section
      className="bg-slate-950 py-16 text-slate-50 md:py-24 lg:py-32"
      aria-labelledby="help-team-title"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl text-balance text-center">
          <h2
            id="help-team-title"
            className="text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl"
          >
            Help your team run the mobile subscription business. Faster and
            cheaper.
          </h2>
          <p className="mt-4 text-base text-slate-300 md:text-lg">
            Adapty connects developers, marketers and product managers around a
            single subscription source of truth.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:mt-14 md:grid-cols-3">
          {cards.map((card) => (
            <Card
              key={card.title}
              className="flex flex-col border-white/10 bg-slate-900/60 shadow-[0_0_0_1px_rgba(15,23,42,1)] transition-transform hover:-translate-y-1 hover:bg-slate-900/80"
            >
              <CardHeader>
                <div className="mb-4 h-32 w-full overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-violet-500/30 via-fuchsia-500/20 to-emerald-400/30">
                  <div className="flex h-full items-center justify-center bg-[radial-gradient(circle_at_10%_0,_rgba(15,23,42,0.85),_transparent_60%),_radial-gradient(circle_at_90%_100%,_rgba(15,23,42,0.9),_transparent_60%)] text-xs font-medium uppercase tracking-[0.18em] text-slate-200">
                    {card.imageLabel}
                  </div>
                </div>
                <CardTitle>{card.title}</CardTitle>
                <p className="mt-1 text-sm text-slate-400">{card.subtitle}</p>
              </CardHeader>
              <CardContent className="mt-auto space-y-2 text-sm text-slate-200">
                {card.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
                    <span>{feature}</span>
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

export default HelpTeam;
