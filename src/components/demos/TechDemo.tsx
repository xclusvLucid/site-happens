import { useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';

type WorkflowTab = 'Sync' | 'Observe' | 'Alert';

const WORKFLOW_CONTENT: Record<
  WorkflowTab,
  { heading: string; copy: string; snippet: string }
> = {
  Sync: {
    heading: 'Zero-drift event pipelines across regions.',
    copy: 'Connect databases, webhooks, and message brokers through one typed routing schema with automatic retry policies.',
    snippet: `route("orders.paid")
  .to("warehouse.eu-west")
  .to("analytics.clickhouse")
  .retry({ max: 4, backoff: "exp" });`,
  },
  Observe: {
    heading: 'Every payload traced end to end.',
    copy: 'Inspect latency percentiles, schema changes, and failed deliveries in real time without instrumenting custom log scrapers.',
    snippet: `trace.query({
  stream: "orders.paid",
  window: "15m",
  groupBy: ["destination", "status"]
});`,
  },
  Alert: {
    heading: 'Actionable alerts before downstream queues back up.',
    copy: 'Define threshold policies once and route escalations directly to Slack, PagerDuty, or signed webhook endpoints.',
    snippet: `policy("queue-lag")
  .when("p95_ms > 850")
  .for("2m")
  .notify(["#platform-oncall"]);`,
  },
};

export function TechDemo() {
  const [tab, setTab] = useState<WorkflowTab>('Sync');
  const [annual, setAnnual] = useState(true);
  const [eventsMillion, setEventsMillion] = useState(5);

  const proPrice = Math.round((annual ? 49 : 62) + (eventsMillion - 1) * (annual ? 12 : 15));
  const scalePrice = Math.round((annual ? 189 : 229) + (eventsMillion - 1) * (annual ? 20 : 25));

  return (
    <div className="min-h-full bg-[#0B1220] text-[#F1F5F9] font-[family-name:var(--font-body)]">
      {/* Header */}
      <header className="border-b border-[#1E293B] px-6 sm:px-10 py-4 flex items-center justify-between gap-4">
        <span className="font-[family-name:var(--font-display)] text-lg font-bold tracking-tight text-white">
          Relaystack
        </span>
        <nav className="hidden sm:flex items-center gap-6 text-[13px] text-[#94A3B8]">
          <a href="#relay-workflows" className="hover:text-white transition-colors">
            Workflows
          </a>
          <a href="#relay-pricing" className="hover:text-white transition-colors">
            Pricing
          </a>
        </nav>
        <a
          href="#relay-pricing"
          className="bg-[#3B82F6] px-4 py-2 text-[13px] font-medium text-white hover:bg-[#2563EB] transition-colors whitespace-nowrap"
        >
          Estimate Plan
        </a>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 sm:px-10 py-14 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 space-y-6">
          <p className="font-[family-name:var(--font-mono-tech)] text-[12px] uppercase tracking-[0.14em] text-[#60A5FA]">
            Event Routing Infrastructure
          </p>
          <h1 className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl font-bold tracking-tight leading-[1.08] text-white">
            Move operational events cleanly between every system you run.
          </h1>
          <p className="max-w-xl text-[16px] leading-relaxed text-[#94A3B8]">
            Relaystack replaces brittle cron jobs and glue scripts with declarative, observable
            routing designed for lean engineering teams.
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <a
              href="#relay-workflows"
              className="inline-flex items-center gap-2 bg-[#3B82F6] px-5 py-3 text-[13.5px] font-medium text-white hover:bg-[#2563EB] transition-colors"
            >
              Inspect Workflows
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="#relay-pricing"
              className="border border-[#2B3B55] bg-[#121C30] px-5 py-3 text-[13.5px] font-medium text-[#E2E8F0] hover:border-[#60A5FA] transition-colors"
            >
              Calculate Cost
            </a>
          </div>
        </div>

        {/* Code Preview Panel */}
        <div className="lg:col-span-5 border border-[#1E293B] bg-[#121C30]">
          <div className="border-b border-[#1E293B] px-4 py-2.5 flex items-center justify-between text-[12px] text-[#94A3B8] font-[family-name:var(--font-mono-tech)]">
            <span>pipeline.ts</span>
            <span className="text-[#60A5FA]">Concept preview</span>
          </div>
          <pre className="p-5 text-[12.5px] leading-relaxed font-[family-name:var(--font-mono-tech)] text-[#E2E8F0] overflow-x-auto">
            <code>{WORKFLOW_CONTENT[tab].snippet}</code>
          </pre>
        </div>
      </section>

      {/* Workflow Tabs */}
      <section id="relay-workflows" className="bg-[#0F172A] border-y border-[#1E293B] py-16">
        <div className="mx-auto max-w-5xl px-6 sm:px-10">
          <div className="flex flex-wrap gap-2 mb-8">
            {(['Sync', 'Observe', 'Alert'] as WorkflowTab[]).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setTab(item)}
                className={`px-4 py-2 text-[13px] font-medium transition-colors cursor-pointer ${
                  tab === item
                    ? 'bg-[#3B82F6] text-white'
                    : 'bg-[#121C30] text-[#94A3B8] border border-[#1E293B] hover:text-white'
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            <div className="space-y-3">
              <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-semibold text-white">
                {WORKFLOW_CONTENT[tab].heading}
              </h2>
              <p className="text-[15px] leading-relaxed text-[#94A3B8]">
                {WORKFLOW_CONTENT[tab].copy}
              </p>
            </div>
            <div className="border border-[#1E293B] bg-[#0B1220] p-5 font-[family-name:var(--font-mono-tech)] text-[12.5px] text-[#CBD5E1] overflow-x-auto">
              <pre>{WORKFLOW_CONTENT[tab].snippet}</pre>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Pricing Estimator */}
      <section id="relay-pricing" className="mx-auto max-w-5xl px-6 sm:px-10 py-16 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div>
            <p className="font-[family-name:var(--font-mono-tech)] text-[12px] uppercase tracking-[0.14em] text-[#60A5FA]">
              Transparent Scaling
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold text-white">
              Plan Estimator
            </h2>
          </div>

          <div className="inline-flex border border-[#1E293B] bg-[#121C30] p-1">
            <button
              type="button"
              onClick={() => setAnnual(false)}
              className={`px-3.5 py-1.5 text-[12.5px] font-medium cursor-pointer ${
                !annual ? 'bg-[#3B82F6] text-white' : 'text-[#94A3B8]'
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setAnnual(true)}
              className={`px-3.5 py-1.5 text-[12.5px] font-medium cursor-pointer ${
                annual ? 'bg-[#3B82F6] text-white' : 'text-[#94A3B8]'
              }`}
            >
              Annual (Save 20%)
            </button>
          </div>
        </div>

        <div className="border border-[#1E293B] bg-[#121C30] p-6 mb-8">
          <div className="flex items-center justify-between text-[13.5px] mb-3">
            <label htmlFor="relay-volume" className="text-[#CBD5E1]">
              Monthly routed events
            </label>
            <span className="font-[family-name:var(--font-mono-tech)] font-medium text-white tabular-nums">
              {eventsMillion}M events / mo
            </span>
          </div>
          <input
            id="relay-volume"
            type="range"
            min={1}
            max={25}
            value={eventsMillion}
            onChange={(e) => setEventsMillion(Number(e.target.value))}
            className="w-full accent-[#3B82F6] cursor-pointer"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="border border-[#1E293B] bg-[#121C30] p-7 space-y-5">
            <div>
              <h3 className="text-lg font-semibold text-white">Team</h3>
              <p className="text-[13.5px] text-[#94A3B8] mt-1">
                For growing products with shared event pipelines.
              </p>
            </div>
            <p className="font-[family-name:var(--font-display)] text-4xl font-bold text-white tabular-nums">
              ${proPrice}
              <span className="text-[14px] font-normal text-[#94A3B8]"> / mo</span>
            </p>
            <ul className="space-y-2.5 text-[13.5px] text-[#CBD5E1]">
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-[#60A5FA]" />
                <span>Up to {eventsMillion}M routed events monthly</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-[#60A5FA]" />
                <span>30-day payload replay retention</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-[#60A5FA]" />
                <span>Webhook &amp; Slack alerting</span>
              </li>
            </ul>
          </div>

          <div className="border border-[#3B82F6] bg-[#121C30] p-7 space-y-5">
            <div>
              <h3 className="text-lg font-semibold text-white">Scale</h3>
              <p className="text-[13.5px] text-[#94A3B8] mt-1">
                For multi-region reliability and dedicated throughput.
              </p>
            </div>
            <p className="font-[family-name:var(--font-display)] text-4xl font-bold text-white tabular-nums">
              ${scalePrice}
              <span className="text-[14px] font-normal text-[#94A3B8]"> / mo</span>
            </p>
            <ul className="space-y-2.5 text-[13.5px] text-[#CBD5E1]">
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-[#60A5FA]" />
                <span>Priority routing queues &amp; regional failover</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-[#60A5FA]" />
                <span>90-day archive &amp; schema validation rules</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-[#60A5FA]" />
                <span>Role-based team access controls</span>
              </li>
            </ul>
          </div>
        </div>
        <p className="mt-6 text-[12px] text-[#64748B]">
          Illustrative concept pricing only — Relaystack is a fictional demonstration.
        </p>
      </section>
    </div>
  );
}
