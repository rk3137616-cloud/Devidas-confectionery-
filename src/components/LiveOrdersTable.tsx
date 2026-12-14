import { useMemo, useState } from 'react';
import {
  AlertOctagon,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  CircleDot,
  Clock,
  Flame,
  Search,
  Sparkles,
} from 'lucide-react';
import { OrderRecord, OrderStatusKind } from '../data/demoScenarios';

interface LiveOrdersTableProps {
  orders: OrderRecord[];
  scenarioKey: string;
}

type FilterTab = 'all' | 'urgent' | 'active' | 'ready';

function StatusIndicator({
  kind,
  label,
}: {
  kind: OrderStatusKind;
  label: string;
}) {
  switch (kind) {
    case 'urgent':
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-700 whitespace-nowrap">
          <AlertOctagon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{label}</span>
        </span>
      );
    case 'priority':
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-orange-700 whitespace-nowrap">
          <Flame className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{label}</span>
        </span>
      );
    case 'ready':
    case 'done':
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 whitespace-nowrap">
          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{label}</span>
        </span>
      );
    case 'new':
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 whitespace-nowrap">
          <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{label}</span>
        </span>
      );
    case 'kitchen':
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 whitespace-nowrap">
          <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{label}</span>
        </span>
      );
    default:
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 whitespace-nowrap">
          <CircleDot className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{label}</span>
        </span>
      );
  }
}

export function LiveOrdersTable({ orders, scenarioKey }: LiveOrdersTableProps) {
  const [filter, setFilter] = useState<FilterTab>('all');
  const [query, setQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filteredOrders = useMemo(() => {
    const q = query.trim().toLowerCase();
    return orders.filter((order) => {
      if (filter === 'urgent' && order.statusKind !== 'urgent' && order.statusKind !== 'priority') {
        return false;
      }
      if (
        filter === 'active' &&
        order.statusKind !== 'new' &&
        order.statusKind !== 'pending' &&
        order.statusKind !== 'kitchen'
      ) {
        return false;
      }
      if (filter === 'ready' && order.statusKind !== 'ready' && order.statusKind !== 'done') {
        return false;
      }
      if (!q) return true;
      return (
        order.id.toLowerCase().includes(q) ||
        order.item.toLowerCase().includes(q) ||
        order.customer.toLowerCase().includes(q)
      );
    });
  }, [orders, filter, query]);

  const filterTabs: { id: FilterTab; label: string }[] = [
    { id: 'all', label: 'All' },
    { id: 'urgent', label: 'Priority' },
    { id: 'active', label: 'In Progress' },
    { id: 'ready', label: 'Ready' },
  ];

  return (
    <section
      id="live-orders"
      key={scenarioKey}
      className="animate-dashboard-flash bg-white border border-stone-200 rounded-2xl p-5 sm:p-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div className="flex items-baseline gap-2.5">
          <h2 className="text-base font-bold text-stone-900 tracking-tight">
            Live Orders
          </h2>
          <span className="text-xs text-stone-500 tabular-nums">
            {filteredOrders.length} shown
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Segmented filter control */}
          <div className="inline-flex items-center p-1 bg-stone-100 rounded-lg border border-stone-200/70">
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === tab.id
                    ? 'bg-white text-stone-900 shadow-2xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search box */}
          <div className="relative">
            <Search
              className="w-3.5 h-3.5 text-stone-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search ID or item..."
              aria-label="Search orders by ID or item"
              className="pl-8 pr-3 py-1.5 text-xs bg-stone-50 border border-stone-200 rounded-lg text-stone-800 placeholder:text-stone-400 focus:outline-none focus:border-amber-700 w-44 sm:w-48"
            />
          </div>
        </div>
      </div>

      {filteredOrders.length === 0 ? (
        <div className="py-8 text-center border border-dashed border-stone-200 rounded-xl">
          <p className="text-sm text-stone-600">No orders match your current filter.</p>
          <button
            type="button"
            onClick={() => {
              setFilter('all');
              setQuery('');
            }}
            className="mt-2.5 px-3 py-1.5 text-xs font-medium text-amber-800 bg-amber-50 hover:bg-amber-100 rounded-lg transition-colors cursor-pointer"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="divide-y divide-stone-100 border-t border-stone-100">
          {filteredOrders.map((order) => {
            const isExpanded = expandedId === order.id;
            return (
              <div key={order.id} className="py-1">
                <button
                  type="button"
                  onClick={() => setExpandedId(isExpanded ? null : order.id)}
                  aria-expanded={isExpanded}
                  className="w-full py-2.5 px-2 -mx-2 rounded-lg hover:bg-stone-50/80 transition-colors flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 text-left cursor-pointer"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 min-w-0 flex-1">
                    <span className="font-mono text-xs font-semibold tabular-nums text-amber-900 shrink-0">
                      {order.id}
                    </span>
                    <span className="text-sm font-medium text-stone-900 truncate">
                      {order.item}
                    </span>
                    <span className="text-xs text-stone-500 truncate hidden md:inline">
                      {order.customer}
                    </span>
                  </div>

                  <div className="flex items-center gap-4 shrink-0">
                    <span className="font-mono text-xs font-semibold tabular-nums text-stone-700">
                      {order.amount}
                    </span>
                    <StatusIndicator kind={order.statusKind} label={order.statusLabel} />
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4 text-stone-400" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-stone-400" aria-hidden="true" />
                    )}
                  </div>
                </button>

                {isExpanded && (
                  <div className="mt-1 mb-2 px-3 py-2.5 bg-stone-50 border border-stone-200/80 rounded-lg text-xs text-stone-600 grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <div>
                      <span className="text-stone-400 block">Customer</span>
                      <span className="font-medium text-stone-800">{order.customer}</span>
                    </div>
                    <div>
                      <span className="text-stone-400 block">Fulfillment</span>
                      <span className="font-medium text-stone-800">{order.fulfillment}</span>
                    </div>
                    <div>
                      <span className="text-stone-400 block">Notes</span>
                      <span className="font-medium text-stone-800">{order.details}</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
