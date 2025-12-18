import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const platforms = [
  "Swift SDK",
  "Kotlin SDK",
  "React Native SDK",
  "Unity SDK",
  "Flutter SDK",
  "Capacitor SDK",
  "Kotlin Multiplatform (KMP)",
  "FlutterFlow",
  "Web API",
  "Stripe",
];

export function PlatformCards() {
  return (
    <section className="bg-slate-950 py-16 text-slate-50 md:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl text-balance text-center">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Get the SDK for your platform
          </h2>
          <p className="mt-4 text-sm text-slate-300 md:text-base">
            Use Adapty across native, cross-platform and web stacks with
            first-class SDKs and APIs.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {platforms.map((name) => (
            <Card
              key={name}
              className="border-white/10 bg-slate-900/60 transition-transform hover:-translate-y-1 hover:bg-slate-900/80"
            >
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-semibold text-slate-50">
                  {name}
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0 text-xs text-slate-400">
                Ready-made SDK, examples and production-ready docs.
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

export default PlatformCards;
