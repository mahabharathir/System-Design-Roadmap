import { useState, type FormEvent } from 'react';
import { ExternalLink, Layers, Plus, Trash2 } from 'lucide-react';
import type { ResourceLink, RoadmapTopic, RoadmapWeek } from '../types/roadmap';
import { getMonthMeta } from '../data/roadmapData';
import { SegmentedMeter } from './SegmentedMeter';

interface WeekInspectorProps {
  week: RoadmapWeek;
  topics: RoadmapTopic[];
  completedSet: Set<string>;
  note: string;
  resources: ResourceLink[];
  onToggleTopic: (topicId: string) => void;
  onToggleWeekAll: (topicIds: string[], markComplete: boolean) => void;
  onAddCustomTopic: (weekNumber: number, label: string) => void;
  onRemoveCustomTopic: (weekNumber: number, topicId: string) => void;
  onUpdateNote: (weekNumber: number, note: string) => void;
  onAddResource: (weekNumber: number, title: string, url: string) => void;
  onRemoveResource: (weekNumber: number, resourceId: string) => void;
}

export function WeekInspector({
  week,
  topics,
  completedSet,
  note,
  resources,
  onToggleTopic,
  onToggleWeekAll,
  onAddCustomTopic,
  onRemoveCustomTopic,
  onUpdateNote,
  onAddResource,
  onRemoveResource,
}: WeekInspectorProps) {
  const [newTopicText, setNewTopicText] = useState('');
  const [resourceTitle, setResourceTitle] = useState('');
  const [resourceUrl, setResourceUrl] = useState('');
  const [showResourceForm, setShowResourceForm] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  const monthMeta = getMonthMeta(week.month);
  const completedCount = topics.filter((t) => completedSet.has(t.id)).length;
  const percent = topics.length > 0 ? Math.round((completedCount / topics.length) * 100) : 0;
  const isComplete = topics.length > 0 && completedCount === topics.length;
  const topicIds = topics.map((t) => t.id);

  const handleTopicSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!newTopicText.trim()) return;
    onAddCustomTopic(week.weekNumber, newTopicText);
    setNewTopicText('');
  };

  const handleResourceSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!resourceTitle.trim() || !resourceUrl.trim()) return;
    onAddResource(week.weekNumber, resourceTitle, resourceUrl);
    setResourceTitle('');
    setResourceUrl('');
    setShowResourceForm(false);
  };

  return (
    <aside
      aria-label={`Week ${week.weekNumber} details`}
      className="bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-slate-800 rounded-2xl overflow-hidden divide-y divide-slate-200 dark:divide-slate-800 lg:sticky lg:top-6"
    >
      <div className="relative bg-[#0B1222] text-white overflow-hidden">
        <div className="absolute inset-0">
          {!imgFailed ? (
            <img
              key={monthMeta.imageSrc}
              src={monthMeta.imageSrc}
              alt={monthMeta.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover object-center opacity-50"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-slate-900 via-blue-950/80 to-slate-900 flex items-center justify-end p-6">
              <Layers className="w-10 h-10 text-blue-400/40" />
            </div>
          )}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0B1222] via-[#0B1222]/80 to-[#0B1222]/45"
          />
        </div>

        <div className="relative z-10 p-5">
          <div className="flex items-center justify-between gap-2 text-xs text-slate-300">
            <div className="flex items-center gap-2">
              <span>Month {week.month}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">
                Week {String(week.weekNumber).padStart(2, '0')}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono font-semibold tabular-nums text-white">
                {percent}%
              </span>
              <SegmentedMeter
                percent={percent}
                segments={8}
                tone="dark-surface"
                label={`Week ${week.weekNumber} completion ${percent}%`}
              />
            </div>
          </div>

          <h2 className="mt-3 font-display text-xl font-bold text-white leading-snug tracking-tight">
            {week.title}
          </h2>
          <p className="mt-1.5 text-sm text-slate-300 leading-relaxed">{week.summary}</p>

          <div className="mt-4 pt-3.5 border-t border-white/15 flex items-center justify-between gap-3">
            <span className="text-xs font-mono tabular-nums text-slate-300">
              {completedCount} of {topics.length} topics checked
            </span>
            <button
              type="button"
              onClick={() => onToggleWeekAll(topicIds, !isComplete)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isComplete
                  ? 'bg-white/15 text-white hover:bg-white/25'
                  : 'bg-white text-slate-950 hover:bg-slate-100'
              }`}
            >
              {isComplete ? 'Uncheck all' : 'Complete week'}
            </button>
          </div>
        </div>
      </div>

      <div className="p-5">
        <h3 className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
          Topic Checklist
        </h3>
        <ul className="mt-3 space-y-1.5">
          {topics.map((topic) => {
            const checked = completedSet.has(topic.id);
            return (
              <li key={topic.id} className="flex items-start justify-between gap-2 group">
                <label className="flex items-start gap-2.5 py-1.5 flex-1 min-w-0 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => onToggleTopic(topic.id)}
                    className="mt-0.5 w-4 h-4 rounded border-slate-300 dark:border-slate-600 text-blue-600 focus:ring-blue-600 cursor-pointer shrink-0 accent-blue-600"
                  />
                  <span
                    className={`text-sm leading-snug ${
                      checked
                        ? 'line-through text-slate-400 dark:text-slate-500'
                        : 'text-slate-700 dark:text-slate-200'
                    }`}
                  >
                    {topic.label}
                  </span>
                </label>
                {topic.isCustom && (
                  <button
                    type="button"
                    onClick={() => onRemoveCustomTopic(week.weekNumber, topic.id)}
                    aria-label={`Remove custom topic ${topic.label}`}
                    className="mt-1 p-1.5 text-slate-400 hover:text-red-600 dark:hover:text-red-400 rounded transition-colors cursor-pointer shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </li>
            );
          })}
        </ul>

        <form onSubmit={handleTopicSubmit} className="mt-4 flex items-center gap-2">
          <input
            type="text"
            value={newTopicText}
            onChange={(e) => setNewTopicText(e.target.value)}
            placeholder="Add custom topic or drill..."
            aria-label="Add custom topic"
            className="flex-1 min-w-0 h-9 px-3 text-sm bg-slate-50 dark:bg-[#0B1222] border border-slate-200 dark:border-slate-700/80 rounded-lg text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:bg-white dark:focus:bg-[#0B1222] focus:border-blue-600 dark:focus:border-blue-400 focus:outline-none transition-colors"
          />
          <button
            type="submit"
            disabled={!newTopicText.trim()}
            className="h-9 px-3 text-xs font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed rounded-lg inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            Add
          </button>
        </form>
      </div>

      <div className="p-5">
        <div className="flex items-baseline justify-between gap-2">
          <label
            htmlFor={`week-note-${week.weekNumber}`}
            className="font-display text-sm font-bold text-slate-900 dark:text-slate-100"
          >
            Study Notes & Trade-offs
          </label>
          <span className="text-xs text-slate-400 dark:text-slate-500">Saved locally</span>
        </div>
        <textarea
          id={`week-note-${week.weekNumber}`}
          rows={4}
          value={note}
          onChange={(e) => onUpdateNote(week.weekNumber, e.target.value)}
          placeholder="Capture key architectures, bottlenecks, capacity math, or mock interview takeaways..."
          className="mt-2.5 w-full p-3 text-sm bg-slate-50 dark:bg-[#0B1222] border border-slate-200 dark:border-slate-700/80 rounded-lg text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:bg-white dark:focus:bg-[#0B1222] focus:border-blue-600 dark:focus:border-blue-400 focus:outline-none resize-y leading-relaxed transition-colors"
        />
      </div>

      <div className="p-5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
            Saved Resources
          </h3>
          <button
            type="button"
            onClick={() => setShowResourceForm((v) => !v)}
            className="text-xs font-semibold text-blue-700 dark:text-blue-400 hover:text-blue-900 dark:hover:text-blue-300 cursor-pointer whitespace-nowrap"
          >
            {showResourceForm ? 'Cancel' : 'Add link'}
          </button>
        </div>

        {showResourceForm && (
          <form onSubmit={handleResourceSubmit} className="mt-3 space-y-2">
            <input
              type="text"
              value={resourceTitle}
              onChange={(e) => setResourceTitle(e.target.value)}
              placeholder="Resource title (e.g. Designing Data-Intensive Apps)"
              aria-label="Resource title"
              className="w-full h-9 px-3 text-sm bg-slate-50 dark:bg-[#0B1222] border border-slate-200 dark:border-slate-700/80 rounded-lg text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:bg-white dark:focus:bg-[#0B1222] focus:border-blue-600 dark:focus:border-blue-400 focus:outline-none"
            />
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={resourceUrl}
                onChange={(e) => setResourceUrl(e.target.value)}
                placeholder="https://..."
                aria-label="Resource URL"
                className="flex-1 min-w-0 h-9 px-3 text-sm bg-slate-50 dark:bg-[#0B1222] border border-slate-200 dark:border-slate-700/80 rounded-lg text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:bg-white dark:focus:bg-[#0B1222] focus:border-blue-600 dark:focus:border-blue-400 focus:outline-none"
              />
              <button
                type="submit"
                disabled={!resourceTitle.trim() || !resourceUrl.trim()}
                className="h-9 px-3 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-500 disabled:opacity-40 rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
              >
                Save link
              </button>
            </div>
          </form>
        )}

        {resources.length === 0 ? (
          <p className="mt-2.5 text-xs text-slate-500 dark:text-slate-400">
            No reference links saved for Week {week.weekNumber} yet.
          </p>
        ) : (
          <ul className="mt-3 space-y-2">
            {resources.map((res) => (
              <li key={res.id} className="flex items-center justify-between gap-2 text-sm">
                <a
                  href={res.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 dark:text-blue-400 hover:text-blue-900 dark:hover:text-blue-300 hover:underline inline-flex items-center gap-1.5 min-w-0 truncate"
                >
                  <span className="truncate">{res.title}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                </a>
                <button
                  type="button"
                  onClick={() => onRemoveResource(week.weekNumber, res.id)}
                  aria-label={`Remove ${res.title}`}
                  className="p-1 text-slate-400 hover:text-red-600 dark:hover:text-red-400 cursor-pointer shrink-0"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </aside>
  );
}
