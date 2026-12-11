'use client';

import type { ReactElement } from 'react';

import { Button } from '@/components/ui/Button';
import { RESUME } from '@/data/resume';
import { useCanEmbedPdf } from '@/hooks/useCanEmbedPdf';
import { usePdfAvailable } from '@/hooks/usePdfAvailable';

/**
 * The filename the visitor saves, derived from the asset path rather than
 * written twice. A second literal here is how the saved file keeps the old name
 * after the path changes.
 */
const downloadFileName = (filePath: string): string =>
  filePath.slice(filePath.lastIndexOf('/') + 1);

/**
 * The embed frame. A4 — the committed file's page size,
 * `/MediaBox [0 0 594.96 841.92]` — so the slot reserves the document's exact
 * shape before it paints and contributes zero CLS.
 *
 * `max-h-[80vh]` is the ceiling. Without it the frame is 1086px tall at the
 * column's full 768px, which is taller than a laptop viewport: the visitor
 * scrolls the page to see a document that scrolls itself. Capped, the PDF's own
 * viewer scrolls inside a frame that always fits. Viewport units resolve at
 * first paint, so the cap costs no CLS either.
 *
 * Both values are arbitrary because no token expresses an aspect ratio or a
 * viewport fraction (docs/3-style-preference.md §9). The ratio is written as the
 * paper dimensions rather than `1/1.414`, which is the same number without
 * saying where it came from. Re-check it if the PDF is ever regenerated at US
 * Letter — that is `51/66`.
 *
 * Width comes from the page column in `ResumePage`, which every element on the
 * route shares. Sizing the frame independently is what left the action row
 * indented from the frame it belongs to.
 */
const EMBED_FRAME =
  'aspect-[210/297] max-h-[80vh] w-full overflow-hidden rounded-lg border border-border bg-surface';

/**
 * PDF Open Parameters, read by the browser's own viewer. The only lever we have
 * over how it renders — a PDF library would do more, and `2-architecture.md` §7
 * rules one out for a single embed.
 *
 * - `navpanes=0` hides Chromium's thumbnail sidebar, a vertical strip of page
 *   previews that was eating ~200px of the frame and leaving the document to
 *   render in what was left. This is the reason the parameters exist.
 * - `pagemode=none` is Firefox pdf.js's equivalent key. Chromium ignores it, and
 *   pdf.js ignores `navpanes`, so both are carried.
 * - `view=FitH` fits the page to the frame's width, so text is legible on
 *   arrival and the visitor scrolls inside the frame instead of zooming.
 *
 * No `toolbar=0`: the top bar carries zoom, rotate, print and download, and is
 * worth its ~40px.
 *
 * Applied **only** here. The standalone tab is exactly where someone wants the
 * full viewer, and a download does not care about a fragment.
 */
const VIEWER_PARAMS = '#navpanes=0&pagemode=none&view=FitH';

/**
 * The frame for both non-embed states. **Deliberately not aspect-locked.** The
 * lock exists to reserve space for a document that is arriving; where none is,
 * holding 1086px of empty rectangle around one sentence is the defect, not the
 * reservation.
 */
const PANEL_FRAME = 'w-full rounded-lg border border-border bg-surface p-6 text-center';

/** The browser has no inline PDF viewer. Not a fault — a capability difference. */
const CANNOT_EMBED = 'This browser cannot display the PDF inline.';

/**
 * The file itself is unreachable. Says so plainly: `<object>`'s native fallback
 * fires for this case too, and blaming the visitor's browser for a missing file
 * sends them to check a setting that was never the problem.
 */
const NOT_AVAILABLE = 'The resume file could not be loaded right now.';

/**
 * The `h2: View` section of `/resume` (docs/2-architecture.md §8,
 * docs/3-style-preference.md §6.7, docs/4-interaction-design.md §5.6).
 *
 * **Three states, two of which show no document.** The browser may have no PDF
 * viewer, or the file may be unreachable. They are different problems and carry
 * different copy — an earlier version gave both the capability wording, which
 * told a visitor to blame their browser for a deploy defect.
 *
 * **`<object>`, not `<iframe>` or `<embed>`.** It is the only one of the three
 * whose children render as fallback content when the resource cannot be
 * displayed, which keeps a last layer of degradation underneath both checks. It
 * needs an explicit accessible name — an unlabelled embedded region is announced
 * as "embedded object" and nothing more.
 *
 * **The fallback replaces the embed, never the section.** All three states keep
 * the same labelled region in the same place, so nothing about the page's shape
 * depends on the visitor's browser.
 *
 * **`aria-label`, not `aria-labelledby`.** This section has no heading — the
 * preview introduces itself and `2-architecture.md` §8's resume outline is `h1:
 * Resume` then `h2: Download`. A region still needs a name, and a dangling
 * `aria-labelledby` is worse than none: it resolves to empty and the section is
 * announced as an unnamed group.
 *
 * **The actions are unconditional and live beneath the frame.** They are the
 * page's one guarantee — the file is always one click away — so they
 * deliberately depend on neither hook. They share a row: View sits at the frame's
 * left edge, Download at its right, both flush with the document they act on.
 * Download is the row's single `primary` (`3-style-preference.md` §5.1); View is
 * `secondary`.
 *
 * **The download carries no type or size line.** The preview above it already
 * shows the visitor exactly what they are committing to, which is what
 * `1-prd.md` §3 asks for; repeating "PDF · 76 KB" beside a rendered PDF is
 * metadata for a document that is on screen.
 */
export const ResumeViewer = (): ReactElement => {
  const support = useCanEmbedPdf();
  const availability = usePdfAvailable(RESUME.filePath);

  // `'checking'` counts as available: collapsing the frame while the probe is in
  // flight would shift the layout on every load for a state that is transient.
  const isMissing = availability === 'missing';
  const canEmbed = support !== 'unsupported';

  return (
    <section aria-label="Resume preview">
      {isMissing || !canEmbed ? (
        // No `danger` styling in either case — §2.5 reserves it for form feedback.
        <div className={PANEL_FRAME}>
          <p className="text-body-sm text-fg-muted">
            {isMissing ? NOT_AVAILABLE : CANNOT_EMBED}
          </p>
        </div>
      ) : (
        <object
          data={`${RESUME.filePath}${VIEWER_PARAMS}`}
          type="application/pdf"
          aria-label={`Resume, ${RESUME.fileType}`}
          className={EMBED_FRAME}
        >
          {/* The browser's own last resort, below both checks. Worded for the
              resource failure, since that is what reaching here means. */}
          <p className="p-6 text-body-sm text-fg-muted">{NOT_AVAILABLE}</p>
        </object>
      )}

      {/* Bare paths, no viewer parameters — see `VIEWER_PARAMS`. */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
        <Button href={RESUME.filePath} external variant="secondary">
          {RESUME.viewLabel}
        </Button>

        <Button href={RESUME.filePath} download={downloadFileName(RESUME.filePath)}>
          {RESUME.downloadLabel}
        </Button>
      </div>
    </section>
  );
};
