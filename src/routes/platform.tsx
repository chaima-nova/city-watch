import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { GhostButton, PrimaryButton } from "@/components/eco/ui";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/platform")({
  head: () => seo("Platform Vision", "Why EcoGuardian AI: a shared City Memory, cross-system discovery, intervention simulation, and municipal AI co-pilots."),
  component: Platform,
});

const PILLARS = [
  { title: "Unified City Memory", body: "Fragmented departmental data brought into one spatial-temporal record of the city." },
  { title: "Cross-system discovery", body: "Unusual changes surfaced across mobility, infrastructure, and environment — with evidence and uncertainty." },
  { title: "Evidence-backed action", body: "Interventions simulated before implementation and audited afterwards." },
] as const;

function Platform() {
  return (
    <div className="mx-auto max-w-4xl space-y-10 py-10">
      <div>
        <div className="label-mono text-eco">Why EcoGuardian</div>
        <h1 className="mt-4 font-display text-4xl font-semibold sm:text-5xl">The intelligence layer that helps every city <span className="text-gradient">understand itself.</span></h1>
        <p className="mt-5 max-w-2xl text-muted-foreground">One city. Its own data. Continuous discovery. We are building this future, pilot by pilot.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {PILLARS.map((p) => <div key={p.title} className="glass rounded-xl p-6"><h2 className="font-display text-lg font-semibold">{p.title}</h2><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.body}</p></div>)}
      </div>
      <div className="flex flex-col gap-3 sm:flex-row">
        <PrimaryButton to="/contact">Book a Demo <ArrowRight className="h-4 w-4" /></PrimaryButton>
        <GhostButton to="/watch">Enter City Watch</GhostButton>
      </div>
    </div>
  );
}
