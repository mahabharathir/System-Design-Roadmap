import { useEffect, useMemo, useRef, useState } from 'react';
import { ROADMAP_WEEKS } from './data/roadmapData';
import { useRoadmapState } from './hooks/useRoadmapState';
import { generateRoadmapMarkdown, getAllTopicsForWeek } from './utils/markdownExport';
import type { ActiveTab, MonthFilter, StatusFilter } from './types/roadmap';
import { TopBar } from './components/TopBar';
import { RoadmapHero } from './components/RoadmapHero';
import { JourneyMapStrip } from './components/JourneyMapStrip';
import { WeekListTable, type EnrichedWeek } from './components/WeekListTable';
import { WeekInspector } from './components/WeekInspector';
import { MonthlyOverviewView } from './components/MonthlyOverviewView';
import { StudyNotesView } from './components/StudyNotesView';
import { GuideAndExportView } from './components/GuideAndExportView';
import { ExportModal } from './components/ExportModal';

const THEME_STORAGE_KEY = 'system-design-roadmap-theme';

function loadInitialDark(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(THEME_STORAGE_KEY) === 'dark';
  } catch {
    return false;
  }
}

export function App() {
  const {
    state,
    toggleTopic,
    toggleWeekAll,
    updateWeekNote,
    addCustomTopic,
    removeCustomTopic,
    addResource,
    removeResource,
    resetProgress,
  } = useRoadmapState();

  const [isDark, setIsDark] = useState<boolean>(loadInitialDark);
  const [activeTab, setActiveTab] = useState<ActiveTab>('roadmap');
  const [selectedWeekNumber, setSelectedWeekNumber] = useState<number>(1);
  const [expandedWeeks, setExpandedWeeks] = useState<Set<number>>(() => new Set([1, 2]));
  const [searchQuery, setSearchQuery] = useState('');
  const [monthFilter, setMonthFilter] = useState<MonthFilter>('all');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [isExportOpen, setIsExportOpen] = useState(false);

  const curriculumRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage failures
    }
  }, [isDark]);

  const completedSet = useMemo(
    () => new Set(state.completedTopicIds),
    [state.completedTopicIds]
  );

  const enrichedWeeks: EnrichedWeek[] = useMemo(() => {
    return ROADMAP_WEEKS.map((week) => {
      const topics = getAllTopicsForWeek(week, state.customTopicsByWeek);
      const completedCount = topics.filter((t) => completedSet.has(t.id)).length;
      const percent = topics.length > 0 ? Math.round((completedCount / topics.length) * 100) : 0;
      const isComplete = topics.length > 0 && completedCount === topics.length;
      const hasNotes = (state.notesByWeek[week.weekNumber] ?? '').trim().length > 0;
      const resourceCount = (state.resourcesByWeek[week.weekNumber] ?? []).length;

      return {
        week,
        topics,
        completedCount,
        percent,
        isComplete,
        hasNotes,
        resourceCount,
      };
    });
  }, [completedSet, state.customTopicsByWeek, state.notesByWeek, state.resourcesByWeek]);

  const { totalCompleted, totalTopics, overallPercent, completedWeeks, nextIncompleteWeek } =
    useMemo(() => {
      let done = 0;
      let total = 0;
      let weeksDone = 0;
      let firstIncomplete = ROADMAP_WEEKS[ROADMAP_WEEKS.length - 1];
      let foundIncomplete = false;

      for (const item of enrichedWeeks) {
        done += item.completedCount;
        total += item.topics.length;
        if (item.isComplete) {
          weeksDone += 1;
        } else if (!foundIncomplete) {
          firstIncomplete = item.week;
          foundIncomplete = true;
        }
      }

      return {
        totalCompleted: done,
        totalTopics: total,
        overallPercent: total > 0 ? Math.round((done / total) * 100) : 0,
        completedWeeks: weeksDone,
        nextIncompleteWeek: firstIncomplete,
      };
    }, [enrichedWeeks]);

  const filteredWeeks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return enrichedWeeks.filter((item) => {
      if (monthFilter !== 'all' && item.week.month !== monthFilter) return false;
      if (statusFilter === 'completed' && !item.isComplete) return false;
      if (statusFilter === 'incomplete' && item.isComplete) return false;

      if (!q) return true;
      const noteText = (state.notesByWeek[item.week.weekNumber] ?? '').toLowerCase();
      return (
        item.week.title.toLowerCase().includes(q) ||
        `week ${item.week.weekNumber}`.includes(q) ||
        item.topics.some((t) => t.label.toLowerCase().includes(q)) ||
        noteText.includes(q)
      );
    });
  }, [enrichedWeeks, monthFilter, statusFilter, searchQuery, state.notesByWeek]);

  const selectedEnriched =
    enrichedWeeks.find((w) => w.week.weekNumber === selectedWeekNumber) ?? enrichedWeeks[0];

  const markdownOutput = useMemo(
    () => generateRoadmapMarkdown(ROADMAP_WEEKS, state),
    [state]
  );

  const handleToggleExpand = (weekNumber: number) => {
    setExpandedWeeks((prev) => {
      const next = new Set(prev);
      if (next.has(weekNumber)) {
        next.delete(weekNumber);
      } else {
        next.add(weekNumber);
      }
      return next;
    });
  };

  const handleJumpToWeek = (weekNumber: number, scrollToCurriculum = false) => {
    setSelectedWeekNumber(weekNumber);
    setMonthFilter('all');
    setStatusFilter('all');
    setSearchQuery('');
    setExpandedWeeks((prev) => {
      const next = new Set(prev);
      next.add(weekNumber);
      return next;
    });
    setActiveTab('roadmap');
    if (scrollToCurriculum) {
      requestAnimationFrame(() => {
        curriculumRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setMonthFilter('all');
    setStatusFilter('all');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F7FA] dark:bg-[#090E1A] text-slate-900 dark:text-slate-100 transition-colors duration-200">
      <TopBar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onOpenExport={() => setIsExportOpen(true)}
      />

      <main className="flex-1 w-full max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
        {activeTab === 'roadmap' && (
          <>
            <RoadmapHero
              overallPercent={overallPercent}
              totalCompleted={totalCompleted}
              totalTopics={totalTopics}
              completedWeeks={completedWeeks}
              nextWeek={nextIncompleteWeek}
              onContinueWeek={(weekNum) => handleJumpToWeek(weekNum, true)}
              onOpenMonthly={() => setActiveTab('monthly')}
            />

            <JourneyMapStrip
              enrichedWeeks={enrichedWeeks}
              selectedWeekNumber={selectedWeekNumber}
              activeMonthFilter={monthFilter}
              onSelectWeek={(weekNum) => handleJumpToWeek(weekNum, false)}
              onSelectMonthFilter={setMonthFilter}
            />

            <div
              ref={curriculumRef}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start scroll-mt-6"
            >
              <div className="lg:col-span-7 xl:col-span-8 min-w-0">
                <WeekListTable
                  weeks={filteredWeeks}
                  completedSet={completedSet}
                  selectedWeekNumber={selectedWeekNumber}
                  expandedWeeks={expandedWeeks}
                  searchQuery={searchQuery}
                  monthFilter={monthFilter}
                  statusFilter={statusFilter}
                  isDark={isDark}
                  onToggleTheme={() => setIsDark((d) => !d)}
                  onSearchChange={setSearchQuery}
                  onMonthFilterChange={setMonthFilter}
                  onStatusFilterChange={setStatusFilter}
                  onClearFilters={handleClearFilters}
                  onSelectWeek={(weekNum) => setSelectedWeekNumber(weekNum)}
                  onToggleExpand={handleToggleExpand}
                  onToggleTopic={toggleTopic}
                  onToggleWeekAll={toggleWeekAll}
                />
              </div>

              <div className="lg:col-span-5 xl:col-span-4 min-w-0">
                <WeekInspector
                  week={selectedEnriched.week}
                  topics={selectedEnriched.topics}
                  completedSet={completedSet}
                  note={state.notesByWeek[selectedEnriched.week.weekNumber] ?? ''}
                  resources={state.resourcesByWeek[selectedEnriched.week.weekNumber] ?? []}
                  onToggleTopic={toggleTopic}
                  onToggleWeekAll={toggleWeekAll}
                  onAddCustomTopic={addCustomTopic}
                  onRemoveCustomTopic={removeCustomTopic}
                  onUpdateNote={updateWeekNote}
                  onAddResource={addResource}
                  onRemoveResource={removeResource}
                />
              </div>
            </div>
          </>
        )}

        {activeTab === 'monthly' && (
          <MonthlyOverviewView
            enrichedWeeks={enrichedWeeks}
            onJumpToWeek={(weekNum) => handleJumpToWeek(weekNum, true)}
          />
        )}

        {activeTab === 'notes' && (
          <StudyNotesView
            weeks={ROADMAP_WEEKS}
            notesByWeek={state.notesByWeek}
            resourcesByWeek={state.resourcesByWeek}
            onJumpToWeek={(weekNum) => handleJumpToWeek(weekNum, true)}
          />
        )}

        {activeTab === 'guide' && (
          <GuideAndExportView
            markdownPreview={markdownOutput}
            onResetProgress={resetProgress}
          />
        )}
      </main>

      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1424] mt-12">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
          <span>12-Week System Design Roadmap</span>
          <span>Progress, custom topics, and notes are stored locally in your browser.</span>
        </div>
      </footer>

      <ExportModal
        isOpen={isExportOpen}
        markdown={markdownOutput}
        onClose={() => setIsExportOpen(false)}
      />
    </div>
  );
}

export default App;
