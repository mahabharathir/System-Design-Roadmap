import { useState } from 'react';
import { ArrowRight, Layers } from 'lucide-react';
import { MONTH_META } from '../data/roadmapData';
import type { EnrichedWeek } from './WeekListTable';
import { SegmentedMeter } from './SegmentedMeter';

interface MonthlyOverviewViewProps {
  enrichedWeeks: EnrichedWeek[];
  onJumpToWeek: (weekNumber: number) => void;
}

export function MonthlyOverviewView({
  enrichedWeeks,
  onJumpToWeek,
}: MonthlyOverviewViewProps) {
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});

  return (
    <section aria-label="Monthly overview" className="space-y-6">
      <div className="max-w-2xl">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight [text-wrap:balance]">
          Monthly Milestone Progression
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
          Three four-week phases building systematically from core computer science foundations to
          production operational patterns and interview mastery.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {MONTH_META.map((meta) => {
          const monthWeeks = enrichedWeeks.filter((w) => w.week.month === meta.month);
          const totalTopics = monthWeeks.reduce((acc, w) => acc + w.topics.length, 0);
          const doneTopics = monthWeeks.reduce((acc, w) => acc + w.completedCount, 0);
          const percent = totalTopics > 0 ? Math.round((doneTopics / totalTopics) * 100) : 0;

          return (
            <div
              key={meta.month}
              className="bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-slate-800 rounded-2xl flex flex-col overflow-hidden"
            >
              <div className="relative aspect-[4/3] bg-[#0B1222] overflow-hidden">
                {!failedImages[meta.month] ? (
                  <img
                    src={meta.imageSrc}
                    alt={meta.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [meta.month]: true }))
                    }
                    className="w-full h-full object-cover object-center"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-slate-900 via-blue-950/70 to-slate-900 flex items-center justify-center">
                    <Layers className="w-10 h-10 text-blue-400/60" />
                  </div>
                )}

                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0B1222] via-[#0B1222]/45 to-transparent"
                />

                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-300">
                    <span>{meta.weeksLabel}</span>
                    <span className="font-mono tabular-nums">
                      Milestone {meta.targetPercent}%
                    </span>
                  </div>
                  <h2 className="mt-1.5 font-display text-lg font-bold leading-snug text-white">
                    {meta.title}
                  </h2>
                </div>
              </div>

              <div className="p-5 border-b border-slate-200 dark:border-slate-800">
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {meta.focus}
                </p>

                <div className="mt-4 flex items-baseline justify-between gap-2">
                  <span className="text-2xl font-display font-bold tabular-nums text-slate-900 dark:text-white">
                    {percent}%
                  </span>
                  <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                    {doneTopics}/{totalTopics} topics completed
                  </span>
                </div>

                <div
                  className="mt-2.5 h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden"
                  role="progressbar"
                  aria-valuenow={percent}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={`${meta.title} progress`}
                >
                  <div
                    className={`h-full rounded-full transition-transform origin-left duration-200 ${
                      percent === 100
                        ? 'bg-emerald-600 dark:bg-emerald-500'
                        : 'bg-blue-600 dark:bg-blue-500'
                    }`}
                    style={{ transform: `scaleX(${percent / 100})` }}
                  />
                </div>
              </div>

              <div className="divide-y divide-slate-100 dark:divide-slate-800/80 flex-1">
                {monthWeeks.map((item) => (
                  <button
                    key={item.week.weekNumber}
                    type="button"
                    onClick={() => onJumpToWeek(item.week.weekNumber)}
                    className="w-full text-left px-5 py-3.5 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors flex items-center justify-between gap-3 cursor-pointer group"
                  >
                    <div className="min-w-0">
                      <div className="flex items-baseline gap-2">
                        <span className="font-mono text-xs text-slate-400 dark:text-slate-500 tabular-nums shrink-0">
                          W{String(item.week.weekNumber).padStart(2, '0')}
                        </span>
                        <span className="text-sm font-semibold text-slate-900 dark:text-slate-100 group-hover:text-blue-700 dark:group-hover:text-blue-400 truncate transition-colors">
                          {item.week.title}
                        </span>
                      </div>
                      <div className="mt-1.5 flex items-center gap-2.5">
                        <SegmentedMeter percent={item.percent} segments={6} />
                        <span className="text-xs font-mono text-slate-400 dark:text-slate-500 tabular-nums">
                          {item.completedCount}/{item.topics.length}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span
                        className={`text-xs font-mono font-semibold tabular-nums ${
                          item.isComplete
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : 'text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        {item.percent}%
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
