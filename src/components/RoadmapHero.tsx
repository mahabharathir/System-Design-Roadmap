import { useState } from 'react';
import { ArrowRight, Layers } from 'lucide-react';
import { HERO_ARTWORK } from '../data/roadmapData';
import type { RoadmapWeek } from '../types/roadmap';

interface RoadmapHeroProps {
  overallPercent: number;
  totalCompleted: number;
  totalTopics: number;
  completedWeeks: number;
  nextWeek: RoadmapWeek;
  onContinueWeek: (weekNumber: number) => void;
  onOpenMonthly: () => void;
}

export function RoadmapHero({
  overallPercent,
  totalCompleted,
  totalTopics,
  completedWeeks,
  nextWeek,
  onContinueWeek,
  onOpenMonthly,
}: RoadmapHeroProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const radius = 26;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (overallPercent / 100) * circumference;

  return (
    <section
      aria-label="Roadmap overview"
      className="relative bg-[#0B1222] text-white rounded-2xl overflow-hidden border border-slate-800/80 shadow-sm"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between blueprint-grid relative z-10">
          <div>
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-slate-400 tracking-wide">
              <span>12-Week Curriculum</span>
              <span aria-hidden="true">·</span>
              <span>3 Progressive Phases</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{totalTopics} Study Topics</span>
            </div>

            <h1 className="mt-3.5 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white leading-[1.12] max-w-xl [text-wrap:balance]">
              System Design Engineering Roadmap
            </h1>

            <p className="mt-3.5 text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
              A structured twelve-week progression from operating systems and distributed storage to
              elastic scaling, fault-tolerant design patterns, and timed mock interviews.
            </p>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-800/90 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="relative w-16 h-16 shrink-0 flex items-center justify-center">
                <svg
                  className="w-16 h-16 -rotate-90"
                  viewBox="0 0 64 64"
                  aria-hidden="true"
                >
                  <circle
                    cx="32"
                    cy="32"
                    r={radius}
                    fill="none"
                    stroke="rgba(148, 163, 184, 0.2)"
                    strokeWidth="5"
                  />
                  <circle
                    cx="32"
                    cy="32"
                    r={radius}
                    fill="none"
                    stroke={overallPercent === 100 ? '#34D399' : '#60A5FA'}
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={dashOffset}
                    className="transition-[stroke-dashoffset] duration-300 ease-out"
                  />
                </svg>
                <span className="absolute font-mono text-xs font-semibold tabular-nums text-white">
                  {overallPercent}%
                </span>
              </div>

              <div>
                <div className="text-sm font-semibold text-white tabular-nums">
                  {totalCompleted} of {totalTopics} topics completed
                </div>
                <div className="mt-0.5 text-xs text-slate-400 tabular-nums">
                  {completedWeeks} of 12 weeks finished · Next up: Week{' '}
                  {String(nextWeek.weekNumber).padStart(2, '0')}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onContinueWeek(nextWeek.weekNumber)}
                className="px-4 py-2.5 text-sm font-semibold text-slate-950 bg-white hover:bg-slate-100 rounded-lg inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
              >
                <span>
                  {overallPercent === 100
                    ? 'Review Week 12'
                    : `Continue Week ${nextWeek.weekNumber}`}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onOpenMonthly}
                className="px-4 py-2.5 text-sm font-medium text-slate-200 hover:text-white border border-slate-700 hover:border-slate-500 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
              >
                Phase Overview
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 relative min-h-[220px] sm:min-h-[260px] lg:min-h-0 bg-[#0F192E] overflow-hidden">
          {!imgFailed ? (
            <img
              src={HERO_ARTWORK.src}
              alt={HERO_ARTWORK.alt}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover object-center lg:absolute lg:inset-0"
            />
          ) : (
            <div className="w-full h-full min-h-[220px] flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-slate-900 via-blue-950/70 to-slate-900 p-8 text-center">
              <Layers className="w-8 h-8 text-blue-400" />
              <span className="text-xs font-medium text-slate-300">
                Distributed Architecture Blueprint
              </span>
            </div>
          )}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#0B1222] to-transparent pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="lg:hidden absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#0B1222] to-transparent pointer-events-none"
          />
        </div>
      </div>
    </section>
  );
}
