import Link from "next/link";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import {
  ArrowRightIcon,
  BotIcon,
  CalendarClockIcon,
  CheckCircle2Icon,
  CircleDotIcon,
  GaugeCircleIcon,
  HeadphonesIcon,
  Layers3Icon,
  MessageSquareMoreIcon,
  PlugZapIcon,
  ShieldCheckIcon,
  SparklesIcon,
} from "lucide-react";
import { Badge } from "@workspace/ui/components/badge";
import { Button } from "@workspace/ui/components/button";
import { Card, CardContent, CardHeader, CardTitle } from "@workspace/ui/components/card";

const heroHighlights = [
  "Omnichannel inbox for web + social",
  "AI answers grounded in your product data",
  "Escalate to human agents in one click",
  "Organization-safe roles and integrations",
];

const sections = [
  { label: "Product", href: "#product" },
  { label: "Workflow", href: "#workflow" },
  { label: "Channels", href: "#channels" },
  { label: "Results", href: "#results" },
];

const supportPillars = [
  {
    title: "Live Command Center",
    description:
      "Track every conversation from first contact to resolution with clear ownership and priority views.",
    icon: Layers3Icon,
  },
  {
    title: "Grounded AI Replies",
    description:
      "Generate fast answers from your knowledge base, documents, and product catalog so replies stay reliable.",
    icon: BotIcon,
  },
  {
    title: "Secure Operations",
    description:
      "Protect customer operations with organization-scoped access, backend-only secrets, and controlled plugins.",
    icon: ShieldCheckIcon,
  },
  {
    title: "Assist + Handoff",
    description:
      "Let AI solve common requests instantly, then route complex conversations to the right teammate with context.",
    icon: HeadphonesIcon,
  },
];

const supportSteps = [
  {
    title: "Connect your channels",
    description: "Link website chat and social providers so new messages land in one support flow.",
    icon: PlugZapIcon,
  },
  {
    title: "Train your support brain",
    description: "Upload docs, FAQs, and product sheets to build the knowledge base AI uses to answer.",
    icon: SparklesIcon,
  },
  {
    title: "Automate first response",
    description: "Respond quickly with grounded AI, route low-confidence cases, and preserve full conversation context.",
    icon: MessageSquareMoreIcon,
  },
  {
    title: "Measure and optimize",
    description: "Track resolution speed, escalations, and coverage to improve quality every week.",
    icon: GaugeCircleIcon,
  },
];

const channels = ["Website Widget", "Facebook", "Knowledge Base", "Dashboard Inbox", "Voice Plugin", "Webhook Events"];

const resultStats = [
  { label: "Faster first response", value: "< 20s" },
  { label: "Conversations centralized", value: "100%" },
  { label: "Agent context per thread", value: "Full" },
  { label: "Customer channels", value: "Multi" },
];

const testimonials = [
  {
    quote:
      "We replaced scattered inboxes with one support cockpit. Our team now resolves issues without jumping between tools.",
    author: "Operations Lead",
    company: "Retail Brand",
  },
  {
    quote:
      "The knowledge-grounded assistant gives our agents a strong first draft and keeps answers consistent across shifts.",
    author: "CX Manager",
    company: "SaaS Company",
  },
  {
    quote:
      "Escalations arrive with context attached, so specialists can solve difficult cases quickly instead of re-asking basics.",
    author: "Support Director",
    company: "Ecommerce Team",
  },
];

const faqs = [
  {
    question: "Can AI Assitant support both AI and human agents?",
    answer:
      "Yes. AI handles common requests first, then routes conversations to human teammates when confidence is low or a user requests escalation.",
  },
  {
    question: "Does the assistant use our own data?",
    answer:
      "Yes. Responses are grounded on your uploaded files and catalog sources, so teams can deliver accurate and on-brand help.",
  },
  {
    question: "Is this ready for organization-level security?",
    answer:
      "Yes. The platform is built around organization scoping, protected routes, and backend-side secret handling for integrations.",
  },
];

export default async function Page() {
  const { userId, orgId } = await auth();

  if (userId && orgId) {
    redirect("/dashboard");
  }

  if (userId && !orgId) {
    const query = new URLSearchParams({ redirectUrl: "/dashboard" });
    redirect(`/org-selection?${query.toString()}`);
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-background/95 backdrop-blur-sm border-b border-border z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold text-sm">
              F
            </div>
            <div>
              <p className="font-bold text-base leading-tight">AI Assitant</p>
              <p className="text-xs text-muted-foreground leading-tight">AI Customer Support OS</p>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {sections.map((section) => (
              <a
                key={section.href}
                href={section.href}
                className="text-sm font-medium hover:text-primary transition-colors"
              >
                {section.label}
              </a>
            ))}
          </div>

          <div className="hidden sm:flex items-center gap-3">
            <Button asChild variant="ghost" size="sm" className="cursor-pointer">
              <Link href="/sign-in?redirect_url=%2Fdashboard">Log In</Link>
            </Button>
            <Button asChild size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90 cursor-pointer">
              <Link href="/sign-up?redirect_url=%2Fdashboard">Start Free</Link>
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-[1.08fr_0.92fr] gap-12 items-center">
            {/* Left */}
            <div className="space-y-8">
              <div className="inline-block px-4 py-2 bg-primary/10 border border-primary/20 rounded-full">
                <p className="text-sm font-semibold text-primary">Modern support app for high-growth teams</p>
              </div>

              <div className="space-y-5">
                <h1 className="text-5xl md:text-6xl font-bold text-foreground leading-tight">
                  One beautiful workspace for{" "}
                  <span className="bg-linear-to-r from-primary via-sky-500 to-emerald-500 bg-clip-text text-transparent">
                    AI-first customer support
                  </span>
                </h1>
                <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
                  AI Assitant helps your support team answer faster, stay consistent, and keep a human touch. Unite chat,
                  knowledge, social channels, and agent operations in a single command center designed for real-world
                  customer conversations.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 cursor-pointer gap-2">
                  <Link href="/sign-up?redirect_url=%2Fdashboard">
                    Launch Support Workspace <ArrowRightIcon className="w-4 h-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="cursor-pointer bg-transparent">
                  <Link href="/sign-in?redirect_url=%2Fdashboard">Open Dashboard</Link>
                </Button>
              </div>

              <ul className="grid sm:grid-cols-2 gap-2">
                {heroHighlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 px-3 py-2 bg-muted/50 border border-border rounded-lg text-sm"
                  >
                    <CheckCircle2Icon className="w-4 h-4 text-green-500 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="flex gap-3 sm:hidden">
                <Button asChild variant="ghost" size="sm">
                  <Link href="/sign-in?redirect_url=%2Fdashboard">Log In</Link>
                </Button>
                <Button asChild size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
                  <Link href="/sign-up?redirect_url=%2Fdashboard">Start Free</Link>
                </Button>
              </div>
            </div>

            {/* Right — Hero Cards */}
            <div className="grid gap-4">
              <Card className="border border-border bg-card shadow-sm">
                <CardHeader className="pb-2">
                  <CardTitle className="flex items-center justify-between text-base text-foreground">
                    Support command center
                    <Badge className="bg-green-500/10 text-green-600 border-green-500/20 hover:bg-green-500/20">Live</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { label: "Open chats", value: "42" },
                      { label: "AI resolved", value: "67%" },
                      { label: "Avg first reply", value: "18s" },
                    ].map((s) => (
                      <div key={s.label} className="rounded-lg border border-border bg-muted/50 px-3 py-2">
                        <p className="text-xs text-muted-foreground">{s.label}</p>
                        <p className="mt-1 text-xl font-bold text-foreground">{s.value}</p>
                      </div>
                    ))}
                  </div>
                  <div className="rounded-lg border border-primary/20 bg-primary/5 p-3">
                    <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-1">Active flow</p>
                    <p className="text-sm text-foreground">
                      AI drafted response from knowledge base, confidence high, waiting for agent confirmation.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <div className="grid grid-cols-2 gap-4">
                <Card className="border border-border bg-card">
                  <CardContent className="pt-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Knowledge coverage</p>
                    <p className="mt-2 text-3xl font-bold text-foreground">92%</p>
                    <p className="mt-1 text-xs text-muted-foreground">Content mapped to support intents</p>
                  </CardContent>
                </Card>
                <Card className="border border-border bg-card">
                  <CardContent className="pt-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Escalation sync</p>
                    <p className="mt-2 text-xl font-bold text-foreground">Real time</p>
                    <p className="mt-1 text-xs text-muted-foreground">Handovers keep full context</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {resultStats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl md:text-4xl font-bold text-primary mb-2">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Pillars */}
      <section id="product" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="mb-14">
            <p className="text-xs font-bold uppercase tracking-widest text-primary mb-2">Product Overview</p>
            <h2 className="text-4xl font-bold text-foreground mb-4">Everything your support app needs, in one flow</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {supportPillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="p-7 rounded-xl border border-border bg-card hover:border-primary/30 hover:bg-card/80 transition-all group cursor-pointer"
                >
                  <div className="w-11 h-11 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="text-base font-semibold text-foreground mb-2">{pillar.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{pillar.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Workflow */}
      <section id="workflow" className="py-20 px-4 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="mb-14">
            <p className="text-xs font-bold uppercase tracking-widest text-green-600 mb-2">Workflow</p>
            <h2 className="text-4xl font-bold text-foreground">From first message to closed ticket in 4 steps</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {supportSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={step.title} className="p-7 rounded-xl border border-border bg-card">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-muted/60 text-xs text-muted-foreground mb-4">
                    <CircleDotIcon className="w-3 h-3 text-green-500" />
                    Step {index + 1}
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-foreground mb-1">{step.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Channels */}
      <section id="channels" className="py-20 px-4">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-[1.1fr_0.9fr] gap-12 items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-amber-600 mb-2">Channels And Integrations</p>
            <h2 className="text-4xl font-bold text-foreground mb-4">Meet your customers wherever they ask for help</h2>
            <p className="text-base text-muted-foreground leading-relaxed mb-6">
              AI Assitant connects the channels your team already uses and gives every conversation the same support
              intelligence, response quality, and escalation logic.
            </p>
            <div className="flex flex-wrap gap-2">
              {channels.map((channel) => (
                <span
                  key={channel}
                  className="px-3 py-1 rounded-full border border-amber-200 bg-amber-50 text-amber-700 text-sm font-medium"
                >
                  {channel}
                </span>
              ))}
            </div>
          </div>

          <Card className="border border-border bg-card">
            <CardContent className="pt-6 space-y-4">
              <div className="rounded-lg border border-border bg-muted/40 p-4">
                <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3">Conversation timeline</p>
                <ul className="space-y-2 text-sm">
                  {[
                    { label: "Customer asks from widget", time: "00:00" },
                    { label: "AI sends grounded answer", time: "00:07" },
                    { label: "Specialist joins with context", time: "00:32" },
                    { label: "Issue resolved and logged", time: "02:14" },
                  ].map((row) => (
                    <li key={row.label} className="flex justify-between items-center border-b border-border pb-2 last:border-0 last:pb-0">
                      <span className="text-foreground">{row.label}</span>
                      <span className="text-primary font-medium">{row.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-700 leading-relaxed">
                Built for teams that care about speed and quality, not just automation volume.
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Results */}
      <section id="results" className="py-20 px-4 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="mb-14">
            <p className="text-xs font-bold uppercase tracking-widest text-primary mb-2">Outcomes</p>
            <h2 className="text-4xl font-bold text-foreground">Operational clarity your whole team can feel</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {resultStats.map((stat) => (
              <Card key={stat.label} className="border border-border bg-card">
                <CardContent className="pt-6">
                  <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2">{stat.label}</p>
                  <p className="text-4xl font-bold text-primary">{stat.value}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="mb-14">
            <p className="text-xs font-bold uppercase tracking-widest text-green-600 mb-2">Customer Voice</p>
            <h2 className="text-4xl font-bold text-foreground">How support teams describe AI Assitant</h2>
          </div>
          <div className="grid lg:grid-cols-3 gap-6">
            {testimonials.map((item) => (
              <Card key={item.author} className="border border-border bg-card">
                <CardContent className="pt-6 space-y-4">
                  <p className="text-sm text-muted-foreground leading-relaxed italic">"{item.quote}"</p>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{item.author}</p>
                    <p className="text-xs uppercase tracking-wider text-muted-foreground mt-0.5">{item.company}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="mb-14">
            <p className="text-xs font-bold uppercase tracking-widest text-amber-600 mb-2">FAQ</p>
            <h2 className="text-4xl font-bold text-foreground">Questions teams ask before launch</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {faqs.map((faq) => (
              <div key={faq.question} className="p-7 rounded-xl border border-border bg-card hover:border-primary/30 transition-all">
                <h3 className="text-base font-semibold text-foreground mb-3">{faq.question}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="bg-gradient-to-r from-primary/10 via-emerald-500/5 to-amber-500/5 border border-primary/20 rounded-2xl p-10 md:p-14 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/10 text-xs font-bold uppercase tracking-wider text-primary mb-4">
                <CalendarClockIcon className="w-3 h-3" />
                Ready To Launch
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3 leading-tight">
                Build a support experience your customers remember for the right reasons.
              </h2>
              <p className="text-base text-muted-foreground leading-relaxed">
                Start with AI Assitant and give your team one intelligent place to resolve conversations with speed,
                confidence, and care.
              </p>
            </div>
            <div className="flex flex-col gap-3 shrink-0">
              <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 cursor-pointer gap-2">
                <Link href="/sign-up?redirect_url=%2Fdashboard">
                  Create Workspace <ArrowRightIcon className="w-4 h-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="cursor-pointer bg-transparent">
                <Link href="/sign-in?redirect_url=%2Fdashboard">I Already Have Access</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/30 py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold text-sm">
                  F
                </div>
                <span className="font-bold">AI Assitant</span>
              </div>
              <p className="text-sm text-muted-foreground">AI Customer Support OS for high-growth teams.</p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#product" className="hover:text-primary transition-colors">Features</a></li>
                <li><a href="#workflow" className="hover:text-primary transition-colors">Workflow</a></li>
                <li><a href="#channels" className="hover:text-primary transition-colors">Channels</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">About</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Careers</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Terms</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Security</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between">
            <p className="text-sm text-muted-foreground">© 2026 AI Assitant. All rights reserved.</p>
            <div className="flex gap-4 mt-4 md:mt-0">
              <a href="#" className="text-muted-foreground hover:text-primary text-sm transition-colors">Twitter</a>
              <a href="#" className="text-muted-foreground hover:text-primary text-sm transition-colors">LinkedIn</a>
              <a href="#" className="text-muted-foreground hover:text-primary text-sm transition-colors">GitHub</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}