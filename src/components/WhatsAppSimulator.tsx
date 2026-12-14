import { useEffect, useRef, useState } from 'react';
import {
  CheckCheck,
  FastForward,
  Pause,
  Play,
  RotateCcw,
  StepForward,
} from 'lucide-react';
import { ChatMessage } from '../data/demoScenarios';

interface WhatsAppSimulatorProps {
  messages: ChatMessage[];
  visibleCount: number;
  isPlaying: boolean;
  isTyping: boolean;
  customerName: string;
  onTogglePlay: () => void;
  onStepNext: () => void;
  onShowAll: () => void;
  onReplay: () => void;
}

const AVATAR_SRC = '/src/assets/images/devidas_bakery_avatar_1797241829634.jpg';

export function WhatsAppSimulator({
  messages,
  visibleCount,
  isPlaying,
  isTyping,
  customerName,
  onTogglePlay,
  onStepNext,
  onShowAll,
  onReplay,
}: WhatsAppSimulatorProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [imgFailed, setImgFailed] = useState(false);

  const visibleMessages = messages.slice(0, visibleCount);
  const isComplete = visibleCount >= messages.length;

  useEffect(() => {
    const el = scrollRef.current;
    if (el) {
      el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
    }
  }, [visibleCount, isTyping]);

  return (
    <aside
      aria-label="WhatsApp Assistant Simulation"
      className="w-full max-w-[390px] mx-auto lg:mx-0 lg:sticky lg:top-6"
    >
      <div className="rounded-[34px] bg-stone-900 p-2.5 shadow-xl border border-stone-800">
        <div className="rounded-[26px] overflow-hidden flex flex-col h-[640px] bg-[#efeae2]">
          {/* WhatsApp Header */}
          <div className="bg-[#075e54] text-white px-4 py-3 flex items-center gap-3 shrink-0">
            <div className="w-10 h-10 rounded-full overflow-hidden bg-amber-100 text-amber-900 flex items-center justify-center shrink-0 font-display font-bold text-sm border border-white/20">
              {!imgFailed ? (
                <img
                  src={AVATAR_SRC}
                  alt="Devidas Confectionery & Bakers"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span>DC</span>
              )}
            </div>

            <div className="min-w-0 flex-1">
              <h2 className="text-[15px] font-semibold leading-tight truncate">
                Devidas Confectionery
              </h2>
              <p className="text-[12px] text-emerald-100/90 leading-tight mt-0.5 truncate">
                {isTyping ? 'typing...' : 'AI Assistant online'}
              </p>
            </div>

            <div className="text-[11px] font-mono tabular-nums text-emerald-100/90 shrink-0">
              {visibleCount}/{messages.length}
            </div>
          </div>

          {/* Active customer thread sub-header */}
          <div className="bg-[#e3ddd4] border-b border-stone-300/60 px-3.5 py-1.5 text-[11px] text-stone-600 flex items-center justify-between gap-2 shrink-0">
            <span className="truncate font-medium">{customerName}</span>
            <span className="text-stone-500 shrink-0 tabular-nums">
              {isComplete ? 'Completed' : isPlaying ? 'Playing' : 'Paused'}
            </span>
          </div>

          {/* Chat Feed */}
          <div
            ref={scrollRef}
            className="wa-wallpaper flex-1 overflow-y-auto px-3.5 py-3 flex flex-col gap-2"
          >
            {visibleMessages.map((msg) => {
              if (msg.type === 'system') {
                return (
                  <div
                    key={msg.id}
                    className="animate-msg-enter self-center my-1 bg-amber-100/95 border border-amber-200/80 text-amber-950 text-[11.5px] font-medium px-3 py-1.5 rounded-lg text-center max-w-[90%] shadow-2xs"
                  >
                    {msg.text}
                  </div>
                );
              }

              const isUser = msg.type === 'user';
              return (
                <div
                  key={msg.id}
                  className={`animate-msg-enter max-w-[84%] px-3 py-2 rounded-xl text-[13.5px] leading-[1.45] shadow-2xs ${
                    isUser
                      ? 'self-end bg-[#dcf8c6] text-stone-900 rounded-tr-xs'
                      : 'self-start bg-white text-stone-900 rounded-tl-xs'
                  }`}
                >
                  <p className="whitespace-pre-line break-words">{msg.text}</p>
                  {msg.time && (
                    <span className="mt-1 flex items-center justify-end gap-1 text-[10px] font-mono tabular-nums text-stone-500">
                      <span>{msg.time}</span>
                      {isUser && (
                        <CheckCheck
                          className="w-3.5 h-3.5 text-sky-600"
                          aria-hidden="true"
                        />
                      )}
                    </span>
                  )}
                </div>
              );
            })}

            {isTyping && (
              <div className="animate-msg-enter self-start bg-white text-stone-500 px-3 py-2 rounded-xl rounded-tl-xs text-xs shadow-2xs">
                Assistant is typing...
              </div>
            )}
          </div>

          {/* Interactive Playback Controls Bar */}
          <div className="bg-[#f0f2f5] border-t border-stone-200 px-3 py-2.5 flex items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-1.5">
              {!isComplete ? (
                <button
                  type="button"
                  onClick={onTogglePlay}
                  aria-label={isPlaying ? 'Pause simulation' : 'Play simulation'}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#075e54] hover:bg-[#064e46] text-white text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#075e54]"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Resume</span>
                    </>
                  )}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onReplay}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#075e54] hover:bg-[#064e46] text-white text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#075e54]"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Replay</span>
                </button>
              )}

              <button
                type="button"
                onClick={onStepNext}
                disabled={isComplete}
                title="Advance one message"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white border border-stone-200 hover:bg-stone-50 disabled:opacity-40 disabled:cursor-not-allowed text-stone-700 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-700"
              >
                <StepForward className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Next</span>
              </button>
            </div>

            <div className="flex items-center gap-1.5">
              {!isComplete && (
                <button
                  type="button"
                  onClick={onShowAll}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white border border-stone-200 hover:bg-stone-50 text-stone-700 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-700"
                >
                  <FastForward className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Show all</span>
                </button>
              )}

              {!isComplete && (
                <button
                  type="button"
                  onClick={onReplay}
                  aria-label="Restart scenario"
                  title="Restart scenario"
                  className="p-1.5 rounded-lg bg-white border border-stone-200 hover:bg-stone-50 text-stone-600 transition-colors shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-700"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
