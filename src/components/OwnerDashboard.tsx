import { AlertTriangle, CheckCircle2, Clock, TrendingUp } from 'lucide-react';
import { DashboardStat, StatTone } from '../data/demoScenarios';

interface OwnerDashboardProps {
  scenarioLabel: string;
  stats: DashboardStat[];
  flashKey: string;
}

function ToneIcon({ tone }: { tone: StatTone }) {
  switch (tone) {
    case 'urgent':
      return <AlertTriangle className="w-3.5 h-3.5 text-red-600 shrink-0" aria-hidden="true" />;
    case 'warning':
      return <Clock className="w-3.5 h-3.5 text-amber-600 shrink-0" aria-hidden="true" />;
    case 'positive':
      return <TrendingUp className="w-3.5 h-3.5 text-emerald-700 shrink-0" aria-hidden="true" />;
    default:
      return <CheckCircle2 className="w-3.5 h-3.5 text-stone-500 shrink-0" aria-hidden="true" />;
  }
}

function toneTextClass(tone: StatTone): string {
  switch (tone) {
    case 'urgent':
      return 'text-red-700';
    case 'warning':
      return 'text-amber-700';
    case 'positive':
      return 'text-emerald-700';
    default:
      return 'text-stone-600';
  }
}

export function OwnerDashboard({ scenarioLabel, stats, flashKey }: OwnerDashboardProps) {
  return (
    <section
      id="owner-metrics"
      key={flashKey}
      className="animate-dashboard-flash bg-white border border-stone-200 rounded-2xl p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
        <h2 className="text-base font-bold text-stone-900 tracking-tight">
          Owner Dashboard
        </h2>
        <div className="flex items-center gap-2 text-xs text-stone-500">
          <span>Live Snapshot</span>
          <span aria-hidden="true">·</span>
          <span className="font-medium text-stone-700">{scenarioLabel}</span>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-px bg-stone-200 border border-stone-200 rounded-xl overflow-hidden">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white p-4 flex flex-col justify-between gap-2">
            <span className="text-xs font-medium text-stone-500">{stat.label}</span>
            <div
              className={`font-display font-bold tracking-tight text-stone-900 ${
                stat.isTextValue
                  ? 'text-lg sm:text-xl leading-snug'
                  : 'text-2xl tabular-nums'
              }`}
            >
              {stat.value}
            </div>
            <div className={`flex items-center gap-1.5 text-xs font-medium ${toneTextClass(stat.tone)}`}>
              <ToneIcon tone={stat.tone} />
              <span>{stat.sub}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
