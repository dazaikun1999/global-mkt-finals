import { useState } from 'react';
import { Download, Printer, X } from 'lucide-react';
import { CHAPTERS } from '../data';
import { ChapterId, ContentBlock } from '../types/study';

interface PrintExportModalProps {
  open: boolean;
  onClose: () => void;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function blocksToHtml(blocks: ContentBlock[]): string {
  return blocks
    .map((block) => {
      if (block.type === 'paragraph') {
        return `<p${block.italic ? ' style="font-style:italic;color:#555;"' : ''}>${
          block.lead ? `<strong>${escapeHtml(block.lead)}</strong> ` : ''
        }${escapeHtml(block.text)}</p>`;
      }
      if (block.type === 'note') {
        return `<p class="note">${escapeHtml(block.text)}</p>`;
      }
      if (block.type === 'list') {
        const tag = block.ordered ? 'ol' : 'ul';
        const items = block.items
          .map((item) => {
            const subs =
              item.subItems && item.subItems.length > 0
                ? `<ul>${item.subItems
                    .map(
                      (s) =>
                        `<li>${s.lead ? `<strong>${escapeHtml(s.lead)}</strong> ` : ''}${escapeHtml(
                          s.text
                        )}</li>`
                    )
                    .join('')}</ul>`
                : '';
            return `<li>${item.lead ? `<strong>${escapeHtml(item.lead)}</strong> ` : ''}${escapeHtml(
              item.text
            )}${subs}</li>`;
          })
          .join('');
        return `${block.heading ? `<h4>${escapeHtml(block.heading)}</h4>` : ''}<${tag}>${items}</${tag}>`;
      }
      if (block.type === 'table') {
        const head = block.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join('');
        const body = block.rows
          .map(
            (row) =>
              `<tr>${row.map((c) => `<td>${escapeHtml(c)}</td>`).join('')}</tr>`
          )
          .join('');
        return `<table>${block.caption ? `<caption>${escapeHtml(block.caption)}</caption>` : ''}<thead><tr>${head}</tr></thead><tbody>${body}</tbody></table>`;
      }
      if (block.type === 'matrix') {
        return `<table>${block.caption ? `<caption>${escapeHtml(block.caption)}</caption>` : ''}<thead><tr><th>${escapeHtml(
          block.cornerLabel
        )}</th><th>${escapeHtml(block.colHeaders[0])}</th><th>${escapeHtml(
          block.colHeaders[1]
        )}</th></tr></thead><tbody><tr><th>${escapeHtml(block.rowHeaders[0])}</th><td><strong>${escapeHtml(
          block.cells[0].title
        )}</strong><br/>${escapeHtml(block.cells[0].body)}</td><td><strong>${escapeHtml(
          block.cells[1].title
        )}</strong><br/>${escapeHtml(block.cells[1].body)}</td></tr><tr><th>${escapeHtml(
          block.rowHeaders[1]
        )}</th><td><strong>${escapeHtml(block.cells[2].title)}</strong><br/>${escapeHtml(
          block.cells[2].body
        )}${block.cells[2].examples ? `<br/><em>Examples: ${escapeHtml(block.cells[2].examples)}</em>` : ''}</td><td><strong>${escapeHtml(
          block.cells[3].title
        )}</strong><br/>${escapeHtml(block.cells[3].body)}${
          block.cells[3].examples ? `<br/><em>Examples: ${escapeHtml(block.cells[3].examples)}</em>` : ''
        }</td></tr></tbody></table>`;
      }
      return '';
    })
    .join('\n');
}

export function PrintExportModal({ open, onClose }: PrintExportModalProps) {
  const loadedChapters = CHAPTERS.filter((c) => !c.isStub);
  const [selectedIds, setSelectedIds] = useState<ChapterId[]>(
    loadedChapters.map((c) => c.id)
  );
  const [includeSummaries, setIncludeSummaries] = useState(false);

  if (!open) return null;

  const toggleChapter = (id: ChapterId) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleDownloadHtml = () => {
    const chosen = CHAPTERS.filter((c) => selectedIds.includes(c.id) && !c.isStub);
    const bodyHtml = chosen
      .map(
        (ch) => `
      <section class="chapter">
        <h1>CHAPTER ${ch.number}: ${escapeHtml(ch.title)}</h1>
        <p class="subtitle">${escapeHtml(ch.subtitle)} (${escapeHtml(ch.pdfPages)} · Q ${escapeHtml(
          ch.questionRange
        )})</p>
        ${ch.questions
          .map(
            (q) => `
          <article class="qa">
            <h3>${escapeHtml(q.id)}. ${escapeHtml(q.prompt)}</h3>
            ${
              includeSummaries
                ? `<p class="summary"><strong>Quick Recall:</strong> ${escapeHtml(q.summaryAnswer)}</p>`
                : ''
            }
            ${blocksToHtml(q.blocks)}
          </article>`
          )
          .join('\n')}
        <article class="qa">
          <h3>${escapeHtml(ch.summarySection.title)}</h3>
          <ul>
            ${ch.summarySection.questionsCovered
              .map(
                (item) =>
                  `<li><strong>${escapeHtml(item.id)}</strong> — ${escapeHtml(item.label)}</li>`
              )
              .join('')}
          </ul>
          <h4>Key Exam Summary &amp; Takeaways</h4>
          <ul>
            ${ch.summarySection.takeaways
              .map(
                (point) =>
                  `<li>${point.lead ? `<strong>${escapeHtml(point.lead)}</strong> ` : ''}${escapeHtml(
                    point.text
                  )}</li>`
              )
              .join('')}
          </ul>
        </article>
      </section>`
      )
      .join('\n');

    const fullDoc = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<title>Global Marketing — Exam Preparation Study Guide</title>
<style>
  body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; color: #161616; line-height: 1.55; max-width: 820px; margin: 0 auto; padding: 32px 24px; }
  h1 { font-size: 24px; margin: 28px 0 6px; border-bottom: 2px solid #161616; padding-bottom: 6px; }
  h3 { font-size: 16px; margin: 20px 0 8px; }
  h4 { font-size: 14px; margin: 12px 0 6px; }
  .subtitle { font-size: 13px; color: #555; margin: 0 0 18px; }
  .qa { margin-bottom: 22px; page-break-inside: avoid; }
  .summary, .note { background: #f5f2ed; padding: 8px 12px; border-radius: 6px; font-size: 13px; }
  table { width: 100%; border-collapse: collapse; margin: 10px 0 14px; font-size: 13px; }
  caption { text-align: left; font-weight: 600; margin-bottom: 4px; color: #333; }
  th, td { border: 1px solid #d4d0c8; padding: 7px 10px; vertical-align: top; text-align: left; }
  th { background: #f4f1ec; }
  ul, ol { margin: 6px 0 10px; padding-left: 22px; font-size: 14px; }
  li { margin-bottom: 4px; }
  @media print { body { padding: 0; } .chapter { page-break-after: always; } .chapter:last-child { page-break-after: auto; } }
</style>
</head>
<body>
  <header>
    <p style="font-size:12px;color:#666;margin:0;">Global Marketing (Global Edition) — Warren J. Keegan &amp; Mark C. Green</p>
    <h1 style="font-size:28px;border:none;margin-top:4px;">Exam Preparation Answer Sheet</h1>
  </header>
  ${bodyHtml}
</body>
</html>`;

    const blob = new Blob([fullDoc], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'global-marketing-study-guide.html';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="print-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-[28px] border border-black/[0.08] bg-[#FAF8F5] p-6 sm:p-7 shadow-2xl dark:border-white/[0.12] dark:bg-[#181B22]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#7B746B] dark:text-[#9D978E]">
              Export &amp; Print
            </p>
            <h2
              id="print-modal-title"
              className="mt-1 font-display text-2xl font-bold text-[#141413] dark:text-[#F3EFE9]"
            >
              Print-Ready Study Sheet
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F2EDE6] text-[#141413] hover:bg-[#E7E0D6] dark:bg-[#232833] dark:text-[#F3EFE9]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 space-y-2.5">
          <p className="text-xs font-semibold text-[#5C5750] dark:text-[#B9B3A9]">
            Select chapters to include
          </p>
          {CHAPTERS.map((ch) => {
            const checked = selectedIds.includes(ch.id);
            return (
              <label
                key={ch.id}
                className={`flex items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-sm ${
                  ch.isStub
                    ? 'cursor-not-allowed opacity-55 border-dashed border-black/[0.12] dark:border-white/[0.12]'
                    : 'border-black/[0.08] bg-white dark:border-white/[0.1] dark:bg-[#14171D]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    disabled={ch.isStub}
                    checked={!ch.isStub && checked}
                    onChange={() => toggleChapter(ch.id)}
                    className="h-4 w-4 accent-[#141413] dark:accent-[#F3EFE9]"
                  />
                  <div>
                    <p className="font-semibold text-[#141413] dark:text-[#F3EFE9]">
                      Chapter {ch.number}: {ch.shortTitle}
                    </p>
                    <p className="text-xs text-[#7B746B] dark:text-[#9D978E]">
                      {ch.isStub
                        ? `Stub — loads in Part 2 (${ch.questionRange})`
                        : `${ch.questions.length} Q&As · ${ch.pdfPages}`}
                    </p>
                  </div>
                </div>
              </label>
            );
          })}
        </div>

        <label className="mt-4 flex items-center gap-2.5 text-xs font-medium text-[#4A453E] dark:text-[#CFC9C0]">
          <input
            type="checkbox"
            checked={includeSummaries}
            onChange={(e) => setIncludeSummaries(e.target.checked)}
            className="h-4 w-4 accent-[#141413] dark:accent-[#F3EFE9]"
          />
          <span>Include Quick Recall summary line above each full answer</span>
        </label>

        <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
          <button
            type="button"
            disabled={selectedIds.length === 0}
            onClick={handleDownloadHtml}
            className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#141413] px-5 py-3 text-sm font-semibold text-[#FAF8F5] disabled:opacity-45 transition-transform hover:-translate-y-0.5 dark:bg-[#F3EFE9] dark:text-[#141413]"
          >
            <Download className="h-4 w-4" />
            <span>Download Print-Ready HTML</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onClose();
              window.setTimeout(() => window.print(), 120);
            }}
            className="flex items-center justify-center gap-2 rounded-full bg-[#F2EDE6] px-5 py-3 text-sm font-semibold text-[#141413] hover:bg-[#E7E0D6] dark:bg-[#232833] dark:text-[#F3EFE9]"
          >
            <Printer className="h-4 w-4" />
            <span>Print Page</span>
          </button>
        </div>
      </div>
    </div>
  );
}
