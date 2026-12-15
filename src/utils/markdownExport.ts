import type { RoadmapTopic, RoadmapUserState, RoadmapWeek } from '../types/roadmap';

export function buildAsciiProgressBar(percent: number, totalBlocks = 10): string {
  const filled = Math.round((Math.max(0, Math.min(100, percent)) / 100) * totalBlocks);
  return `[${'■'.repeat(filled)}${'□'.repeat(totalBlocks - filled)}]`;
}

export function getAllTopicsForWeek(
  week: RoadmapWeek,
  customTopicsByWeek: Record<number, RoadmapTopic[]>
): RoadmapTopic[] {
  const custom = customTopicsByWeek[week.weekNumber] ?? [];
  return [...week.topics, ...custom];
}

export function generateRoadmapMarkdown(
  weeks: RoadmapWeek[],
  state: RoadmapUserState
): string {
  const completedSet = new Set(state.completedTopicIds);
  const lines: string[] = [
    '# 12-Week System Design Roadmap',
    '',
    '| **Month** | **Week** | **Milestone** | **Topics** | **Progress** |',
    '|-----------|----------|---------------|------------|--------------|',
  ];

  for (const week of weeks) {
    const topics = getAllTopicsForWeek(week, state.customTopicsByWeek);
    const doneCount = topics.filter((t) => completedSet.has(t.id)).length;
    const weekPercent = topics.length > 0 ? Math.round((doneCount / topics.length) * 100) : 0;
    const isWeekDone = topics.length > 0 && doneCount === topics.length;
    const bar = buildAsciiProgressBar(weekPercent, 9);
    const topicCell = topics
      .map((t) => `${completedSet.has(t.id) ? '[x]' : '[ ]'} ${t.label}`)
      .join(' <br> ');

    lines.push(
      `| **Month ${week.month}** | **Week ${week.weekNumber}** | **${weekPercent}%** - **${bar} Week ${week.weekNumber} – ${week.title}** | ${topicCell} | ${isWeekDone ? '[x]' : '[ ]'} |`
    );
  }

  const notesEntries = weeks
    .map((w) => ({ week: w, note: (state.notesByWeek[w.weekNumber] ?? '').trim() }))
    .filter((entry) => entry.note.length > 0);

  if (notesEntries.length > 0) {
    lines.push('', '## Study Notes', '');
    for (const { week, note } of notesEntries) {
      lines.push(`### Week ${week.weekNumber} – ${week.title}`, '', note, '');
    }
  }

  return lines.join('\n');
}
