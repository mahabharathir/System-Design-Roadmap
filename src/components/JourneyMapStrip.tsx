import { Check } from 'lucide-react';
import { MONTH_META } from '../data/roadmapData';
import type { EnrichedWeek } from './WeekListTable';
import type { MonthFilter } from '../types/roadmap';

interface JourneyMapStripProps {
  enrichedWeeks: EnrichedWeek[];
  selectedWeekNumber: number;
  activeMonthFilter: MonthFilter;
  onSelectWeek: (weekNumber: number) => void;
  onSelectMonthFilter: (month: MonthFilter) => void;
}

export function JourneyMapStrip({
  enrichedWeeks,
  selectedWeekNumber,
  activeMonthFilter,
  onSelectWeek,
  onSelectMonthFilter,
}: JourneyMapStripProps) {
  return (
    <section
      aria-label="12-week progression map"
      className="bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-slate-800 rounded-2xl overflow-hidden"
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-slate-200 dark:divide-slate-800">
        {MONTH_META.map((meta) => {
          const monthWeeks = enrichedWeeks.filter((w) => w.week.month === meta.month);
          const doneTopics = monthWeeks.reduce((acc, w) => acc + w.completedCount, 0);
          const totalTopics = monthWeeks.reduce((acc, w) => acc + w.topics.length, 0);
          const monthPercent = totalTopics > 0 ? Math.round((doneTopics / totalTopics) * 100) : 0;
          const isFilteredMonth = activeMonthFilter === meta.month;

          return (
            <div key={meta.month} className="p-5 flex flex-col justify-between gap-4">
              <div className="flex items-start justify-between gap-3">
                <button
                  type="button"
                  onClick={() =>
                    onSelectMonthFilter(isFilteredMonth ? 'all' : meta.month)
                  }
                  className="text-left group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 rounded-sm"
                >
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-semibold text-slate-700 dark:text-slate-300">
                      Month {meta.month}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{meta.weeksLabel}</span>
                  </div>
                  <div className="mt-0.5 font-display text-sm font-bold text-slate-900 dark:text-slate-100 group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors">
                    {meta.shortTitle}
                  </div>
                </button>

                <div className="text-right shrink-0">
                  <div
                    className={`font-mono text-sm font-semibold tabular-nums ${
                      monthPercent === 100
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : 'text-slate-900 dark:text-slate-100'
                    }`}
                  >
                    {monthPercent}%
                  </div>
                  <div className="font-mono text-[11px] tabular-nums text-slate-400 dark:text-slate-500">
                    {doneTopics}/{totalTopics} done
                  </div>
                </div>
              </div>

              <div className="relative flex items-center justify-between gap-2 pt-1">
                <div
                  aria-hidden="true"
                  className="absolute left-5 right-5 top-[21px] h-px bg-slate-200 dark:bg-slate-700/80"
                />

                {monthWeeks.map((item) => {
                  const isSelected = selectedWeekNumber === item.week.weekNumber;
                  const isComplete = item.isComplete;
                  const isInProgress = !isComplete && item.completedCount > 0;

                  return (
                    <button
                      key={item.week.weekNumber}
                      type="button"
                      onClick={() => onSelectWeek(item.week.weekNumber)}
                      title={`Week ${item.week.weekNumber}: ${item.week.title} (${item.percent}%)`}
                      className="relative z-10 flex flex-col items-center gap-1.5 group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 rounded-lg px-1 py-0.5"
                    >
                      <span
                        className={`w-9 h-9 rounded-full flex items-center justify-center font-mono text-xs font-semibold tabular-nums border transition-all duration-150 ${
                          isComplete
                            ? 'bg-emerald-600 border-emerald-600 text-white shadow-xs'
                            : isSelected
                            ? 'bg-blue-600 border-blue-600 text-white shadow-xs'
                            : isInProgress
                            ? 'bg-blue-50 dark:bg-blue-950/60 border-blue-500 text-blue-700 dark:text-blue-300'
                            : 'bg-white dark:bg-[#0F172A] border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 group-hover:border-slate-500 dark:group-hover:border-slate-500'
                        } ${
                          isSelected
                            ? 'ring-4 ring-blue-500/20 dark:ring-blue-400/25'
                            : ''
                        }`}
                      >
                        {isComplete ? (
                          <Check className="w-4 h-4 stroke-[2.5]" />
                        ) : (
                          String(item.week.weekNumber).padStart(2, '0')
                        )}
                      </span>
                      <span
                        className={`text-[11px] font-mono tabular-nums transition-colors ${
                          isSelected
                            ? 'text-blue-700 dark:text-blue-400 font-semibold'
                            : 'text-slate-500 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-slate-200'
                        }`}
                      >
                        W{String(item.week.weekNumber).padStart(2, '0')}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
