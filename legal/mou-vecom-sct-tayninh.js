/**
 * Sinh file MOU (Biên bản ghi nhớ hợp tác) giữa
 * Sở Công Thương tỉnh Tây Ninh và Hiệp hội Thương mại điện tử Việt Nam (VECOM).
 *
 * Chạy: NODE_PATH=<đường dẫn node_modules> node legal/mou-vecom-sct-tayninh.js
 */
const {
  Document, Packer, Paragraph, TextRun, AlignmentType, TabStopType,
  PageNumber, Footer, Table, TableRow, TableCell, WidthType, BorderStyle,
  TableLayoutType, convertMillimetersToTwip
} = require("docx");
const fs = require("fs");

// ── Khổ giấy & lề ────────────────────────────────────────────────────────────
const PAGE_W = convertMillimetersToTwip(210);
const PAGE_H = convertMillimetersToTwip(297);
const M_TOP = convertMillimetersToTwip(20);
const M_BOT = convertMillimetersToTwip(20);
const M_LEFT = convertMillimetersToTwip(30);
const M_RIGHT = convertMillimetersToTwip(20);

// ── Phông chữ ────────────────────────────────────────────────────────────────
const FONT = "Times New Roman";
const SZ = 22;        // 11pt
const CLR = "000000";

// ── Giãn cách ────────────────────────────────────────────────────────────────
const SP_B = 60, SP_A = 60, LN = 276;

// ── Thụt lề ──────────────────────────────────────────────────────────────────
const FIRST_INDENT = convertMillimetersToTwip(11);
const KHOAN_LEFT = convertMillimetersToTwip(0);
const KHOAN_HANG = convertMillimetersToTwip(12);
const DIEM_LEFT = convertMillimetersToTwip(15);
const DIEM_HANG = convertMillimetersToTwip(10);

const NONE_BORDER = { style: BorderStyle.NONE, size: 0, color: "FFFFFF" };
const NO_BORDERS = { top: NONE_BORDER, bottom: NONE_BORDER, left: NONE_BORDER, right: NONE_BORDER };

// ── Tiện ích: **in đậm** trong chuỗi ─────────────────────────────────────────
function runs(text, opts = {}) {
  return text.split("**").map((chunk, i) =>
    new TextRun({
      text: chunk, font: FONT, size: SZ, color: CLR,
      bold: opts.bold || i % 2 === 1,
      italics: !!opts.italics,
    })
  ).filter(r => r !== null);
}

// ── Helper dùng chung ────────────────────────────────────────────────────────
function bodyPara(text) {
  return new Paragraph({
    alignment: AlignmentType.JUSTIFIED,
    indent: { firstLine: FIRST_INDENT },
    spacing: { before: SP_B, after: SP_A, line: LN },
    children: runs(text),
  });
}

function infoPara(text) {
  return new Paragraph({
    alignment: AlignmentType.JUSTIFIED,
    indent: { left: FIRST_INDENT },
    spacing: { before: SP_B, after: SP_A, line: LN },
    children: runs(text),
  });
}

function italicPara(text, alignment = AlignmentType.CENTER) {
  return new Paragraph({
    alignment,
    spacing: { before: SP_B, after: SP_A, line: LN },
    children: runs(text, { italics: true }),
  });
}

function centerPara(text, bold = false, size = SZ) {
  return new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: SP_B, after: SP_A, line: LN },
    children: [new TextRun({ text, font: FONT, size, bold, color: CLR })],
  });
}

function boldPara(text, alignment = AlignmentType.JUSTIFIED) {
  return new Paragraph({
    alignment,
    spacing: { before: SP_B, after: SP_A, line: LN },
    children: runs(text, { bold: true }),
  });
}

function closingSlash() {
  return new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 120, after: SP_A, line: LN },
    children: [new TextRun({ text: "/.", font: FONT, size: SZ, color: CLR })],
  });
}

function spacer(before = 60, after = 60) {
  return new Paragraph({ spacing: { before, after }, children: [] });
}

// ── Helper Nhóm A (ĐIỀU / Khoản / Điểm) ──────────────────────────────────────
function dieuHeading(num, title) {
  return new Paragraph({
    alignment: AlignmentType.LEFT,
    indent: { left: KHOAN_LEFT, hanging: KHOAN_HANG },
    spacing: { before: 160, after: SP_A, line: LN },
    children: [
      new TextRun({ text: "ĐIỀU " + num + ". ", font: FONT, size: SZ, bold: true, color: CLR }),
      new TextRun({ text: title.toUpperCase(), font: FONT, size: SZ, bold: true, color: CLR }),
    ],
  });
}

function khoanPara(num, text) {
  return new Paragraph({
    alignment: AlignmentType.JUSTIFIED,
    indent: { left: KHOAN_LEFT, hanging: KHOAN_HANG },
    spacing: { before: SP_B, after: SP_A, line: LN },
    tabStops: [{ type: TabStopType.LEFT, position: convertMillimetersToTwip(12) }],
    children: [
      new TextRun({ text: num + ".", font: FONT, size: SZ, color: CLR }),
      new TextRun({ text: "\t" }),
      ...runs(text),
    ],
  });
}

function diemPara(letter, text) {
  return new Paragraph({
    alignment: AlignmentType.JUSTIFIED,
    indent: { left: DIEM_LEFT, hanging: DIEM_HANG },
    spacing: { before: SP_B, after: SP_A, line: LN },
    tabStops: [{ type: TabStopType.LEFT, position: DIEM_LEFT }],
    children: [
      new TextRun({ text: letter + ".", font: FONT, size: SZ, color: CLR }),
      new TextRun({ text: "\t" }),
      ...runs(text),
    ],
  });
}

function canCuLabel() {
  return new Paragraph({
    alignment: AlignmentType.JUSTIFIED,
    indent: { firstLine: FIRST_INDENT },
    spacing: { before: SP_B, after: SP_A, line: LN },
    children: [new TextRun({ text: "Căn cứ:", font: FONT, size: SZ, color: CLR, italics: true })],
  });
}

function canCuLine(text) {
  return new Paragraph({
    alignment: AlignmentType.JUSTIFIED,
    indent: { left: convertMillimetersToTwip(11), hanging: convertMillimetersToTwip(5) },
    spacing: { before: SP_B, after: SP_A, line: LN },
    children: [new TextRun({ text: "– " + text, font: FONT, size: SZ, color: CLR, italics: true })],
  });
}

// ── Khối ký hai Bên ──────────────────────────────────────────────────────────
function sigCell(lines) {
  return new TableCell({
    width: { size: 50, type: WidthType.PERCENTAGE },
    borders: NO_BORDERS,
    children: [
      ...lines.map(l => new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 20, after: 20, line: LN },
        children: [new TextRun({
          text: l.text, font: FONT, size: SZ, color: CLR,
          bold: !!l.bold, italics: !!l.italics,
        })],
      })),
      new Paragraph({ spacing: { before: 900, after: 0 }, children: [] }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 20, after: 20, line: LN },
        children: [new TextRun({ text: "[Họ và tên]", font: FONT, size: SZ, color: CLR, bold: true })],
      }),
    ],
  });
}

function signatureBlock2Parties(leftLines, rightLines) {
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    layout: TableLayoutType.FIXED,
    borders: {
      top: NONE_BORDER, bottom: NONE_BORDER, left: NONE_BORDER, right: NONE_BORDER,
      insideHorizontal: NONE_BORDER, insideVertical: NONE_BORDER,
    },
    rows: [new TableRow({ children: [sigCell(leftLines), sigCell(rightLines)] })],
  });
}

// ── Nội dung văn bản ─────────────────────────────────────────────────────────
const children = [
  centerPara("CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM", true),
  centerPara("Độc lập – Tự do – Hạnh phúc", true),
  centerPara("───────────────"),
  spacer(),
  centerPara("BIÊN BẢN GHI NHỚ HỢP TÁC", true, 28),
  italicPara("(Memorandum of Understanding – MOU)"),
  centerPara("Số: [●]/2026/MOU-SCTTN-VECOM"),
  italicPara("V/v Hợp tác thúc đẩy phát triển thương mại điện tử trên địa bàn tỉnh Tây Ninh giai đoạn 2027 – 2030"),
  spacer(),

  canCuLabel(),
  canCuLine("Bộ luật Dân sự số 91/2015/QH13;"),
  canCuLine("Luật Thương mại số 36/2005/QH11;"),
  canCuLine("Luật Thương mại điện tử số 122/2025/QH15, có hiệu lực từ ngày 01/7/2026;"),
  canCuLine("Nghị định số 126/2024/NĐ-CP ngày 08/10/2024 của Chính phủ quy định về tổ chức, hoạt động và quản lý hội;"),
  canCuLine("Quyết định số 1568/QĐ-BCT ngày 03/6/2025 của Bộ Công Thương phê duyệt Kế hoạch tổng thể phát triển thương mại điện tử quốc gia giai đoạn 2026 – 2030;"),
  canCuLine("[Quyết định số …/QĐ-UBND ngày …/…/… của Ủy ban nhân dân tỉnh Tây Ninh quy định chức năng, nhiệm vụ, quyền hạn và cơ cấu tổ chức của Sở Công Thương tỉnh Tây Ninh];"),
  canCuLine("[Điều lệ Hiệp hội Thương mại điện tử Việt Nam được phê duyệt tại Quyết định số …/QĐ-BNV ngày …/…/…];"),
  canCuLine("Nhu cầu và khả năng thực tế của các Bên."),
  spacer(),

  bodyPara("Hôm nay, ngày 05 tháng 9 năm 2026, tại [Tên địa điểm], [Địa chỉ], trong khuôn khổ [Tên sự kiện], chúng tôi gồm:"),

  boldPara("BÊN A: SỞ CÔNG THƯƠNG TỈNH TÂY NINH (\"**Bên A**\")"),
  infoPara("Địa chỉ: [Địa chỉ trụ sở]"),
  infoPara("Người đại diện: [Họ và tên] — Chức vụ: [Giám đốc / Phó Giám đốc]"),
  infoPara("Điện thoại: [●] — Thư điện tử: [●]"),
  infoPara("[Văn bản ủy quyền số … ngày …/…/… (nếu có)]"),

  boldPara("BÊN B: HIỆP HỘI THƯƠNG MẠI ĐIỆN TỬ VIỆT NAM (\"**Bên B**\")"),
  infoPara("Tên giao dịch tiếng Anh: Vietnam E-commerce Association (\"**VECOM**\")"),
  infoPara("Địa chỉ: [Địa chỉ trụ sở chính theo Điều lệ Hiệp hội]"),
  infoPara("Người đại diện: [Họ và tên] — Chức vụ: [Chủ tịch / Phó Chủ tịch]"),
  infoPara("Điện thoại: [●] — Thư điện tử: [●]"),
  infoPara("[Văn bản ủy quyền số … ngày …/…/… (nếu có)]"),

  bodyPara("Bên A và Bên B gọi riêng là một \"**Bên**\" và gọi chung là \"**các Bên**\"."),
  bodyPara("Trên cơ sở chức năng, nhiệm vụ, quyền hạn và nhu cầu hợp tác của mỗi Bên, các Bên thống nhất ký kết Biên bản ghi nhớ hợp tác này (\"**Biên bản ghi nhớ**\") với các nội dung sau:"),

  // ĐIỀU 1
  dieuHeading(1, "Mục đích và nguyên tắc hợp tác"),
  khoanPara("1.1", "Biên bản ghi nhớ ghi nhận thiện chí và định hướng hợp tác giữa các Bên nhằm thúc đẩy phát triển thương mại điện tử (\"**TMĐT**\") trên địa bàn tỉnh Tây Ninh (\"**Tỉnh**\"), nâng cao năng lực chuyển đổi số, năng lực kinh doanh trực tuyến và năng lực xuất khẩu cho doanh nghiệp, hợp tác xã và hộ kinh doanh của Tỉnh trong giai đoạn 2027 – 2030."),
  khoanPara("1.2", "Các Bên hợp tác trên nguyên tắc tự nguyện, bình đẳng, thiện chí, cùng có lợi, phù hợp với chức năng, nhiệm vụ, quyền hạn của mỗi Bên và quy định của pháp luật Việt Nam."),
  khoanPara("1.3", "Biên bản ghi nhớ mang tính định hướng khung. Nội dung, quy mô, tiến độ, phân công nhiệm vụ và kinh phí của từng hoạt động cụ thể sẽ được các Bên thống nhất bằng văn bản riêng dưới hình thức kế hoạch, chương trình, đề án, hợp đồng hoặc thỏa thuận hợp tác (\"**Văn kiện triển khai**\")."),

  // ĐIỀU 2
  dieuHeading(2, "Nội dung hợp tác"),
  khoanPara("2.1", "Phối hợp triển khai các hoạt động TMĐT trên địa bàn Tỉnh giai đoạn 2027 – 2030, bao gồm nhưng không giới hạn ở tuyên truyền và phổ biến pháp luật về TMĐT, đào tạo – tập huấn, tư vấn chuyển đổi số, khảo sát – đánh giá hiện trạng TMĐT của Tỉnh và tham vấn chính sách."),
  khoanPara("2.2", "Phối hợp đề xuất và xây dựng phương án tổ chức sự kiện Go Global 2027 với quy mô lớn, kết hợp chương trình kết nối giao thương trực tiếp giữa doanh nghiệp và nhà mua hàng (\"**1:1 Matching**\"), nhằm hỗ trợ doanh nghiệp của Tỉnh kết nối với nhà mua hàng quốc tế và mở rộng thị trường xuất khẩu."),
  khoanPara("2.3", "Hỗ trợ doanh nghiệp, hợp tác xã và hộ kinh doanh trên địa bàn Tỉnh tham gia, vận hành và phát triển kinh doanh trên các nền tảng, sàn giao dịch TMĐT trong nước và xuyên biên giới, tập trung vào các nhóm ngành hàng trọng điểm, có lợi thế và tiềm năng xuất khẩu của Tỉnh."),
  khoanPara("2.4", "Các nội dung hợp tác khác phù hợp với mục đích tại Điều 1 và được các Bên thống nhất bằng văn bản."),
  khoanPara("2.5", "Danh mục hoạt động, quy mô, địa điểm, thời gian, đơn vị chủ trì, đơn vị phối hợp và nguồn kinh phí của từng nội dung nêu tại Điều này được xác định tại Văn kiện triển khai tương ứng."),

  // ĐIỀU 3
  dieuHeading(3, "Quyền và nghĩa vụ của Bên A"),
  khoanPara("3.1", "Bên A có các quyền sau:"),
  diemPara("a", "Đề xuất nội dung, quy mô và thứ tự ưu tiên của các hoạt động hợp tác phù hợp với định hướng phát triển kinh tế – xã hội và kế hoạch phát triển TMĐT của Tỉnh;"),
  diemPara("b", "Yêu cầu Bên B cung cấp thông tin, tài liệu và báo cáo kết quả liên quan đến các hoạt động hợp tác;"),
  diemPara("c", "Tham gia giám sát, đánh giá kết quả thực hiện các hoạt động hợp tác;"),
  diemPara("d", "Các quyền khác theo quy định của pháp luật và theo Văn kiện triển khai."),
  khoanPara("3.2", "Bên A có các nghĩa vụ sau:"),
  diemPara("a", "Làm đầu mối kết nối Bên B với các cơ quan, đơn vị, địa phương trên địa bàn Tỉnh và cộng đồng doanh nghiệp của Tỉnh;"),
  diemPara("b", "Cung cấp thông tin, dữ liệu và định hướng về nhóm ngành hàng trọng điểm của Tỉnh trong phạm vi được phép cung cấp theo quy định của pháp luật;"),
  diemPara("c", "Hỗ trợ công tác truyền thông, vận động doanh nghiệp tham gia các hoạt động hợp tác;"),
  diemPara("d", "Xem xét lồng ghép các nội dung hợp tác vào kế hoạch, chương trình, đề án phát triển TMĐT của Tỉnh và bố trí nguồn lực theo thẩm quyền, phù hợp với quy định của pháp luật về ngân sách nhà nước;"),
  diemPara("e", "Cử đầu mối phối hợp theo Điều 5 và thực hiện các nghĩa vụ khác theo Văn kiện triển khai."),

  // ĐIỀU 4
  dieuHeading(4, "Quyền và nghĩa vụ của Bên B"),
  khoanPara("4.1", "Bên B có các quyền sau:"),
  diemPara("a", "Sử dụng thông tin, tài liệu do Bên A cung cấp cho mục đích thực hiện Biên bản ghi nhớ;"),
  diemPara("b", "Chủ động huy động hội viên, chuyên gia, đối tác, nền tảng TMĐT và các nguồn lực xã hội hóa hợp pháp để triển khai các hoạt động hợp tác;"),
  diemPara("c", "Đề xuất với Bên A và các cơ quan có thẩm quyền của Tỉnh các giải pháp, cơ chế nhằm thúc đẩy phát triển TMĐT trên địa bàn Tỉnh;"),
  diemPara("d", "Các quyền khác theo quy định của pháp luật và theo Văn kiện triển khai."),
  khoanPara("4.2", "Bên B có các nghĩa vụ sau:"),
  diemPara("a", "Chủ trì xây dựng và gửi Bên A khung nội dung, kế hoạch triển khai các hoạt động nêu tại Điều 2;"),
  diemPara("b", "Bố trí chuyên gia, giảng viên, tài liệu, giải pháp công nghệ và mạng lưới đối tác để hỗ trợ doanh nghiệp của Tỉnh;"),
  diemPara("c", "Kết nối doanh nghiệp của Tỉnh với các sàn giao dịch TMĐT, nền tảng TMĐT xuyên biên giới, nhà mua hàng quốc tế và các tổ chức xúc tiến thương mại;"),
  diemPara("d", "Báo cáo Bên A kết quả thực hiện các hoạt động hợp tác theo định kỳ hoặc theo yêu cầu hợp lý của Bên A;"),
  diemPara("e", "Cử đầu mối phối hợp theo Điều 5 và thực hiện các nghĩa vụ khác theo Văn kiện triển khai."),

  // ĐIỀU 5
  dieuHeading(5, "Cơ chế phối hợp và tổ chức thực hiện"),
  khoanPara("5.1", "Mỗi Bên cử một (01) đơn vị hoặc cá nhân làm đầu mối phối hợp và thông báo bằng văn bản cho Bên kia trong thời hạn [15] ngày kể từ ngày ký Biên bản ghi nhớ. Việc thay đổi đầu mối phải được thông báo bằng văn bản."),
  khoanPara("5.2", "Các Bên tổ chức họp định kỳ [06] tháng một lần hoặc họp đột xuất theo đề nghị của một Bên để rà soát tiến độ, đánh giá kết quả và thống nhất giải pháp cho các vướng mắc phát sinh."),
  khoanPara("5.3", "Chậm nhất ngày [30/11] hằng năm, các Bên trao đổi và thống nhất kế hoạch hợp tác của năm kế tiếp làm cơ sở xây dựng Văn kiện triển khai."),
  khoanPara("5.4", "Văn kiện triển khai được ký kết theo Biên bản ghi nhớ này là bộ phận không tách rời của Biên bản ghi nhớ. Trường hợp có mâu thuẫn, Văn kiện triển khai được ưu tiên áp dụng đối với nội dung mà Văn kiện đó điều chỉnh."),

  // ĐIỀU 6
  dieuHeading(6, "Kinh phí thực hiện"),
  khoanPara("6.1", "Mỗi Bên tự chịu chi phí hoạt động thường xuyên của mình phát sinh trong quá trình thực hiện Biên bản ghi nhớ, trừ trường hợp các Bên có thỏa thuận khác bằng văn bản."),
  khoanPara("6.2", "Kinh phí của từng hoạt động cụ thể được xác định tại Văn kiện triển khai tương ứng, trên cơ sở nguồn ngân sách bố trí theo thẩm quyền, nguồn xã hội hóa, nguồn tài trợ và các nguồn hợp pháp khác."),
  khoanPara("6.3", "Biên bản ghi nhớ không làm phát sinh nghĩa vụ tài chính của bất kỳ Bên nào đối với Bên kia."),

  // ĐIỀU 7
  dieuHeading(7, "Truyền thông và sử dụng tên, nhận diện"),
  khoanPara("7.1", "Việc sử dụng tên, biểu trưng (logo) và bộ nhận diện của một Bên trong tài liệu, ấn phẩm, sản phẩm truyền thông phải được Bên đó chấp thuận trước bằng văn bản và chỉ trong phạm vi các hoạt động thuộc Biên bản ghi nhớ."),
  khoanPara("7.2", "Các Bên phối hợp trong hoạt động truyền thông về kết quả hợp tác. Không Bên nào được nhân danh Bên kia phát ngôn hoặc cam kết với bên thứ ba nếu không được Bên kia chấp thuận bằng văn bản."),

  // ĐIỀU 8
  dieuHeading(8, "Bảo mật thông tin"),
  khoanPara("8.1", "Mỗi Bên có trách nhiệm bảo mật thông tin, tài liệu, dữ liệu do Bên kia cung cấp hoặc có được trong quá trình hợp tác và chỉ sử dụng cho mục đích thực hiện Biên bản ghi nhớ."),
  khoanPara("8.2", "Nghĩa vụ bảo mật không áp dụng đối với thông tin đã được công bố công khai không do lỗi của Bên tiếp nhận, thông tin do Bên tiếp nhận tự có một cách hợp pháp, hoặc thông tin phải cung cấp theo yêu cầu của cơ quan nhà nước có thẩm quyền hoặc theo quy định của pháp luật."),
  khoanPara("8.3", "Nghĩa vụ bảo mật tại Điều này có giá trị ràng buộc đối với các Bên và tiếp tục có hiệu lực trong [02] năm kể từ ngày Biên bản ghi nhớ hết hiệu lực hoặc chấm dứt."),

  // ĐIỀU 9
  dieuHeading(9, "Hiệu lực, sửa đổi và chấm dứt"),
  khoanPara("9.1", "Biên bản ghi nhớ có hiệu lực kể từ ngày ký đến hết ngày 31 tháng 12 năm 2030, trừ trường hợp chấm dứt trước thời hạn theo Khoản 9.3."),
  khoanPara("9.2", "Mọi sửa đổi, bổ sung Biên bản ghi nhớ phải được lập thành văn bản và có chữ ký của người đại diện có thẩm quyền của các Bên."),
  khoanPara("9.3", "Một Bên có quyền chấm dứt Biên bản ghi nhớ bằng thông báo gửi Bên kia trước ít nhất [30] ngày. Các Bên cũng có thể chấm dứt Biên bản ghi nhớ vào bất kỳ thời điểm nào theo thỏa thuận bằng văn bản."),
  khoanPara("9.4", "Việc hết hiệu lực hoặc chấm dứt Biên bản ghi nhớ không làm ảnh hưởng đến hiệu lực của các Văn kiện triển khai đang có hiệu lực, trừ trường hợp các Bên có thỏa thuận khác."),

  // ĐIỀU 10
  dieuHeading(10, "Điều khoản chung"),
  khoanPara("10.1", "Biên bản ghi nhớ thể hiện thiện chí và định hướng hợp tác của các Bên. Ngoài các Điều 7, Điều 8 và Điều 10, các nội dung còn lại của Biên bản ghi nhớ không tạo lập quyền và nghĩa vụ pháp lý ràng buộc; quyền và nghĩa vụ ràng buộc của các Bên phát sinh theo từng Văn kiện triển khai được ký kết."),
  khoanPara("10.2", "Không Bên nào được chuyển giao quyền và nghĩa vụ theo Biên bản ghi nhớ cho bên thứ ba nếu không có chấp thuận trước bằng văn bản của Bên kia."),
  khoanPara("10.3", "Mọi vướng mắc phát sinh trong quá trình thực hiện được các Bên giải quyết trên tinh thần hợp tác, thiện chí thông qua thương lượng; trường hợp không thương lượng được, các Bên thực hiện theo quy định của pháp luật Việt Nam."),
  khoanPara("10.4", "Biên bản ghi nhớ được lập thành 04 bản bằng tiếng Việt có giá trị pháp lý như nhau, mỗi Bên giữ 02 bản. Trường hợp Biên bản ghi nhớ được lập song ngữ, bản tiếng Việt được ưu tiên áp dụng khi có sự khác biệt về cách hiểu."),

  closingSlash(),

  signatureBlock2Parties(
    [
      { text: "ĐẠI DIỆN BÊN A", bold: true },
      { text: "SỞ CÔNG THƯƠNG TỈNH TÂY NINH", bold: true },
      { text: "[GIÁM ĐỐC]", bold: true },
      { text: "(Ký, ghi rõ họ tên, đóng dấu)", italics: true },
    ],
    [
      { text: "ĐẠI DIỆN BÊN B", bold: true },
      { text: "HIỆP HỘI THƯƠNG MẠI ĐIỆN TỬ VIỆT NAM", bold: true },
      { text: "[CHỦ TỊCH]", bold: true },
      { text: "(Ký, ghi rõ họ tên, đóng dấu)", italics: true },
    ]
  ),
];

const doc = new Document({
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
          children: [new TextRun({ children: [PageNumber.CURRENT], font: FONT, size: SZ })],
        })],
      }),
    },
    children,
  }],
});

Packer.toBuffer(doc).then(buffer => {
  const out = __dirname + "/MOU-SCT-TayNinh-VECOM-2026.docx";
  fs.writeFileSync(out, buffer);
  console.log("Đã tạo: " + out);
});
