import { ArrowRight, ExternalLink } from 'lucide-react';
import type { ResourceLink, RoadmapWeek } from '../types/roadmap';

interface StudyNotesViewProps {
  weeks: RoadmapWeek[];
  notesByWeek: Record<number, string>;
  resourcesByWeek: Record<number, ResourceLink[]>;
  onJumpToWeek: (weekNumber: number) => void;
}

export function StudyNotesView({
  weeks,
  notesByWeek,
  resourcesByWeek,
  onJumpToWeek,
}: StudyNotesViewProps) {
  const populatedWeeks = weeks.filter((week) => {
    const hasNote = (notesByWeek[week.weekNumber] ?? '').trim().length > 0;
    const hasRes = (resourcesByWeek[week.weekNumber] ?? []).length > 0;
    return hasNote || hasRes;
  });

  return (
    <section aria-label="Study notes and resources" className="space-y-6">
      <div className="max-w-2xl">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight [text-wrap:balance]">
          Study Notes & Reference Links
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
          All trade-off summaries, capacity calculations, and saved links recorded across your
          12-week roadmap appear here for focused review.
        </p>
      </div>

      {populatedWeeks.length === 0 ? (
        <div className="bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-slate-800 rounded-2xl p-12 text-center max-w-2xl">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            No study notes recorded yet
          </h2>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
            Select any week in the Roadmap tab to write architecture notes, bottleneck analyses, or
            bookmark system design papers and case studies.
          </p>
          <button
            type="button"
            onClick={() => onJumpToWeek(1)}
            className="mt-5 px-4 py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-500 rounded-lg transition-colors cursor-pointer"
          >
            Open Week 1 Notes
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {populatedWeeks.map((week) => {
            const note = (notesByWeek[week.weekNumber] ?? '').trim();
            const links = resourcesByWeek[week.weekNumber] ?? [];

            return (
              <article
                key={week.weekNumber}
                className="bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-slate-800 rounded-2xl p-6 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span>
                      Month {week.month} · Week {String(week.weekNumber).padStart(2, '0')}
                    </span>
                    <button
                      type="button"
                      onClick={() => onJumpToWeek(week.weekNumber)}
                      className="text-blue-700 dark:text-blue-400 hover:text-blue-900 dark:hover:text-blue-300 font-semibold inline-flex items-center gap-1 cursor-pointer"
                    >
                      Edit
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>

                  <h2 className="mt-1.5 font-display text-lg font-bold text-slate-900 dark:text-white">
                    {week.title}
                  </h2>

                  {note.length > 0 && (
                    <p className="mt-3 text-sm text-slate-700 dark:text-slate-300 whitespace-pre-wrap leading-relaxed">
                      {note}
                    </p>
                  )}

                  {links.length > 0 && (
                    <div className="mt-4 pt-3.5 border-t border-slate-100 dark:border-slate-800">
                      <h3 className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        Saved Links
                      </h3>
                      <ul className="mt-2 space-y-1.5">
                        {links.map((link) => (
                          <li key={link.id}>
                            <a
                              href={link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-sm text-blue-700 dark:text-blue-400 hover:text-blue-900 dark:hover:text-blue-300 hover:underline inline-flex items-center gap-1.5"
                            >
                              <span>{link.title}</span>
                              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
