import { useCallback, useEffect, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { KpiSummary } from './components/KpiSummary';
import { LiveOrdersTable } from './components/LiveOrdersTable';
import { OwnerDashboard } from './components/OwnerDashboard';
import { WhatsAppSimulator } from './components/WhatsAppSimulator';
import {
  SCENARIO_ORDER,
  SCENARIOS,
  ScenarioKey,
} from './data/demoScenarios';

export default function App() {
  const [activeScenario, setActiveScenario] = useState<ScenarioKey>('cake');
  const [visibleCount, setVisibleCount] = useState<number>(1);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const [replayNonce, setReplayNonce] = useState<number>(0);

  const scenario = SCENARIOS[activeScenario];
  const totalMessages = scenario.messages.length;

  const selectScenario = useCallback((key: ScenarioKey) => {
    setActiveScenario(key);
    setVisibleCount(1);
    setIsTyping(false);
    setIsPlaying(true);
    setReplayNonce((n) => n + 1);
  }, []);

  const handleReplay = useCallback(() => {
    setVisibleCount(1);
    setIsTyping(false);
    setIsPlaying(true);
    setReplayNonce((n) => n + 1);
  }, []);

  const handleTogglePlay = useCallback(() => {
    setIsPlaying((prev) => !prev);
    setIsTyping(false);
  }, []);

  const handleStepNext = useCallback(() => {
    setIsPlaying(false);
    setIsTyping(false);
    setVisibleCount((prev) => Math.min(prev + 1, totalMessages));
  }, [totalMessages]);

  const handleShowAll = useCallback(() => {
    setIsPlaying(false);
    setIsTyping(false);
    setVisibleCount(totalMessages);
  }, [totalMessages]);

  useEffect(() => {
    if (!isPlaying || visibleCount >= totalMessages) {
      setIsTyping(false);
      return;
    }

    const nextMsg = scenario.messages[visibleCount];
    const shouldShowTyping = nextMsg?.type === 'bot';

    if (shouldShowTyping) {
      const typingTimer = window.setTimeout(() => {
        setIsTyping(true);
      }, 220);

      const revealTimer = window.setTimeout(() => {
        setIsTyping(false);
        setVisibleCount((prev) => Math.min(prev + 1, totalMessages));
      }, 780);

      return () => {
        window.clearTimeout(typingTimer);
        window.clearTimeout(revealTimer);
      };
    }

    const stepTimer = window.setTimeout(() => {
      setVisibleCount((prev) => Math.min(prev + 1, totalMessages));
    }, 620);

    return () => {
      window.clearTimeout(stepTimer);
    };
  }, [isPlaying, visibleCount, totalMessages, scenario, replayNonce]);

  const flashKey = `${activeScenario}-${replayNonce}`;

  return (
    <div className="min-h-screen bg-[#faf8f5] text-stone-900 flex flex-col">
      {/* Top Navigation Bar (3-zone contract) */}
      <header className="bg-white/90 backdrop-blur-xs border-b border-stone-200">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-tight text-stone-900 whitespace-nowrap shrink-0"
          >
            Devidas Confectionery & Bakers
          </a>

          <nav
            aria-label="Dashboard sections"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-stone-600"
          >
            <a
              href="#scenarios"
              className="hover:text-stone-900 transition-colors whitespace-nowrap shrink-0"
            >
              Scenarios
            </a>
            <a
              href="#owner-metrics"
              className="hover:text-stone-900 transition-colors whitespace-nowrap shrink-0"
            >
              Owner Metrics
            </a>
            <a
              href="#live-orders"
              className="hover:text-stone-900 transition-colors whitespace-nowrap shrink-0"
            >
              Live Orders
            </a>
            <a
              href="#performance-kpis"
              className="hover:text-stone-900 transition-colors whitespace-nowrap shrink-0"
            >
              KPIs Tracked
            </a>
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              onClick={handleReplay}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-amber-800 hover:bg-amber-900 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-800"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Replay Demo</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main id="top" className="flex-1 max-w-[1280px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Compact Intro Header */}
        <div className="mb-6 sm:mb-8">
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-stone-900 text-balance">
            WhatsApp AI Assistant & Live Owner Dashboard
          </h1>
          <div className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-stone-600">
            <span>Indian Human Touch, 24/7</span>
            <span aria-hidden="true">·</span>
            <span>Har scenario ka apna dashboard</span>
            <span aria-hidden="true">·</span>
            <span>5 Real Bakery Workflows</span>
          </div>
        </div>

        {/* Two-Column Interactive Workspace */}
        <div className="flex flex-col lg:flex-row items-start gap-6 lg:gap-8">
          <WhatsAppSimulator
            messages={scenario.messages}
            visibleCount={visibleCount}
            isPlaying={isPlaying}
            isTyping={isTyping}
            customerName={scenario.customerName}
            onTogglePlay={handleTogglePlay}
            onStepNext={handleStepNext}
            onShowAll={handleShowAll}
            onReplay={handleReplay}
          />

          <div className="flex-1 min-w-0 w-full flex flex-col gap-5">
            {/* Scenario Selector */}
            <section
              id="scenarios"
              className="bg-white border border-stone-200 rounded-2xl p-5 sm:p-6"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3.5">
                <h2 className="text-base font-bold text-stone-900 tracking-tight">
                  Demo Scenarios
                </h2>
                <span className="text-xs text-stone-500">
                  Select a conversation to play live
                </span>
              </div>

              <div
                role="tablist"
                aria-label="Assistant demo scenarios"
                className="flex flex-wrap gap-2"
              >
                {SCENARIO_ORDER.map((key) => {
                  const item = SCENARIOS[key];
                  const isActive = key === activeScenario;
                  return (
                    <button
                      key={key}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => selectScenario(key)}
                      className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-800 ${
                        isActive
                          ? 'bg-amber-800 text-white border border-amber-800'
                          : 'bg-stone-50 text-stone-700 border border-stone-200 hover:bg-stone-100 hover:text-stone-900'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>

              <p className="mt-3.5 pt-3.5 border-t border-stone-100 text-xs sm:text-sm text-stone-600 leading-relaxed">
                <span className="font-semibold text-stone-800">Flow:</span>{' '}
                {scenario.workflowSummary}
              </p>
            </section>

            <OwnerDashboard
              scenarioLabel={scenario.label}
              stats={scenario.stats}
              flashKey={flashKey}
            />

            <LiveOrdersTable
              orders={scenario.orders}
              scenarioKey={activeScenario}
            />

            <KpiSummary kpis={scenario.kpis} scenarioKey={activeScenario} />
          </div>
        </div>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-stone-200 bg-white mt-10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-3 text-xs text-stone-500">
          <span>Devidas Confectionery & Bakers · Customer Messaging & Operations Demo</span>
          <span>5 scripted workflows · Hinglish + English</span>
        </div>
      </footer>
    </div>
  );
}
