import { KpiRow } from '../data/demoScenarios';

interface KpiSummaryProps {
  kpis: KpiRow[];
  scenarioKey: string;
}

export function KpiSummary({ kpis, scenarioKey }: KpiSummaryProps) {
  return (
    <section
      id="performance-kpis"
      key={scenarioKey}
      className="animate-dashboard-flash bg-white border border-stone-200 rounded-2xl p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
        <h2 className="text-base font-bold text-stone-900 tracking-tight">
          KPIs Tracked
        </h2>
        <span className="text-xs text-stone-500">
          Automated conversation telemetry
        </span>
      </div>

      <div className="divide-y divide-stone-100 border-t border-stone-100">
        {kpis.map((kpi) => (
          <div
            key={kpi.label}
            className="py-2.5 flex items-center justify-between gap-4 text-sm"
          >
            <div className="min-w-0">
              <span className="font-medium text-stone-800">{kpi.label}</span>
              <span className="hidden sm:inline text-stone-400 mx-2" aria-hidden="true">
                ·
              </span>
              <span className="block sm:inline text-xs text-stone-500">
                {kpi.note}
              </span>
            </div>
            <span className="font-mono font-bold tabular-nums text-amber-900 shrink-0">
              {kpi.value}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
