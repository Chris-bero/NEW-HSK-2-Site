import { COURSE_CONFIG } from '../config/appConfig';
import { GrammarPointCard } from '../data/grammarCollectionData';
import { ChapterData } from '../types';

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export type DialoguesLayoutMode = 'standard' | 'compact-2col';

export interface ExportGrammarWordOptions {
  cards: GrammarPointCard[];
  scopeLabelAr: string;
  fileScopeTag: string;
  compact?: boolean;
  showPinyin?: boolean;
}

export interface ExportDialoguesWordOptions {
  chapters: ChapterData[];
  totalSentences: number;
  scopeLabelAr: string;
  fileScopeTag: string;
  layoutMode?: DialoguesLayoutMode;
  showPinyin?: boolean;
}

/**
 * Exports the Comprehensive Grammar Guide to a clean B&W A4 Portrait Microsoft Word (.doc) file.
 */
export function downloadGrammarWordDoc({
  cards,
  scopeLabelAr,
  fileScopeTag,
  compact = false,
  showPinyin = true,
}: ExportGrammarWordOptions): void {
  const cardsHtml = cards
    .map((card, index) => {
      let examplesTableHtml = '';

      if (compact) {
        const pairRows: string[] = [];
        for (let i = 0; i < card.examples.length; i += 2) {
          const left = card.examples[i];
          const right = card.examples[i + 1];
          pairRows.push(`
          <tr>
            <td class="ex-num">${i + 1}</td>
            <td class="ex-pair" dir="ltr">
              <div class="ex-hanzi-sm">${escapeHtml(left.hanzi)}</div>
              ${showPinyin ? `<div class="ex-pinyin-sm">${escapeHtml(left.pinyin)}</div>` : ''}
              <div class="ex-ar-sm">${escapeHtml(left.arabic)}</div>
            </td>
            <td class="ex-num">${right ? i + 2 : ''}</td>
            <td class="ex-pair" dir="ltr">
              ${
                right
                  ? `<div class="ex-hanzi-sm">${escapeHtml(right.hanzi)}</div>
                     ${showPinyin ? `<div class="ex-pinyin-sm">${escapeHtml(right.pinyin)}</div>` : ''}
                     <div class="ex-ar-sm">${escapeHtml(right.arabic)}</div>`
                  : ''
              }
            </td>
          </tr>`);
        }
        examplesTableHtml = `
          <table class="examples-table examples-table-compact" cellspacing="0" cellpadding="0">
            <thead>
              <tr>
                <th style="width:5%;">#</th>
                <th style="width:45%;">Chinese Example &amp; Meaning</th>
                <th style="width:5%;">#</th>
                <th style="width:45%;">Chinese Example &amp; Meaning</th>
              </tr>
            </thead>
            <tbody>
              ${pairRows.join('\n')}
            </tbody>
          </table>`;
      } else {
        const examplesRows = card.examples
          .map(
            (ex, exIdx) => `
          <tr>
            <td class="ex-num">${exIdx + 1}</td>
            <td class="ex-zh" dir="ltr">
              <div class="ex-hanzi">${escapeHtml(ex.hanzi)}</div>
              ${showPinyin ? `<div class="ex-pinyin">${escapeHtml(ex.pinyin)}</div>` : ''}
            </td>
            <td class="ex-ar">${escapeHtml(ex.arabic)}</td>
          </tr>`
          )
          .join('\n');

        examplesTableHtml = `
          <table class="examples-table" cellspacing="0" cellpadding="0">
            <thead>
              <tr>
                <th style="width:6%;">#</th>
                <th style="width:52%;">Chinese Example${showPinyin ? ' &amp; Pinyin' : ''}</th>
                <th style="width:42%;">Meaning / Translation</th>
              </tr>
            </thead>
            <tbody>
              ${examplesRows}
            </tbody>
          </table>`;
      }

      return `
      <div class="grammar-card${compact ? ' grammar-card-compact' : ''}">
        <div class="card-head">
          <span class="lesson-tag">${escapeHtml(card.lessonLabelZh)} · Chapter ${card.lessonId}</span>
          <span class="card-title">${index + 1}. ${escapeHtml(card.titleAr)}</span>
          <span class="card-title-zh" dir="ltr"> (${escapeHtml(card.titleZh)})</span>
        </div>
        <div class="card-body">
          <div class="formula-box">
            <strong>Structure / Pattern:</strong> <span dir="ltr" class="formula-text">${escapeHtml(card.formula)}</span>
          </div>
          <p class="explanation">${escapeHtml(card.explanationAr)}</p>
          <div class="trap-box">
            <strong>Exam Tip:</strong> ${escapeHtml(card.examTrapTipAr)}
          </div>
          ${examplesTableHtml}
        </div>
      </div>`;
    })
    .join('\n');

  const htmlDocument = `<!DOCTYPE html>
<html xmlns:o="urn:schemas-microsoft-com:office:office"
      xmlns:w="urn:schemas-microsoft-com:office:word"
      xmlns="http://www.w3.org/TR/REC-html40"
      lang="${escapeHtml(COURSE_CONFIG.language)}" dir="${COURSE_CONFIG.direction}">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(COURSE_CONFIG.levelTitle)} Comprehensive Grammar Guide — ${escapeHtml(COURSE_CONFIG.instructorName)}</title>
  <!--[if gte mso 9]>
  <xml>
    <w:WordDocument>
      <w:View>Print</w:View>
      <w:Zoom>100</w:Zoom>
      <w:DoNotOptimizeForBrowser/>
    </w:WordDocument>
  </xml>
  <![endif]-->
  <style>
    @page SectionGrammar {
      size: 210mm 297mm;
      mso-page-orientation: portrait;
      margin: ${compact ? '9mm 9mm 9mm 9mm' : '12mm 11mm 12mm 11mm'};
      mso-header-margin: 5mm;
      mso-footer-margin: 5mm;
    }
    div.SectionGrammar {
      page: SectionGrammar;
    }
    body {
      font-family: 'Calibri', 'Arial', 'Microsoft YaHei', sans-serif;
      color: #000000;
      background-color: #ffffff;
      margin: 0;
      padding: 0;
    }
    .doc-header {
      text-align: center;
      border-bottom: 1.5pt solid #000000;
      padding-bottom: 5pt;
      margin-bottom: ${compact ? '8pt' : '12pt'};
    }
    .doc-title {
      font-size: ${compact ? '13.5pt' : '15pt'};
      font-weight: bold;
      margin: 0 0 2.5pt 0;
    }
    .doc-subtitle {
      font-size: 9pt;
      margin: 0;
      color: #111111;
    }
    .grammar-card {
      border: 0.9pt solid #222222;
      margin-bottom: 11pt;
      page-break-inside: avoid;
    }
    .grammar-card-compact {
      margin-bottom: 7pt;
    }
    .card-head {
      background-color: #e5e7eb;
      border-bottom: 0.75pt solid #222222;
      padding: ${compact ? '3.5pt 6pt' : '5pt 8pt'};
      font-size: ${compact ? '9.5pt' : '10.5pt'};
      font-weight: bold;
    }
    .lesson-tag {
      display: inline-block;
      background-color: #ffffff;
      border: 0.6pt solid #222222;
      padding: 1pt 5pt;
      font-size: 8pt;
      margin-right: 6pt;
    }
    .card-title-zh {
      font-size: 9pt;
      font-weight: normal;
      color: #111111;
      font-family: 'KaiTi', 'SimSun', 'Microsoft YaHei', serif;
    }
    .card-body {
      padding: ${compact ? '5pt 6pt' : '7pt 8pt'};
    }
    .formula-box {
      background-color: #f3f4f6;
      border: 0.6pt solid #555555;
      padding: ${compact ? '3pt 6pt' : '4.5pt 7pt'};
      margin-bottom: ${compact ? '4pt' : '6pt'};
      font-size: ${compact ? '9pt' : '9.5pt'};
    }
    .formula-text {
      font-family: 'Microsoft YaHei', 'Arial', sans-serif;
      font-weight: bold;
    }
    .explanation {
      font-size: ${compact ? '8.8pt' : '9.5pt'};
      line-height: 1.45;
      margin: 0 0 ${compact ? '4pt' : '6pt'} 0;
    }
    .trap-box {
      border-left: 2.5pt solid #000000;
      background-color: #fafafa;
      padding: ${compact ? '3pt 6pt' : '4pt 7pt'};
      margin-bottom: ${compact ? '5pt' : '7pt'};
      font-size: ${compact ? '8.4pt' : '9pt'};
      line-height: 1.4;
    }
    table.examples-table {
      width: 100%;
      border-collapse: collapse;
      table-layout: fixed;
      direction: ltr;
    }
    table.examples-table th {
      border: 0.6pt solid #333333;
      background-color: #f3f4f6;
      padding: ${compact ? '2.5pt 4pt' : '3.5pt 5pt'};
      font-size: 8pt;
      text-align: center;
    }
    table.examples-table td {
      border: 0.6pt solid #333333;
      padding: ${compact ? '3pt 4.5pt' : '4pt 6pt'};
      vertical-align: top;
    }
    td.ex-num {
      text-align: center;
      font-size: 8pt;
      font-weight: bold;
      background-color: #f9fafb;
      vertical-align: middle;
    }
    td.ex-zh, td.ex-pair {
      text-align: left;
    }
    .ex-hanzi {
      font-size: 11pt;
      font-weight: bold;
      font-family: 'KaiTi', 'SimSun', 'Microsoft YaHei', serif;
    }
    .ex-hanzi-sm {
      font-size: 9.8pt;
      font-weight: bold;
      font-family: 'KaiTi', 'SimSun', 'Microsoft YaHei', serif;
    }
    .ex-pinyin {
      font-size: 8.5pt;
      color: #222222;
      font-family: 'Calibri', 'Arial', sans-serif;
      margin-top: 1.5pt;
    }
    .ex-pinyin-sm {
      font-size: 7.8pt;
      color: #222222;
      font-family: 'Calibri', 'Arial', sans-serif;
      margin-top: 1pt;
    }
    td.ex-ar {
      text-align: left;
      font-size: 9.2pt;
      vertical-align: middle;
    }
    .ex-ar-sm {
      font-size: 8.2pt;
      color: #111111;
      margin-top: 1.5pt;
    }
    .doc-footer {
      margin-top: 10pt;
      padding-top: 5pt;
      border-top: 0.75pt solid #333333;
      text-align: center;
      font-size: 8.5pt;
      color: #222222;
    }
  </style>
</head>
<body>
  <div class="SectionGrammar">
    <div class="doc-header">
      <p class="doc-title">${escapeHtml(COURSE_CONFIG.levelTitle)} Comprehensive Grammar Guide — ${escapeHtml(COURSE_CONFIG.instructorName)}</p>
      <p class="doc-subtitle">Scope: ${escapeHtml(scopeLabelAr)} &nbsp;|&nbsp; Total Grammar Rules: ${cards.length}${compact ? ' &nbsp;|&nbsp; Compact 2-Per-Line Layout' : ''}</p>
    </div>

    ${cardsHtml}

    <div class="doc-footer">
      ${escapeHtml(COURSE_CONFIG.displayTitle)} · Prepared by ${escapeHtml(COURSE_CONFIG.instructorName)} · Comprehensive Grammar Guide
    </div>
  </div>
</body>
</html>`;

  const blob = new Blob(['\ufeff', htmlDocument], {
    type: 'application/msword;charset=utf-8',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${COURSE_CONFIG.exportFilePrefix}_Grammar_${fileScopeTag}${compact ? '_Compact' : ''}.doc`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}

/**
 * Exports the Dialogues & Sentences Bank to a clean B&W A4 Portrait Word (.doc) file.
 * Supports both Standard (1 sentence/row) and Compact (2 Chinese sentences/row) layouts.
 */
export function downloadDialoguesWordDoc({
  chapters,
  totalSentences,
  scopeLabelAr,
  fileScopeTag,
  layoutMode = 'standard',
  showPinyin = true,
}: ExportDialoguesWordOptions): void {
  const isCompact2Col = layoutMode === 'compact-2col';

  const sectionsHtml = chapters
    .filter((ch) => ch.sentences.length > 0)
    .map((ch) => {
      if (isCompact2Col) {
        const pairedRows: string[] = [];
        for (let i = 0; i < ch.sentences.length; i += 2) {
          const left = ch.sentences[i];
          const right = ch.sentences[i + 1];
          pairedRows.push(`
          <tr>
            <td class="dlg-num">${i + 1}</td>
            <td class="dlg-cell-2col" dir="ltr">
              <div class="dlg-hanzi-sm">${escapeHtml(left.hanzi)}</div>
              ${showPinyin ? `<div class="dlg-pinyin-sm">${escapeHtml(left.pinyin)}</div>` : ''}
              <div class="dlg-ar-sm">${escapeHtml(left.arabic)}</div>
            </td>
            <td class="dlg-num">${right ? i + 2 : ''}</td>
            <td class="dlg-cell-2col" dir="ltr">
              ${
                right
                  ? `<div class="dlg-hanzi-sm">${escapeHtml(right.hanzi)}</div>
                     ${showPinyin ? `<div class="dlg-pinyin-sm">${escapeHtml(right.pinyin)}</div>` : ''}
                     <div class="dlg-ar-sm">${escapeHtml(right.arabic)}</div>`
                  : ''
              }
            </td>
          </tr>`);
        }

        return `
      <div class="chapter-section">
        <div class="chapter-heading">
          <span dir="ltr" class="ch-zh">第${ch.id}课</span>
          — Chapter ${ch.id}: ${escapeHtml(ch.subtitleAr)} (${ch.sentences.length} sentences)
        </div>
        <table class="dlg-table dlg-table-compact" cellspacing="0" cellpadding="0">
          <thead>
            <tr>
              <th style="width:5%;">#</th>
              <th style="width:45%;">Chinese Sentence${showPinyin ? ', Pinyin' : ''} &amp; Meaning</th>
              <th style="width:5%;">#</th>
              <th style="width:45%;">Chinese Sentence${showPinyin ? ', Pinyin' : ''} &amp; Meaning</th>
            </tr>
          </thead>
          <tbody>
            ${pairedRows.join('\n')}
          </tbody>
        </table>
      </div>`;
      }

      const rowsHtml = ch.sentences
        .map(
          (s, idx) => `
          <tr>
            <td class="dlg-num">${idx + 1}</td>
            <td class="dlg-zh" dir="ltr">
              <div class="dlg-hanzi">${escapeHtml(s.hanzi)}</div>
              ${showPinyin ? `<div class="dlg-pinyin">${escapeHtml(s.pinyin)}</div>` : ''}
            </td>
            <td class="dlg-ar">${escapeHtml(s.arabic)}</td>
          </tr>`
        )
        .join('\n');

      return `
      <div class="chapter-section">
        <div class="chapter-heading">
          <span dir="ltr" class="ch-zh">第${ch.id}课</span>
          — Chapter ${ch.id}: ${escapeHtml(ch.subtitleAr)} (${ch.sentences.length} sentences)
        </div>
        <table class="dlg-table" cellspacing="0" cellpadding="0">
          <thead>
            <tr>
              <th style="width:6%;">#</th>
              <th style="width:52%;">Chinese Sentence${showPinyin ? ' &amp; Pinyin' : ''}</th>
              <th style="width:42%;">Meaning / Translation</th>
            </tr>
          </thead>
          <tbody>
            ${rowsHtml}
          </tbody>
        </table>
      </div>`;
    })
    .join('\n');

  const htmlDocument = `<!DOCTYPE html>
<html xmlns:o="urn:schemas-microsoft-com:office:office"
      xmlns:w="urn:schemas-microsoft-com:office:word"
      xmlns="http://www.w3.org/TR/REC-html40"
      lang="${escapeHtml(COURSE_CONFIG.language)}" dir="${COURSE_CONFIG.direction}">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(COURSE_CONFIG.levelTitle)} Dialogues &amp; Sentences Bank — ${escapeHtml(COURSE_CONFIG.instructorName)}</title>
  <!--[if gte mso 9]>
  <xml>
    <w:WordDocument>
      <w:View>Print</w:View>
      <w:Zoom>100</w:Zoom>
      <w:DoNotOptimizeForBrowser/>
    </w:WordDocument>
  </xml>
  <![endif]-->
  <style>
    @page SectionDialogues {
      size: 210mm 297mm;
      mso-page-orientation: portrait;
      margin: ${isCompact2Col ? '9mm 9mm 9mm 9mm' : '12mm 11mm 12mm 11mm'};
      mso-header-margin: 5mm;
      mso-footer-margin: 5mm;
    }
    div.SectionDialogues {
      page: SectionDialogues;
    }
    body {
      font-family: 'Calibri', 'Arial', 'Microsoft YaHei', sans-serif;
      color: #000000;
      background-color: #ffffff;
      margin: 0;
      padding: 0;
    }
    .doc-header {
      text-align: center;
      border-bottom: 1.5pt solid #000000;
      padding-bottom: 5pt;
      margin-bottom: ${isCompact2Col ? '8pt' : '12pt'};
    }
    .doc-title {
      font-size: ${isCompact2Col ? '13.5pt' : '15pt'};
      font-weight: bold;
      margin: 0 0 2.5pt 0;
    }
    .doc-subtitle {
      font-size: 9pt;
      margin: 0;
      color: #111111;
    }
    .chapter-section {
      margin-top: ${isCompact2Col ? '7pt' : '10pt'};
      margin-bottom: ${isCompact2Col ? '7pt' : '10pt'};
    }
    .chapter-heading {
      background-color: #e5e7eb;
      border: 0.75pt solid #222222;
      border-bottom: none;
      padding: ${isCompact2Col ? '3.5pt 6pt' : '5pt 8pt'};
      font-size: ${isCompact2Col ? '9.5pt' : '10.5pt'};
      font-weight: bold;
      page-break-after: avoid;
    }
    .ch-zh {
      font-family: 'KaiTi', 'SimSun', 'Microsoft YaHei', serif;
    }
    table.dlg-table {
      width: 100%;
      border-collapse: collapse;
      table-layout: fixed;
      direction: ltr;
    }
    table.dlg-table thead {
      display: table-header-group;
    }
    table.dlg-table tr {
      page-break-inside: avoid;
    }
    table.dlg-table th {
      border: 0.75pt solid #222222;
      background-color: #f3f4f6;
      padding: ${isCompact2Col ? '2.5pt 4pt' : '4pt 5pt'};
      font-size: 8pt;
      font-weight: bold;
      text-align: center;
    }
    table.dlg-table td {
      border: 0.75pt solid #333333;
      padding: ${isCompact2Col ? '3pt 4.5pt' : '4pt 6pt'};
      vertical-align: top;
    }
    td.dlg-num {
      text-align: center;
      font-size: 8pt;
      font-weight: bold;
      background-color: #f9fafb;
      vertical-align: middle;
    }
    td.dlg-zh, td.dlg-cell-2col {
      text-align: left;
    }
    .dlg-hanzi {
      font-size: 11.5pt;
      font-weight: bold;
      font-family: 'KaiTi', 'SimSun', 'Microsoft YaHei', serif;
    }
    .dlg-hanzi-sm {
      font-size: 9.8pt;
      font-weight: bold;
      font-family: 'KaiTi', 'SimSun', 'Microsoft YaHei', serif;
    }
    .dlg-pinyin {
      font-size: 8.5pt;
      color: #222222;
      font-family: 'Calibri', 'Arial', sans-serif;
      margin-top: 1.5pt;
    }
    .dlg-pinyin-sm {
      font-size: 7.8pt;
      color: #222222;
      font-family: 'Calibri', 'Arial', sans-serif;
      margin-top: 1pt;
    }
    td.dlg-ar {
      text-align: left;
      font-size: 9.3pt;
      vertical-align: middle;
    }
    .dlg-ar-sm {
      font-size: 8.2pt;
      color: #111111;
      margin-top: 1.5pt;
    }
    .doc-footer {
      margin-top: 10pt;
      padding-top: 5pt;
      border-top: 0.75pt solid #333333;
      text-align: center;
      font-size: 8.5pt;
      color: #222222;
    }
  </style>
</head>
<body>
  <div class="SectionDialogues">
    <div class="doc-header">
      <p class="doc-title">${escapeHtml(COURSE_CONFIG.levelTitle)} Dialogues &amp; Sentences Bank — ${escapeHtml(COURSE_CONFIG.instructorName)}</p>
      <p class="doc-subtitle">Scope: ${escapeHtml(scopeLabelAr)} &nbsp;|&nbsp; Total Sentences: ${totalSentences}${isCompact2Col ? ' &nbsp;|&nbsp; Compact 2 Sentences / Line' : ''}</p>
    </div>

    ${sectionsHtml}

    <div class="doc-footer">
      ${escapeHtml(COURSE_CONFIG.displayTitle)} · Prepared by ${escapeHtml(COURSE_CONFIG.instructorName)} · Dialogues &amp; Sentences Bank
    </div>
  </div>
</body>
</html>`;

  const blob = new Blob(['\ufeff', htmlDocument], {
    type: 'application/msword;charset=utf-8',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${COURSE_CONFIG.exportFilePrefix}_Dialogues_${fileScopeTag}${isCompact2Col ? '_2PerLine' : ''}.doc`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}
