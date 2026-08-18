const {
  Document, Packer, Paragraph, TextRun, AlignmentType, TabStopType,
  PageNumber, Footer, Table, TableRow, TableCell, WidthType, BorderStyle,
  TableLayoutType, convertMillimetersToTwip
} = require("docx");

const PAGE_W = convertMillimetersToTwip(210);
const PAGE_H = convertMillimetersToTwip(297);
const M_TOP  = convertMillimetersToTwip(20);
const M_BOT  = convertMillimetersToTwip(20);
const M_LEFT = convertMillimetersToTwip(30);
const M_RIGHT= convertMillimetersToTwip(20);

const FONT = "Times New Roman";
const SZ   = 22;
const CLR  = "000000";

const SP_B = 60;
const SP_A = 60;
const LN   = 276;

const FIRST_INDENT = convertMillimetersToTwip(11);

const KHOAN_LEFT   = convertMillimetersToTwip(0);
const KHOAN_HANG   = convertMillimetersToTwip(12);
const DIEM_LEFT    = convertMillimetersToTwip(15);
const DIEM_HANG    = convertMillimetersToTwip(10);
const TDIEM_LEFT   = convertMillimetersToTwip(28);
const TDIEM_HANG   = convertMillimetersToTwip(13);

const MUC_I_LEFT   = convertMillimetersToTwip(0);
const MUC_I_HANG   = convertMillimetersToTwip(10);
const MUC_SO_LEFT  = convertMillimetersToTwip(10);
const MUC_SO_HANG  = convertMillimetersToTwip(8);
const MUC_CON_LEFT = convertMillimetersToTwip(18);
const MUC_CON_HANG = convertMillimetersToTwip(10);
const DIEM_NB_LEFT = convertMillimetersToTwip(28);
const DIEM_NB_HANG = convertMillimetersToTwip(8);
const BULLET_LEFT  = convertMillimetersToTwip(28);
const BULLET_HANG  = convertMillimetersToTwip(5);

const NONE_BORDER = { style: BorderStyle.NONE, size: 0, color: "FFFFFF" };
const NO_BORDERS  = { top: NONE_BORDER, bottom: NONE_BORDER, left: NONE_BORDER, right: NONE_BORDER };

function run(text, opts = {}) {
  return new TextRun(Object.assign({ text, font: FONT, size: SZ, color: CLR }, opts));
}

function bodyPara(text) {
  return new Paragraph({
    alignment: AlignmentType.JUSTIFIED,
    indent: { firstLine: FIRST_INDENT },
    spacing: { before: SP_B, after: SP_A, line: LN },
    children: [run(text)],
  });
}

function runsPara(children, opts = {}) {
  return new Paragraph(Object.assign({
    alignment: AlignmentType.JUSTIFIED,
    indent: { firstLine: FIRST_INDENT },
    spacing: { before: SP_B, after: SP_A, line: LN },
    children,
  }, opts));
}

function boldPara(text, alignment = AlignmentType.JUSTIFIED) {
  return new Paragraph({
    alignment,
    indent: { firstLine: FIRST_INDENT },
    spacing: { before: SP_B, after: SP_A, line: LN },
    children: [run(text, { bold: true })],
  });
}

function italicPara(text, alignment = AlignmentType.CENTER) {
  return new Paragraph({
    alignment,
    spacing: { before: SP_B, after: SP_A, line: LN },
    children: [run(text, { italics: true })],
  });
}

function centerPara(text, bold = false, size = SZ) {
  return new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: SP_B, after: SP_A, line: LN },
    children: [new TextRun({ text, font: FONT, size, bold, color: CLR })],
  });
}

function closingSlash() {
  return new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 120, after: SP_A, line: LN },
    children: [run("/.")],
  });
}

function spacer(before = 60, after = 60) {
  return new Paragraph({ spacing: { before, after }, children: [] });
}

function dieuHeading(num, title) {
  return new Paragraph({
    alignment: AlignmentType.LEFT,
    indent: { left: KHOAN_LEFT, hanging: KHOAN_HANG },
    spacing: { before: 180, after: SP_A, line: LN },
    keepNext: true,
    children: [
      run("ĐIỀU " + num + ". ", { bold: true }),
      run(title.toUpperCase(), { bold: true }),
    ],
  });
}

function khoanPara(num, text) {
  return new Paragraph({
    alignment: AlignmentType.JUSTIFIED,
    indent: { left: KHOAN_LEFT, hanging: KHOAN_HANG },
    spacing: { before: SP_B, after: SP_A, line: LN },
    tabStops: [{ type: TabStopType.LEFT, position: convertMillimetersToTwip(12) }],
    children: [run(num + "."), new TextRun({ text: "\t" }), run(text)],
  });
}

function khoanRuns(num, children) {
  return new Paragraph({
    alignment: AlignmentType.JUSTIFIED,
    indent: { left: KHOAN_LEFT, hanging: KHOAN_HANG },
    spacing: { before: SP_B, after: SP_A, line: LN },
    tabStops: [{ type: TabStopType.LEFT, position: convertMillimetersToTwip(12) }],
    children: [run(num + "."), new TextRun({ text: "\t" }), ...children],
  });
}

function diemPara(letter, text) {
  return new Paragraph({
    alignment: AlignmentType.JUSTIFIED,
    indent: { left: DIEM_LEFT, hanging: DIEM_HANG },
    spacing: { before: SP_B, after: SP_A, line: LN },
    tabStops: [{ type: TabStopType.LEFT, position: DIEM_LEFT }],
    children: [run(letter + "."), new TextRun({ text: "\t" }), run(text)],
  });
}

function dashPara(text) {
  return new Paragraph({
    alignment: AlignmentType.JUSTIFIED,
    indent: { left: DIEM_LEFT, hanging: DIEM_HANG },
    spacing: { before: SP_B, after: SP_A, line: LN },
    tabStops: [{ type: TabStopType.LEFT, position: DIEM_LEFT }],
    children: [run("–"), new TextRun({ text: "\t" }), run(text)],
  });
}

function tieuDiemPara(roman, text) {
  return new Paragraph({
    alignment: AlignmentType.JUSTIFIED,
    indent: { left: TDIEM_LEFT, hanging: TDIEM_HANG },
    spacing: { before: SP_B, after: SP_A, line: LN },
    tabStops: [{ type: TabStopType.LEFT, position: TDIEM_LEFT }],
    children: [run("(" + roman + ")"), new TextRun({ text: "\t" }), run(text)],
  });
}

function canCuLabel() {
  return new Paragraph({
    alignment: AlignmentType.JUSTIFIED,
    indent: { firstLine: FIRST_INDENT },
    spacing: { before: SP_B, after: SP_A, line: LN },
    children: [run("Căn cứ:", { italics: true })],
  });
}

function canCuLine(text) {
  return new Paragraph({
    alignment: AlignmentType.JUSTIFIED,
    indent: { left: convertMillimetersToTwip(11), hanging: convertMillimetersToTwip(5) },
    spacing: { before: SP_B, after: SP_A, line: LN },
    children: [run("– " + text, { italics: true })],
  });
}

function mucIHeading(roman, title) {
  return new Paragraph({
    alignment: AlignmentType.LEFT,
    indent: { left: MUC_I_LEFT, hanging: MUC_I_HANG },
    spacing: { before: 180, after: SP_A, line: LN },
    keepNext: true,
    tabStops: [{ type: TabStopType.LEFT, position: MUC_I_LEFT + MUC_I_HANG }],
    children: [run(roman + ".", { bold: true }), new TextRun({ text: "\t" }), run(title.toUpperCase(), { bold: true })],
  });
}

function mucSoHeading(num, title) {
  return new Paragraph({
    alignment: AlignmentType.LEFT,
    indent: { left: MUC_SO_LEFT, hanging: MUC_SO_HANG },
    spacing: { before: SP_B, after: SP_A, line: LN },
    keepNext: true,
    tabStops: [{ type: TabStopType.LEFT, position: MUC_SO_LEFT }],
    children: [run(num + ".", { bold: true }), new TextRun({ text: "\t" }), run(title, { bold: true })],
  });
}

function mucConHeading(num, title) {
  return new Paragraph({
    alignment: AlignmentType.LEFT,
    indent: { left: MUC_CON_LEFT, hanging: MUC_CON_HANG },
    spacing: { before: SP_B, after: SP_A, line: LN },
    keepNext: true,
    tabStops: [{ type: TabStopType.LEFT, position: MUC_CON_LEFT }],
    children: [run(num + ".", { bold: true }), new TextRun({ text: "\t" }), run(title, { bold: true })],
  });
}

function diemNBPara(letter, text) {
  return new Paragraph({
    alignment: AlignmentType.JUSTIFIED,
    indent: { left: DIEM_NB_LEFT, hanging: DIEM_NB_HANG },
    spacing: { before: SP_B, after: SP_A, line: LN },
    tabStops: [{ type: TabStopType.LEFT, position: DIEM_NB_LEFT }],
    children: [run(letter + ")"), new TextRun({ text: "\t" }), run(text)],
  });
}

function bulletPara(text) {
  return new Paragraph({
    alignment: AlignmentType.JUSTIFIED,
    indent: { left: BULLET_LEFT, hanging: BULLET_HANG },
    spacing: { before: SP_B, after: SP_A, line: LN },
    tabStops: [{ type: TabStopType.LEFT, position: BULLET_LEFT }],
    children: [run("–"), new TextRun({ text: "\t" }), run(text)],
  });
}

function tableWithHeader(headers, rows, widths) {
  const CELL_BORDER = { style: BorderStyle.SINGLE, size: 1, color: CLR };
  const CELL_BORDERS = { top: CELL_BORDER, bottom: CELL_BORDER, left: CELL_BORDER, right: CELL_BORDER };

  const headerRow = new TableRow({
    tableHeader: true,
    children: headers.map((h, i) => new TableCell({
      borders: CELL_BORDERS,
      width: widths ? { size: widths[i], type: WidthType.PERCENTAGE } : undefined,
      children: [new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: SP_B, after: SP_A, line: LN },
        children: [run(h, { bold: true })],
      })],
    })),
  });

  const dataRows = rows.map(r => new TableRow({
    children: r.map((c, i) => new TableCell({
      borders: CELL_BORDERS,
      width: widths ? { size: widths[i], type: WidthType.PERCENTAGE } : undefined,
      children: [new Paragraph({
        alignment: AlignmentType.LEFT,
        spacing: { before: SP_B, after: SP_A, line: LN },
        children: [run(c)],
      })],
    })),
  }));

  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    layout: TableLayoutType.FIXED,
    rows: [headerRow, ...dataRows],
  });
}

// Signature block supporting multiple heading lines per side.
function signatureBlockMulti(leftLines, leftSub, rightLines, rightSub) {
  const cell = (lines, sub) => new TableCell({
    width: { size: 50, type: WidthType.PERCENTAGE },
    borders: NO_BORDERS,
    children: [
      ...lines.map(t => new Paragraph({
        alignment: AlignmentType.CENTER, spacing: { after: 20, line: LN },
        children: [run(t, { bold: true })],
      })),
      new Paragraph({
        alignment: AlignmentType.CENTER, spacing: { after: 40, line: LN },
        children: [run(sub, { italics: true })],
      }),
      new Paragraph({ spacing: { before: 900, after: 0 }, children: [] }),
      new Paragraph({
        alignment: AlignmentType.CENTER, spacing: { before: 0, after: 0, line: LN },
        children: [run("[HỌ VÀ TÊN]")],
      }),
    ],
  });

  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    layout: TableLayoutType.FIXED,
    borders: {
      top: NONE_BORDER, bottom: NONE_BORDER, left: NONE_BORDER, right: NONE_BORDER,
      insideHorizontal: NONE_BORDER, insideVertical: NONE_BORDER,
    },
    rows: [new TableRow({ children: [cell(leftLines, leftSub), cell(rightLines, rightSub)] })],
  });
}

function signatureBlock1Party(title, sub) {
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    layout: TableLayoutType.FIXED,
    borders: {
      top: NONE_BORDER, bottom: NONE_BORDER, left: NONE_BORDER, right: NONE_BORDER,
      insideHorizontal: NONE_BORDER, insideVertical: NONE_BORDER,
    },
    rows: [new TableRow({
      children: [
        new TableCell({ width: { size: 50, type: WidthType.PERCENTAGE }, borders: NO_BORDERS, children: [new Paragraph({ children: [] })] }),
        new TableCell({
          width: { size: 50, type: WidthType.PERCENTAGE },
          borders: NO_BORDERS,
          children: [
            new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 40, line: LN }, children: [run(title, { bold: true })] }),
            new Paragraph({ alignment: AlignmentType.CENTER, spacing: { line: LN }, children: [run(sub, { italics: true })] }),
            new Paragraph({ spacing: { before: 700, after: 0 }, children: [] }),
          ],
        }),
      ],
    })],
  });
}

function buildDoc(children) {
  return new Document({
    styles: {
      default: {
        document: { run: { font: FONT, size: SZ, color: CLR } },
      },
    },
    sections: [{
      properties: {
        page: {
          size: { width: PAGE_W, height: PAGE_H },
          margin: { top: M_TOP, bottom: M_BOT, left: M_LEFT, right: M_RIGHT },
        },
        titlePage: true,
      },
      footers: {
        default: new Footer({
          children: [new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [new TextRun({ children: [PageNumber.CURRENT], font: FONT, size: SZ, color: CLR })],
          })],
        }),
      },
      children,
    }],
  });
}

module.exports = {
  Document, Packer, Paragraph, TextRun, AlignmentType, TabStopType, Table, TableRow,
  TableCell, WidthType, BorderStyle, TableLayoutType, convertMillimetersToTwip,
  FONT, SZ, CLR, SP_B, SP_A, LN, FIRST_INDENT, NO_BORDERS, NONE_BORDER,
  run, bodyPara, runsPara, boldPara, italicPara, centerPara, closingSlash, spacer,
  dieuHeading, khoanPara, khoanRuns, diemPara, dashPara, tieuDiemPara, canCuLabel, canCuLine,
  mucIHeading, mucSoHeading, mucConHeading, diemNBPara, bulletPara,
  tableWithHeader, signatureBlockMulti, signatureBlock1Party, buildDoc,
};
