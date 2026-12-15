interface SegmentedMeterProps {
  percent: number;
  segments?: number;
  size?: 'sm' | 'md';
  tone?: 'auto' | 'dark-surface';
  label?: string;
}

export function SegmentedMeter({
  percent,
  segments = 10,
  size = 'sm',
  tone = 'auto',
  label,
}: SegmentedMeterProps) {
  const clamped = Math.max(0, Math.min(100, percent));
  const filledCount = Math.round((clamped / 100) * segments);
  const isComplete = clamped === 100;

  const barHeight = size === 'md' ? 'h-3' : 'h-2';
  const barWidth = size === 'md' ? 'w-2' : 'w-1.5';

  return (
    <div
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label ?? `Progress ${clamped}%`}
      className="inline-flex items-center gap-[3px]"
    >
      {Array.from({ length: segments }).map((_, index) => {
        const isFilled = index < filledCount;
        let colorClass: string;
        if (isFilled) {
          colorClass = isComplete
            ? 'bg-emerald-500 dark:bg-emerald-400'
            : tone === 'dark-surface'
            ? 'bg-blue-400'
            : 'bg-blue-600 dark:bg-blue-400';
        } else {
          colorClass =
            tone === 'dark-surface'
              ? 'bg-slate-700/90'
              : 'bg-slate-200 dark:bg-slate-700/80';
        }

        return (
          <span
            key={index}
            aria-hidden="true"
            className={`${barHeight} ${barWidth} rounded-[1.5px] transition-colors duration-200 ${colorClass}`}
          />
        );
      })}
    </div>
  );
}
