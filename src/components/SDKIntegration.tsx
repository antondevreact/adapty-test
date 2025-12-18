import { Code2, Github } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const snippets: Record<string, string> = {
  swift: `import Adapty

Adapty.activate("YOUR_PUBLIC_SDK_KEY")

Adapty.getPaywall("onboarding_paywall") { paywall in
    // present native or Adapty paywall
}

Adapty.makePurchase(product: product) { profile in
    // handle access
}`,
  kotlin: `Adapty.activate(context, "YOUR_PUBLIC_SDK_KEY")

Adapty.getPaywall("onboarding_paywall") { paywall ->
    // show paywall
}

Adapty.makePurchase(product) { profile ->
    // unlock content
}`,
  rn: `import { Adapty } from "react-native-adapty"

Adapty.activate("YOUR_PUBLIC_SDK_KEY")

const paywall = await Adapty.getPaywall({ placementId: "onboarding_paywall" })
// render paywall
`,
  flutter: `import 'package:adapty_flutter/adapty_flutter.dart';

await Adapty().activate("YOUR_PUBLIC_SDK_KEY");

final paywall = await Adapty().getPaywall("onboarding_paywall");
// show paywall UI`,
  unity: `Adapty.Activate("YOUR_PUBLIC_SDK_KEY");

Adapty.GetPaywall("onboarding_paywall", paywall => {
    // show paywall
});

Adapty.MakePurchase(product, profile => {
    // grant access
});`,
};

interface CodeBlockProps {
  language: string;
  snippetKey: keyof typeof snippets;
}

function CodeBlock({ language, snippetKey }: CodeBlockProps) {
  return (
    <div className="relative h-full rounded-2xl border border-white/10 bg-slate-950/80 p-4 text-xs text-slate-200">
      <div className="mb-3 flex items-center justify-between text-[11px] text-slate-400">
        <span className="inline-flex items-center gap-1 rounded-full bg-slate-900/80 px-2 py-0.5">
          <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="uppercase tracking-[0.16em] text-slate-200">
            {language}
          </span>
        </span>
        <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-medium text-emerald-300">
          &lt;10 lines to integrate
        </span>
      </div>
      <pre className="h-[220px] overflow-auto rounded-xl bg-gradient-to-b from-slate-900/90 to-slate-950/95 p-3 font-mono text-[11px] leading-relaxed text-slate-200">
        <code>{snippets[snippetKey]}</code>
      </pre>
    </div>
  );
}

export function SDKIntegration() {
  return (
    <section
      className="bg-slate-950 py-16 text-slate-50 md:py-24 lg:py-32"
      aria-labelledby="sdk-integration-title"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-center">
          <div>
            <h2
              id="sdk-integration-title"
              className="text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl"
            >
              Integrate in-app purchases with a few lines of code
            </h2>
            <p className="mt-4 max-w-xl text-base text-slate-300 md:text-lg">
              Integrate IAPs within a few hours without server coding. Adapty
              handles receipt validation, subscription status and edge cases, so
              your team can focus on the product.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Button className="bg-gradient-to-r from-violet-500 via-fuchsia-500 to-rose-500 text-sm font-semibold uppercase tracking-wide text-white shadow-lg shadow-fuchsia-500/40 hover:from-violet-400 hover:to-rose-400">
                Make subscriptions easy
              </Button>
              <Badge
                variant="outline"
                className="inline-flex items-center gap-1 border-white/20 bg-white/5 text-[11px] uppercase tracking-[0.18em] text-slate-200"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                100% Open Source
              </Badge>
            </div>

            <div className="mt-8 max-w-md">
              <Card className="border-white/10 bg-slate-900/60">
                <CardHeader className="flex flex-row items-center gap-3 pb-3">
                  <Avatar>
                    <AvatarImage
                      src="https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=80"
                      alt="Magnus Olafsson"
                    />
                    <AvatarFallback>MO</AvatarFallback>
                  </Avatar>
                  <div>
                    <CardTitle className="text-sm font-semibold">
                      Magnus Olafsson
                    </CardTitle>
                    <p className="text-xs text-slate-400">CTO at Smitten</p>
                  </div>
                </CardHeader>
                <CardContent className="pt-0 text-sm text-slate-300">
                  “We integrated Adapty SDK in a weekend and never looked back.
                  All edge cases with receipts and upgrades are handled for us.”
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="space-y-4">
            <Tabs defaultValue="swift" className="w-full">
              <TabsList className="flex flex-wrap gap-1 bg-slate-900/80">
                <TabsTrigger value="swift">Swift</TabsTrigger>
                <TabsTrigger value="kotlin">Kotlin</TabsTrigger>
                <TabsTrigger value="rn">React Native</TabsTrigger>
                <TabsTrigger value="flutter">Flutter</TabsTrigger>
                <TabsTrigger value="unity">Unity</TabsTrigger>
              </TabsList>

              <TabsContent value="swift">
                <CodeBlock language="Swift" snippetKey="swift" />
              </TabsContent>
              <TabsContent value="kotlin">
                <CodeBlock language="Kotlin" snippetKey="kotlin" />
              </TabsContent>
              <TabsContent value="rn">
                <CodeBlock language="React Native" snippetKey="rn" />
              </TabsContent>
              <TabsContent value="flutter">
                <CodeBlock language="Flutter" snippetKey="flutter" />
              </TabsContent>
              <TabsContent value="unity">
                <CodeBlock language="Unity" snippetKey="unity" />
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </section>
  );
}

export default SDKIntegration;
