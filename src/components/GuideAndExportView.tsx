import { useState } from 'react';
import { Check, Copy, Download, RotateCcw } from 'lucide-react';

interface GuideAndExportViewProps {
  markdownPreview: string;
  onResetProgress: () => void;
}

export function GuideAndExportView({
  markdownPreview,
  onResetProgress,
}: GuideAndExportViewProps) {
  const [copied, setCopied] = useState(false);
  const [confirmingReset, setConfirmingReset] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(markdownPreview);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked
    }
  };

  const handleDownload = () => {
    const blob = new Blob([markdownPreview], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'system-design-roadmap.md';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <section aria-label="How to use this roadmap" className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      <div className="lg:col-span-5 space-y-6">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight [text-wrap:balance]">
            How to Track Your Progress
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            This interactive workspace mirrors the 12-Week System Design Roadmap repository, saving
            your topic checkoffs, custom drills, study notes, and reference links automatically in
            your browser.
          </p>
        </div>

        <div className="bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-slate-800 rounded-2xl divide-y divide-slate-200 dark:divide-slate-800">
          <div className="p-5">
            <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white">
              01. Check Off Completed Topics
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Expand any week in the Roadmap view or use the Week Inspector panel to check off
              individual topics. Monthly percentages and the 12-week journey map update instantly.
            </p>
          </div>
          <div className="p-5">
            <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white">
              02. Customize Your Learning Path
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Add extra practice questions, whiteboard drills, architecture notes, and external
              reading links to any week as you prepare for system design interviews.
            </p>
          </div>
          <div className="p-5">
            <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white">
              03. Sync Back to GitHub Markdown
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Copy or download the live Markdown table on the right to keep your forked GitHub
              repository README synchronized with checked boxes and ASCII milestone bars.
            </p>
          </div>
        </div>

        <div className="bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-slate-800 rounded-2xl p-5">
          <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white">
            Reset Study Data
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Clear all checked topics, custom items, notes, and saved links stored locally in this
            browser.
          </p>
          <div className="mt-4 flex items-center gap-3">
            {!confirmingReset ? (
              <button
                type="button"
                onClick={() => setConfirmingReset(true)}
                className="px-4 py-2 text-sm font-medium text-red-700 dark:text-red-400 bg-white dark:bg-[#0B1222] border border-red-200 dark:border-red-900/60 hover:bg-red-50 dark:hover:bg-red-950/40 rounded-lg inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Reset progress
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => {
                    onResetProgress();
                    setConfirmingReset(false);
                  }}
                  className="px-4 py-2 text-sm font-semibold text-white bg-red-600 hover:bg-red-700 rounded-lg transition-colors cursor-pointer"
                >
                  Confirm reset
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmingReset(false)}
                  className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 rounded-lg transition-colors cursor-pointer"
                >
                  Cancel
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="lg:col-span-7">
        <div className="bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-slate-800 rounded-2xl overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                Live GitHub Markdown Output
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Reflects your current checkoffs, custom topics, and notes
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopy}
                className="px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 rounded-lg inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
              >
                {copied ? (
                  <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                {copied ? 'Copied' : 'Copy Markdown'}
              </button>
              <button
                type="button"
                onClick={handleDownload}
                className="px-3 py-1.5 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-500 rounded-lg inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" />
                Download .md
              </button>
            </div>
          </div>

          <pre className="p-5 text-xs font-mono text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-[#0B1222] overflow-x-auto leading-relaxed max-h-[540px] overflow-y-auto">
            {markdownPreview}
          </pre>
        </div>
      </div>
    </section>
  );
}
