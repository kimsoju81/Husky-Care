import {
  Document,
  Packer,
  Paragraph,
  Table,
  TableRow,
  TableCell,
  TextRun,
  WidthType,
  AlignmentType,
  BorderStyle,
  ShadingType,
} from 'docx';
import { MaintenanceRecordRow, OwnerProfile } from '../data/huskyData';

function triggerBlobDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function escapeHtml(text: string): string {
  return (text || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function exportRecordSheetToDocx(
  ownerProfile: OwnerProfile,
  rows: (MaintenanceRecordRow & { periodKey?: string })[],
  periodLabel: string,
  fileSuffix: string
): Promise<string> {
  const borderSpec = {
    style: BorderStyle.SINGLE,
    size: 4,
    color: 'CBD5E1',
  };
  const cellBorders = {
    top: borderSpec,
    bottom: borderSpec,
    left: borderSpec,
    right: borderSpec,
  };

  const todayDisplay = new Date().toLocaleDateString('ms-MY', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });

  // Jadual Maklumat Motosikal & Pemilik
  const infoTable = new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      new TableRow({
        children: [
          new TableCell({
            borders: cellBorders,
            shading: { fill: 'F8FAFC', type: ShadingType.CLEAR },
            width: { size: 22, type: WidthType.PERCENTAGE },
            children: [
              new Paragraph({
                children: [new TextRun({ text: 'Model Code', bold: true, size: 20 })],
              }),
            ],
          }),
          new TableCell({
            borders: cellBorders,
            width: { size: 28, type: WidthType.PERCENTAGE },
            children: [
              new Paragraph({
                children: [
                  new TextRun({ text: ownerProfile.modelCode || 'SYM Husky ADV 150', size: 20 }),
                ],
              }),
            ],
          }),
          new TableCell({
            borders: cellBorders,
            shading: { fill: 'F8FAFC', type: ShadingType.CLEAR },
            width: { size: 18, type: WidthType.PERCENTAGE },
            children: [
              new Paragraph({
                children: [new TextRun({ text: 'VIN / Casis', bold: true, size: 20 })],
              }),
            ],
          }),
          new TableCell({
            borders: cellBorders,
            width: { size: 32, type: WidthType.PERCENTAGE },
            children: [
              new Paragraph({
                children: [new TextRun({ text: ownerProfile.vinNumber || '-', size: 20 })],
              }),
            ],
          }),
        ],
      }),
      new TableRow({
        children: [
          new TableCell({
            borders: cellBorders,
            shading: { fill: 'F8FAFC', type: ShadingType.CLEAR },
            children: [
              new Paragraph({
                children: [new TextRun({ text: 'Customer Name', bold: true, size: 20 })],
              }),
            ],
          }),
          new TableCell({
            borders: cellBorders,
            children: [
              new Paragraph({
                children: [new TextRun({ text: ownerProfile.customerName || '-', size: 20 })],
              }),
            ],
          }),
          new TableCell({
            borders: cellBorders,
            shading: { fill: 'F8FAFC', type: ShadingType.CLEAR },
            children: [
              new Paragraph({
                children: [new TextRun({ text: 'TEL', bold: true, size: 20 })],
              }),
            ],
          }),
          new TableCell({
            borders: cellBorders,
            children: [
              new Paragraph({
                children: [new TextRun({ text: ownerProfile.telNumber || '-', size: 20 })],
              }),
            ],
          }),
        ],
      }),
    ],
  });

  // Baris pengepala jadual rekod
  const headerTitles = [
    { text: 'NO.', width: 7 },
    { text: 'Mileage (KM)', width: 14 },
    { text: 'Date', width: 15 },
    { text: 'Item (Repair / Maint.)', width: 24 },
    { text: 'Situation Description', width: 26 },
    { text: 'Personnel Signature', width: 14 },
  ];

  const headerRow = new TableRow({
    tableHeader: true,
    children: headerTitles.map(
      (col) =>
        new TableCell({
          borders: cellBorders,
          shading: { fill: 'E2E8F0', type: ShadingType.CLEAR },
          width: { size: col.width, type: WidthType.PERCENTAGE },
          children: [
            new Paragraph({
              alignment: AlignmentType.CENTER,
              children: [new TextRun({ text: col.text, bold: true, size: 19 })],
            }),
          ],
        })
    ),
  });

  const dataRows =
    rows.length > 0
      ? rows.map(
          (row, idx) =>
            new TableRow({
              children: [
                new TableCell({
                  borders: cellBorders,
                  children: [
                    new Paragraph({
                      alignment: AlignmentType.CENTER,
                      children: [new TextRun({ text: String(idx + 1), size: 19 })],
                    }),
                  ],
                }),
                new TableCell({
                  borders: cellBorders,
                  children: [
                    new Paragraph({
                      alignment: AlignmentType.CENTER,
                      children: [new TextRun({ text: row.mileage || '-', size: 19 })],
                    }),
                  ],
                }),
                new TableCell({
                  borders: cellBorders,
                  children: [
                    new Paragraph({
                      alignment: AlignmentType.CENTER,
                      children: [new TextRun({ text: row.date || '-', size: 19 })],
                    }),
                  ],
                }),
                new TableCell({
                  borders: cellBorders,
                  children: [
                    new Paragraph({
                      children: [new TextRun({ text: row.item || '-', size: 19 })],
                    }),
                  ],
                }),
                new TableCell({
                  borders: cellBorders,
                  children: [
                    new Paragraph({
                      children: [new TextRun({ text: row.description || '-', size: 19 })],
                    }),
                  ],
                }),
                new TableCell({
                  borders: cellBorders,
                  children: [
                    new Paragraph({
                      alignment: AlignmentType.CENTER,
                      children: [new TextRun({ text: row.signature || '-', size: 19 })],
                    }),
                  ],
                }),
              ],
            })
        )
      : [
          new TableRow({
            children: [
              new TableCell({
                borders: cellBorders,
                columnSpan: 6,
                children: [
                  new Paragraph({
                    alignment: AlignmentType.CENTER,
                    children: [
                      new TextRun({
                        text: 'Tiada rekod penyelenggaraan dimasukkan bagi tempoh ini.',
                        italics: true,
                        size: 19,
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        ];

  const recordsTable = new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [headerRow, ...dataRows],
  });

  const doc = new Document({
    sections: [
      {
        properties: {},
        children: [
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 60 },
            children: [
              new TextRun({
                text: 'SYM HUSKY CARE APP — MALAYSIA',
                bold: true,
                size: 28,
                color: '1E1B3A',
              }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 80 },
            children: [
              new TextRun({
                text: 'REPAIR & MAINTENANCE RECORD SHEET',
                bold: true,
                size: 24,
                color: '0369A1',
              }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 240 },
            children: [
              new TextRun({
                text: `Tempoh Rekod: ${periodLabel}   |   Tarikh Dijana: ${todayDisplay}`,
                size: 18,
                color: '475569',
              }),
            ],
          }),
          infoTable,
          new Paragraph({ text: '', spacing: { after: 180 } }),
          recordsTable,
          new Paragraph({
            spacing: { before: 320 },
            children: [
              new TextRun({
                text: `Jumlah Rekod: ${rows.length}   •   Dokumen Rasmi Log Penyelenggaraan SYM Husky Care App`,
                size: 17,
                italics: true,
                color: '64748B',
              }),
            ],
          }),
        ],
      },
    ],
  });

  const filename = `SYM-Husky-Record-Sheet-${fileSuffix}.docx`;
  const blob = await Packer.toBlob(doc);
  triggerBlobDownload(blob, filename);
  return filename;
}

export function exportRecordSheetToDoc(
  ownerProfile: OwnerProfile,
  rows: (MaintenanceRecordRow & { periodKey?: string })[],
  periodLabel: string,
  fileSuffix: string
): string {
  const todayDisplay = new Date().toLocaleDateString('ms-MY', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });

  const rowsHtml =
    rows.length > 0
      ? rows
          .map(
            (r, idx) => `
          <tr>
            <td style="text-align:center;">${idx + 1}</td>
            <td style="text-align:center;">${escapeHtml(r.mileage || '-')}</td>
            <td style="text-align:center;">${escapeHtml(r.date || '-')}</td>
            <td>${escapeHtml(r.item || '-')}</td>
            <td>${escapeHtml(r.description || '-')}</td>
            <td style="text-align:center;">${escapeHtml(r.signature || '-')}</td>
          </tr>`
          )
          .join('')
      : `<tr><td colspan="6" style="text-align:center;color:#64748b;padding:12px;">Tiada rekod penyelenggaraan bagi tempoh ini.</td></tr>`;

  const html = `<!DOCTYPE html>
<html xmlns:o="urn:schemas-microsoft-com:office:office"
      xmlns:w="urn:schemas-microsoft-com:office:word"
      xmlns="http://www.w3.org/TR/REC-html40" lang="ms">
<head>
  <meta charset="UTF-8" />
  <title>Repair &amp; Maintenance Record Sheet - SYM Husky</title>
  <style>
    body { font-family: Arial, Helvetica, sans-serif; color: #0f172a; margin: 24px; }
    h1 { font-size: 18pt; margin: 0; text-align: center; letter-spacing: 0.5px; }
    h2 { font-size: 13pt; margin: 4px 0 6px; text-align: center; color: #0369a1; }
    .meta-sub { font-size: 9.5pt; text-align: center; color: #475569; margin-bottom: 16px; }
    table { width: 100%; border-collapse: collapse; margin-bottom: 16px; font-size: 10pt; }
    th, td { border: 1px solid #94a3b8; padding: 6px 8px; vertical-align: top; }
    th { background-color: #e2e8f0; font-weight: bold; text-align: center; }
    .info-label { background-color: #f8fafc; font-weight: bold; width: 18%; }
    .footer { font-size: 9pt; color: #64748b; margin-top: 20px; border-top: 1px solid #cbd5e1; padding-top: 8px; }
  </style>
</head>
<body>
  <h1>SYM HUSKY CARE APP — MALAYSIA</h1>
  <h2>REPAIR &amp; MAINTENANCE RECORD SHEET</h2>
  <div class="meta-sub">Tempoh Rekod: ${escapeHtml(periodLabel)} &nbsp;|&nbsp; Tarikh Dijana: ${escapeHtml(todayDisplay)}</div>

  <table>
    <tr>
      <td class="info-label">Model Code</td>
      <td>${escapeHtml(ownerProfile.modelCode || 'SYM Husky ADV 150')}</td>
      <td class="info-label">VIN / Casis</td>
      <td>${escapeHtml(ownerProfile.vinNumber || '-')}</td>
    </tr>
    <tr>
      <td class="info-label">Customer Name</td>
      <td>${escapeHtml(ownerProfile.customerName || '-')}</td>
      <td class="info-label">TEL</td>
      <td>${escapeHtml(ownerProfile.telNumber || '-')}</td>
    </tr>
  </table>

  <table>
    <thead>
      <tr>
        <th style="width:6%;">NO.</th>
        <th style="width:14%;">Mileage (KM)</th>
        <th style="width:14%;">Date</th>
        <th style="width:24%;">Item (Repair / Maint.)</th>
        <th style="width:28%;">Situation Description</th>
        <th style="width:14%;">Personnel Signature</th>
      </tr>
    </thead>
    <tbody>
      ${rowsHtml}
    </tbody>
  </table>

  <div class="footer">
    Jumlah Rekod: ${rows.length} &bull; Dokumen Rasmi Log Penyelenggaraan SYM Husky Care App
  </div>
</body>
</html>`;

  const filename = `SYM-Husky-Record-Sheet-${fileSuffix}.doc`;
  const blob = new Blob(['\ufeff', html], { type: 'application/msword;charset=utf-8' });
  triggerBlobDownload(blob, filename);
  return filename;
}
