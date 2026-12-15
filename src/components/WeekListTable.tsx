import { Check, ChevronDown, ChevronRight, Moon, Search, Sun, X } from 'lucide-react';
import type { MonthFilter, RoadmapTopic, RoadmapWeek, StatusFilter } from '../types/roadmap';
import { SegmentedMeter } from './SegmentedMeter';

export interface EnrichedWeek {
  week: RoadmapWeek;
  topics: RoadmapTopic[];
  completedCount: number;
  percent: number;
  isComplete: boolean;
  hasNotes: boolean;
  resourceCount: number;
}

interface WeekListTableProps {
  weeks: EnrichedWeek[];
  completedSet: Set<string>;
  selectedWeekNumber: number;
  expandedWeeks: Set<number>;
  searchQuery: string;
  monthFilter: MonthFilter;
  statusFilter: StatusFilter;
  isDark: boolean;
  onToggleTheme: () => void;
  onSearchChange: (q: string) => void;
  onMonthFilterChange: (m: MonthFilter) => void;
  onStatusFilterChange: (s: StatusFilter) => void;
  onClearFilters: () => void;
  onSelectWeek: (weekNumber: number) => void;
  onToggleExpand: (weekNumber: number) => void;
  onToggleTopic: (topicId: string) => void;
  onToggleWeekAll: (topicIds: string[], markComplete: boolean) => void;
}

const MONTH_OPTIONS: { value: MonthFilter; label: string }[] = [
  { value: 'all', label: 'All Months' },
  { value: 1, label: 'Month 1' },
  { value: 2, label: 'Month 2' },
  { value: 3, label: 'Month 3' },
];

const STATUS_OPTIONS: { value: StatusFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'incomplete', label: 'Remaining' },
  { value: 'completed', label: 'Completed' },
];

export function WeekListTable({
  weeks,
  completedSet,
  selectedWeekNumber,
  expandedWeeks,
  searchQuery,
  monthFilter,
  statusFilter,
  isDark,
  onToggleTheme,
  onSearchChange,
  onMonthFilterChange,
  onStatusFilterChange,
  onClearFilters,
  onSelectWeek,
  onToggleExpand,
  onToggleTopic,
  onToggleWeekAll,
}: WeekListTableProps) {
  const hasActiveFilters =
    searchQuery.trim().length > 0 || monthFilter !== 'all' || statusFilter !== 'all';

  return (
    <div className="bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-slate-800 rounded-2xl overflow-hidden">
      <div className="p-4 sm:p-5 border-b border-slate-200 dark:border-slate-800 flex flex-col gap-3.5">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <div className="relative flex-1 min-w-0">
            <Search
              aria-hidden="true"
              className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Filter weeks, topics, or notes..."
              aria-label="Filter weeks, topics, or notes"
              className="w-full h-10 pl-10 pr-9 text-sm bg-slate-50 dark:bg-[#0B1222] border border-slate-200 dark:border-slate-700/80 rounded-lg text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:bg-white dark:focus:bg-[#0B1222] focus:border-blue-600 dark:focus:border-blue-400 focus:outline-none transition-colors"
            />
            {searchQuery.length > 0 && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div
              role="group"
              aria-label="Filter by completion status"
              className="inline-flex items-center p-1 bg-slate-100 dark:bg-[#0B1222] rounded-lg"
            >
              {STATUS_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => onStatusFilterChange(opt.value)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    statusFilter === opt.value
                      ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              title={isDark ? 'Light mode' : 'Dark mode'}
              className="h-9 w-9 inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-[#0B1222] text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            role="group"
            aria-label="Filter by month"
            className="inline-flex items-center p-1 bg-slate-100 dark:bg-[#0B1222] rounded-lg"
          >
            {MONTH_OPTIONS.map((opt) => (
              <button
                key={String(opt.value)}
                type="button"
                onClick={() => onMonthFilterChange(opt.value)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  monthFilter === opt.value
                    ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            <span>Showing {weeks.length} of 12 weeks</span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={onClearFilters}
                className="text-blue-700 dark:text-blue-400 hover:text-blue-900 dark:hover:text-blue-300 font-medium cursor-pointer whitespace-nowrap"
              >
                Reset filters
              </button>
            )}
          </div>
        </div>
      </div>

      {weeks.length === 0 ? (
        <div className="py-16 px-6 text-center">
          <p className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
            No weeks match your current filters
          </p>
          <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
            Clear your search query or switch the month and completion filters to view all weeks.
          </p>
          <button
            type="button"
            onClick={onClearFilters}
            className="mt-5 px-4 py-2 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-500 rounded-lg transition-colors cursor-pointer"
          >
            Clear all filters
          </button>
        </div>
      ) : (
        <div className="divide-y divide-slate-200/90 dark:divide-slate-800">
          {weeks.map((item) => {
            const { week, topics, completedCount, percent, isComplete, hasNotes, resourceCount } =
              item;
            const isSelected = selectedWeekNumber === week.weekNumber;
            const isExpanded = expandedWeeks.has(week.weekNumber);
            const topicIds = topics.map((t) => t.id);

            return (
              <div
                key={week.weekNumber}
                className={`transition-colors duration-150 ${
                  isSelected
                    ? 'bg-blue-50/55 dark:bg-blue-950/30'
                    : 'bg-white dark:bg-[#111827] hover:bg-slate-50/80 dark:hover:bg-slate-800/40'
                }`}
              >
                <div className="px-5 py-4 flex items-start gap-3.5">
                  <button
                    type="button"
                    onClick={() => onToggleWeekAll(topicIds, !isComplete)}
                    aria-label={
                      isComplete
                        ? `Mark Week ${week.weekNumber} incomplete`
                        : `Mark Week ${week.weekNumber} complete`
                    }
                    className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                      isComplete
                        ? 'bg-emerald-600 border-emerald-600 text-white'
                        : completedCount > 0
                        ? 'bg-blue-50 dark:bg-blue-950 border-blue-600 dark:border-blue-400 text-blue-700 dark:text-blue-300'
                        : 'bg-white dark:bg-[#0B1222] border-slate-300 dark:border-slate-600 hover:border-slate-400 dark:hover:border-slate-500'
                    }`}
                  >
                    {isComplete ? (
                      <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                    ) : completedCount > 0 ? (
                      <span className="w-2 h-0.5 bg-blue-600 dark:bg-blue-400 rounded-full" />
                    ) : null}
                  </button>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => onSelectWeek(week.weekNumber)}
                        className="text-left group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 rounded-sm"
                      >
                        <div className="flex items-baseline gap-2.5 flex-wrap">
                          <span className="font-mono text-xs font-medium text-slate-400 dark:text-slate-500 tabular-nums">
                            {String(week.weekNumber).padStart(2, '0')}
                          </span>
                          <h3
                            className={`font-display text-[15px] font-bold tracking-tight transition-colors ${
                              isSelected
                                ? 'text-blue-700 dark:text-blue-400'
                                : 'text-slate-900 dark:text-slate-100 group-hover:text-blue-700 dark:group-hover:text-blue-400'
                            }`}
                          >
                            {week.title}
                          </h3>
                        </div>

                        <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500 dark:text-slate-400">
                          <span>Month {week.month}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">
                            {completedCount} of {topics.length} topics
                          </span>
                          {hasNotes && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="text-slate-700 dark:text-slate-300 font-medium">
                                Notes saved
                              </span>
                            </>
                          )}
                          {resourceCount > 0 && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="tabular-nums">
                                {resourceCount} {resourceCount === 1 ? 'link' : 'links'}
                              </span>
                            </>
                          )}
                        </div>
                      </button>

                      <div className="flex items-center gap-3.5 shrink-0">
                        <div className="hidden sm:flex flex-col items-end gap-1.5">
                          <span
                            className={`font-mono text-xs font-semibold tabular-nums ${
                              isComplete
                                ? 'text-emerald-600 dark:text-emerald-400'
                                : 'text-slate-700 dark:text-slate-300'
                            }`}
                          >
                            {percent}%
                          </span>
                          <SegmentedMeter
                            percent={percent}
                            segments={8}
                            label={`Week ${week.weekNumber} progress ${percent}%`}
                          />
                        </div>

                        <button
                          type="button"
                          onClick={() => onToggleExpand(week.weekNumber)}
                          aria-expanded={isExpanded}
                          aria-label={
                            isExpanded
                              ? `Collapse Week ${week.weekNumber} topics`
                              : `Expand Week ${week.weekNumber} topics`
                          }
                          className="p-2 -mr-1.5 text-slate-400 dark:text-slate-500 hover:text-slate-900 dark:hover:text-slate-100 rounded-lg hover:bg-slate-200/60 dark:hover:bg-slate-700/60 transition-colors cursor-pointer"
                        >
                          {isExpanded ? (
                            <ChevronDown className="w-4 h-4" />
                          ) : (
                            <ChevronRight className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </div>

                    {isExpanded && (
                      <ul className="mt-3.5 pt-3 border-t border-slate-200/80 dark:border-slate-800 space-y-1">
                        {topics.map((topic) => {
                          const checked = completedSet.has(topic.id);
                          return (
                            <li key={topic.id}>
                              <label className="flex items-start gap-2.5 py-1.5 px-2.5 -mx-2.5 rounded-lg hover:bg-slate-100/80 dark:hover:bg-slate-800/60 cursor-pointer transition-colors">
                                <input
                                  type="checkbox"
                                  checked={checked}
                                  onChange={() => onToggleTopic(topic.id)}
                                  className="mt-0.5 w-4 h-4 rounded border-slate-300 dark:border-slate-600 text-blue-600 focus:ring-blue-600 cursor-pointer shrink-0 accent-blue-600"
                                />
                                <span
                                  className={`text-sm leading-snug transition-colors ${
                                    checked
                                      ? 'line-through text-slate-400 dark:text-slate-500'
                                      : 'text-slate-700 dark:text-slate-200'
                                  }`}
                                >
                                  {topic.label}
                                  {topic.isCustom && (
                                    <span className="ml-2 text-xs text-slate-400 dark:text-slate-500 font-normal">
                                      (Custom)
                                    </span>
                                  )}
                                </span>
                              </label>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
