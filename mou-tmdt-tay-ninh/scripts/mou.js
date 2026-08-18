const fs = require("fs");
const H = require("./common");
const { AlignmentType, Packer, Paragraph } = H;

const P = {
  soHieu: "[SỐ HIỆU]",
  diaDiemKy: "[TÊN ĐỊA ĐIỂM TỔ CHỨC LỄ KÝ]",
  tenSuKien: "[TÊN CHÍNH THỨC CỦA SỰ KIỆN NGÀY 05/9/2026]",
};

const children = [];
const add = (...x) => children.push(...x);

/* ------------------------------ QUỐC HIỆU ------------------------------ */
add(
  H.centerPara("CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM", true),
  H.centerPara("Độc lập – Tự do – Hạnh phúc", true),
  H.centerPara("───────────────"),
  H.spacer(120, 120),
);

/* -------------------------------- TIÊU ĐỀ ------------------------------ */
add(
  H.centerPara("BẢN GHI NHỚ HỢP TÁC", true, 28),
  H.italicPara("(Memorandum of Understanding – MOU)"),
  H.centerPara("Về việc phối hợp triển khai các hoạt động thương mại điện tử", true),
  H.centerPara("trên địa bàn tỉnh Tây Ninh giai đoạn 2027 – 2030", true),
  H.centerPara("Số: " + P.soHieu + "/2026/BGN-SCTTN-VECOM"),
  H.spacer(120, 120),
);

/* -------------------------------- CĂN CỨ ------------------------------- */
add(
  H.canCuLabel(),
  H.canCuLine("Luật Thương mại số 36/2005/QH11;"),
  H.canCuLine("Luật Giao dịch điện tử số 20/2023/QH15;"),
  H.canCuLine("Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15;"),
  H.canCuLine("Luật Thương mại điện tử số 122/2025/QH15, có hiệu lực thi hành từ ngày 01/7/2026;"),
  H.canCuLine("Luật Tổ chức chính quyền địa phương số 72/2025/QH15;"),
  H.canCuLine("Nghị định số 126/2024/NĐ-CP ngày 08/10/2024 của Chính phủ quy định về tổ chức, hoạt động và quản lý hội;"),
  H.canCuLine("Quyết định số 06/2020/QĐ-TTg ngày 21/02/2020 của Thủ tướng Chính phủ về tổ chức và quản lý hội nghị, hội thảo quốc tế tại Việt Nam;"),
  H.canCuLine("Quyết định số 1568/QĐ-BCT ngày 03/6/2025 của Bộ trưởng Bộ Công Thương phê duyệt Kế hoạch tổng thể phát triển thương mại điện tử quốc gia giai đoạn 2026 – 2030;"),
  H.canCuLine("Kế hoạch số [SỐ]/KH-UBND ngày [NGÀY THÁNG NĂM] của Ủy ban nhân dân tỉnh Tây Ninh về phát triển thương mại điện tử trên địa bàn tỉnh Tây Ninh giai đoạn 2026 – 2030;"),
  H.canCuLine("Quyết định số [SỐ]/QĐ-UBND ngày [NGÀY THÁNG NĂM] của Ủy ban nhân dân tỉnh Tây Ninh quy định chức năng, nhiệm vụ, quyền hạn và cơ cấu tổ chức của Sở Công Thương tỉnh Tây Ninh;"),
  H.canCuLine("Điều lệ Hiệp hội Thương mại điện tử Việt Nam được phê duyệt tại Quyết định số [SỐ]/QĐ-BNV ngày [NGÀY THÁNG NĂM] của Bộ trưởng Bộ Nội vụ;"),
  H.canCuLine("Nhu cầu, chức năng, nhiệm vụ và năng lực thực tế của các Bên;"),
  H.spacer(120, 120),
);

/* ------------------------------- CÁC BÊN ------------------------------- */
add(
  H.bodyPara("Hôm nay, ngày 05 tháng 9 năm 2026, tại " + P.diaDiemKy + ", tỉnh Tây Ninh, trong khuôn khổ " + P.tenSuKien + ", chúng tôi gồm:"),
  H.spacer(60, 60),
);

add(
  H.runsPara([
    H.run("BÊN A: SỞ CÔNG THƯƠNG TỈNH TÂY NINH ", { bold: true }),
    H.run("(\""), H.run("Bên A", { bold: true }), H.run("\")"),
  ], { indent: { left: 0, firstLine: 0 } }),
  H.dashPara("Địa chỉ trụ sở: [SỐ NHÀ, ĐƯỜNG], [PHƯỜNG/XÃ], tỉnh Tây Ninh."),
  H.dashPara("Điện thoại: [SỐ ĐIỆN THOẠI]      Thư điện tử: [ĐỊA CHỈ EMAIL]"),
  H.dashPara("Mã số đơn vị: [MÃ SỐ ĐƠN VỊ QUAN HỆ NGÂN SÁCH / MÃ SỐ THUẾ]."),
  H.dashPara("Người đại diện: Ông/Bà [HỌ VÀ TÊN]        Chức vụ: Giám đốc."),
  H.dashPara("Trường hợp ký theo ủy quyền: theo Giấy ủy quyền số [SỐ] ngày [NGÀY THÁNG NĂM]."),
  H.spacer(60, 60),
);

add(
  H.runsPara([
    H.run("BÊN B: HIỆP HỘI THƯƠNG MẠI ĐIỆN TỬ VIỆT NAM ", { bold: true }),
    H.run("(\""), H.run("Bên B", { bold: true }), H.run("\" hoặc \""), H.run("VECOM", { bold: true }), H.run("\")"),
  ], { indent: { left: 0, firstLine: 0 } }),
  H.dashPara("Tên giao dịch tiếng Anh: Vietnam E-commerce Association."),
  H.dashPara("Địa chỉ trụ sở: Phòng 702, tầng 7, tòa nhà HKC, số 285 đường Đội Cấn, phường [TÊN PHƯỜNG THEO ĐƠN VỊ HÀNH CHÍNH HIỆN HÀNH], thành phố Hà Nội."),
  H.dashPara("Điện thoại: [SỐ ĐIỆN THOẠI]      Thư điện tử: [ĐỊA CHỈ EMAIL]"),
  H.dashPara("Mã số thuế: [MÃ SỐ THUẾ]."),
  H.dashPara("Người đại diện: Ông/Bà [HỌ VÀ TÊN]        Chức vụ: Chủ tịch."),
  H.dashPara("Trường hợp ký theo ủy quyền: theo Giấy ủy quyền số [SỐ] ngày [NGÀY THÁNG NĂM]."),
  H.spacer(60, 60),
);

add(
  H.runsPara([
    H.run("Bên A và Bên B trong văn bản này gọi riêng là \""),
    H.run("Bên", { bold: true }),
    H.run("\" và gọi chung là \""),
    H.run("các Bên", { bold: true }),
    H.run("\". Trên cơ sở chức năng, nhiệm vụ, quyền hạn và nhu cầu hợp tác, các Bên thống nhất ký kết Bản ghi nhớ hợp tác này (\""),
    H.run("Bản ghi nhớ", { bold: true }),
    H.run("\") với các nội dung sau:"),
  ]),
);

/* ------------------------------- ĐIỀU 1 -------------------------------- */
add(
  H.dieuHeading(1, "Mục đích và nguyên tắc hợp tác"),
  H.khoanPara("1.1", "Bản ghi nhớ thiết lập khuôn khổ hợp tác dài hạn giữa cơ quan quản lý nhà nước về công thương tại địa phương và tổ chức xã hội – nghề nghiệp đại diện cho cộng đồng doanh nghiệp thương mại điện tử, nhằm các mục đích sau:"),
  H.diemPara("a", "Cụ thể hóa và triển khai có hiệu quả trên địa bàn tỉnh Tây Ninh các mục tiêu, nhiệm vụ của Kế hoạch tổng thể phát triển thương mại điện tử quốc gia giai đoạn 2026 – 2030 và kế hoạch phát triển thương mại điện tử của tỉnh;"),
  H.diemPara("b", "Nâng cao năng lực ứng dụng thương mại điện tử của doanh nghiệp, hợp tác xã, hộ kinh doanh và người dân trên địa bàn tỉnh;"),
  H.diemPara("c", "Thúc đẩy xuất khẩu trực tuyến và thương mại điện tử xuyên biên giới đối với các nhóm ngành hàng trọng điểm, có tiềm năng xuất khẩu của tỉnh;"),
  H.diemPara("d", "Huy động nguồn lực, tri thức, chuyên gia và mạng lưới hội viên của VECOM phục vụ mục tiêu phát triển kinh tế số của tỉnh."),
  H.khoanPara("1.2", "Các Bên hợp tác trên các nguyên tắc sau:"),
  H.diemPara("a", "Tuân thủ Hiến pháp, pháp luật Việt Nam, phù hợp với chức năng, nhiệm vụ, quyền hạn của Bên A và Điều lệ, tôn chỉ, mục đích của Bên B;"),
  H.diemPara("b", "Bình đẳng, tự nguyện, thiện chí, hợp tác cùng có lợi, phù hợp với khả năng và nguồn lực của mỗi Bên;"),
  H.diemPara("c", "Công khai, minh bạch, tiết kiệm, hiệu quả; phòng ngừa xung đột lợi ích, tham nhũng, lãng phí, tiêu cực;"),
  H.diemPara("d", "Không mang tính độc quyền; không hạn chế quyền của mỗi Bên trong việc hợp tác với bên thứ ba về cùng nội dung;"),
  H.diemPara("đ", "Không làm phát sinh nghĩa vụ tài chính bắt buộc đối với bất kỳ Bên nào; mỗi hoạt động cụ thể được triển khai thông qua kế hoạch, đề án, hợp đồng hoặc thỏa thuận riêng theo quy định của pháp luật."),
);

/* ------------------------------- ĐIỀU 2 -------------------------------- */
add(
  H.dieuHeading(2, "Phạm vi và thời hạn hợp tác"),
  H.khoanPara("2.1", "Phạm vi hợp tác bao gồm các hoạt động thương mại điện tử triển khai trên địa bàn tỉnh Tây Ninh và các hoạt động kết nối, xúc tiến trong nước và quốc tế phục vụ doanh nghiệp của tỉnh."),
  H.khoanPara("2.2", "Thời hạn hợp tác tính từ ngày ký Bản ghi nhớ đến hết ngày 31 tháng 12 năm 2030, trong đó:"),
  H.diemPara("a", "Từ ngày ký đến hết ngày 31 tháng 12 năm 2026 là giai đoạn chuẩn bị: khảo sát hiện trạng, xây dựng kế hoạch khung, hình thành Tổ công tác chung và chuẩn bị đề án sự kiện Go Global 2027;"),
  H.diemPara("b", "Từ ngày 01 tháng 01 năm 2027 đến hết ngày 31 tháng 12 năm 2030 là giai đoạn triển khai chính các nội dung hợp tác quy định tại Điều 3, Điều 4 và Điều 5 của Bản ghi nhớ."),
  H.khoanPara("2.3", "Chậm nhất ngày 31 tháng 12 hằng năm, các Bên thống nhất Kế hoạch triển khai chi tiết cho năm kế tiếp, trong đó xác định rõ danh mục hoạt động, tiến độ, chỉ tiêu, phân công trách nhiệm và dự kiến nguồn kinh phí. Kế hoạch triển khai hằng năm được lập thành Phụ lục của Bản ghi nhớ."),
);

/* ------------------------------- ĐIỀU 3 -------------------------------- */
add(
  H.dieuHeading(3, "Nội dung hợp tác thứ nhất: phối hợp triển khai các hoạt động thương mại điện tử trên địa bàn tỉnh giai đoạn 2027 – 2030"),
  H.khoanPara("3.1", "Phối hợp phổ biến, tập huấn và hướng dẫn thực thi pháp luật về thương mại điện tử, trọng tâm là Luật Thương mại điện tử số 122/2025/QH15 và các văn bản quy định chi tiết, cho cán bộ quản lý nhà nước, doanh nghiệp, hợp tác xã và hộ kinh doanh trên địa bàn tỉnh."),
  H.khoanPara("3.2", "Phối hợp đào tạo, phát triển nguồn nhân lực thương mại điện tử:"),
  H.diemPara("a", "Tổ chức tối thiểu [SỐ LƯỢNG] khóa đào tạo, tập huấn mỗi năm, với tối thiểu [SỐ LƯỢNG] lượt học viên;"),
  H.diemPara("b", "Xây dựng và chuyển giao bộ tài liệu đào tạo chuẩn hóa theo cấp độ cơ bản, nâng cao và chuyên sâu;"),
  H.diemPara("c", "Phối hợp với các cơ sở giáo dục nghề nghiệp, cơ sở giáo dục đại học trên địa bàn tỉnh trong đào tạo nhân lực thương mại điện tử."),
  H.khoanPara("3.3", "Phối hợp cải thiện Chỉ số Thương mại điện tử (EBI) của tỉnh Tây Ninh: Bên B chia sẻ phương pháp luận, kết quả khảo sát và khuyến nghị chuyên môn; Bên A chủ trì tổ chức triển khai các giải pháp cải thiện chỉ số và phối hợp cung cấp dữ liệu phục vụ khảo sát hằng năm theo quy định của pháp luật."),
  H.khoanPara("3.4", "Phối hợp tổ chức các hoạt động kích cầu tiêu dùng số trên địa bàn tỉnh, bao gồm tuần lễ thương mại điện tử cấp tỉnh, chương trình mua sắm trực tuyến quốc gia và các chương trình khuyến mại tập trung trên môi trường số."),
  H.khoanPara("3.5", "Phối hợp thúc đẩy các điều kiện nền tảng cho thương mại điện tử tại địa phương, gồm thanh toán không dùng tiền mặt, hạ tầng logistics phục vụ thương mại điện tử, hóa đơn điện tử, chữ ký số, định danh và xác thực điện tử, ứng dụng dữ liệu lớn và trí tuệ nhân tạo trong hoạt động thương mại."),
  H.khoanPara("3.6", "Phối hợp bảo vệ quyền lợi người tiêu dùng và bảo đảm môi trường thương mại điện tử lành mạnh: tuyên truyền nhận diện hàng giả, hàng nhái, hàng không rõ nguồn gốc xuất xứ trên môi trường trực tuyến; chia sẻ thông tin cảnh báo; phối hợp với Chi cục Quản lý thị trường và các cơ quan chức năng của tỉnh theo thẩm quyền."),
  H.khoanPara("3.7", "Phối hợp kết nối mạng lưới hội viên của Bên B, bao gồm các sàn thương mại điện tử, nền tảng số, đơn vị cung cấp dịch vụ logistics, thanh toán, tiếp thị số và giải pháp công nghệ, với doanh nghiệp và cơ quan quản lý của tỉnh."),
  H.khoanPara("3.8", "Phối hợp tham vấn chính sách: Bên B cử chuyên gia tham gia ý kiến đối với dự thảo văn bản, đề án, chương trình về thương mại điện tử và kinh tế số do Bên A chủ trì xây dựng, khi có đề nghị bằng văn bản của Bên A."),
  H.khoanPara("3.9", "Định kỳ 06 tháng một lần, các Bên đánh giá kết quả triển khai và điều chỉnh nội dung, tiến độ cho phù hợp với thực tiễn."),
);

/* ------------------------------- ĐIỀU 4 -------------------------------- */
add(
  H.dieuHeading(4, "Nội dung hợp tác thứ hai: đề xuất tổ chức sự kiện Go Global 2027 và chương trình kết nối giao thương 1:1"),
  H.khoanRuns("4.1", [
    H.run("Các Bên thống nhất chủ trương phối hợp nghiên cứu, xây dựng và trình cấp có thẩm quyền xem xét, phê duyệt đề án tổ chức sự kiện Go Global 2027 (\""),
    H.run("Sự kiện", { bold: true }),
    H.run("\") tại tỉnh Tây Ninh, với quy mô lớn, có yếu tố quốc tế, kết hợp chương trình kết nối giao thương trực tiếp theo hình thức 1:1 (1:1 Business Matching)."),
  ]),
  H.khoanPara("4.2", "Thông tin dự kiến của Sự kiện:"),
  H.diemPara("a", "Thời gian: quý [SỐ] năm 2027, dự kiến [SỐ] ngày;"),
  H.diemPara("b", "Địa điểm: [TÊN ĐỊA ĐIỂM], tỉnh Tây Ninh;"),
  H.diemPara("c", "Quy mô: khoảng [SỐ LƯỢNG] đại biểu tham dự; [SỐ LƯỢNG] doanh nghiệp trưng bày; [SỐ LƯỢNG] nhà mua hàng (buyer) trong nước và quốc tế đến từ [SỐ LƯỢNG] quốc gia và vùng lãnh thổ;"),
  H.diemPara("d", "Đơn vị chủ trì, đơn vị phối hợp, đơn vị tài trợ và bảo trợ truyền thông: [DANH SÁCH]."),
  H.khoanPara("4.3", "Các cấu phần chính dự kiến của Sự kiện:"),
  H.diemPara("a", "Phiên toàn thể và diễn đàn chuyên đề về xuất khẩu trực tuyến, thương mại điện tử xuyên biên giới;"),
  H.diemPara("b", "Chương trình kết nối giao thương 1:1 giữa doanh nghiệp tỉnh Tây Ninh với nhà mua hàng quốc tế, đại diện các sàn thương mại điện tử xuyên biên giới và các nhà cung cấp dịch vụ hỗ trợ xuất khẩu;"),
  H.diemPara("c", "Khu trưng bày, giới thiệu sản phẩm tiêu biểu, sản phẩm công nghiệp nông thôn tiêu biểu và sản phẩm OCOP của tỉnh;"),
  H.diemPara("d", "Các hội thảo chuyên đề theo từng nhóm ngành hàng trọng điểm;"),
  H.diemPara("đ", "Chương trình đào tạo, huấn luyện tiền sự kiện nhằm chuẩn bị năng lực đàm phán, hồ sơ năng lực và tài liệu chào hàng cho doanh nghiệp;"),
  H.diemPara("e", "Chương trình khảo sát thực địa vùng nguyên liệu, nhà máy, cơ sở sản xuất dành cho nhà mua hàng."),
  H.khoanPara("4.4", "Về chương trình kết nối giao thương 1:1, các Bên thống nhất:"),
  H.diemPara("a", "Bên A chủ trì lập danh sách và tuyển chọn doanh nghiệp của tỉnh tham gia theo bộ tiêu chí do các Bên thống nhất, bao gồm năng lực sản xuất, chất lượng sản phẩm, tiêu chuẩn chứng nhận, khả năng đáp ứng đơn hàng xuất khẩu và mức độ sẵn sàng về thương mại điện tử;"),
  H.diemPara("b", "Bên B chủ trì mời và thẩm định nhà mua hàng, tổ chức ghép cặp theo ngành hàng và nhu cầu, vận hành phần mềm đăng ký, xếp lịch và theo dõi kết quả các phiên kết nối;"),
  H.diemPara("c", "Các Bên phối hợp chuẩn hóa hồ sơ năng lực doanh nghiệp và tài liệu giới thiệu sản phẩm bằng tiếng Việt và tiếng Anh trước ngày khai mạc Sự kiện;"),
  H.diemPara("d", "Các Bên phối hợp theo dõi, hỗ trợ doanh nghiệp sau Sự kiện trong thời gian tối thiểu [SỐ] tháng nhằm hiện thực hóa các cơ hội giao dịch."),
  H.khoanPara("4.5", "Các chỉ tiêu dự kiến của Sự kiện được các Bên xác định trong đề án, bao gồm: số doanh nghiệp của tỉnh tham gia kết nối [SỐ LƯỢNG]; số phiên kết nối 1:1 [SỐ LƯỢNG]; số biên bản ghi nhớ hoặc đơn hàng được ký kết [SỐ LƯỢNG]; giá trị giao dịch dự kiến [GIÁ TRỊ]."),
  H.khoanPara("4.6", "Lộ trình chuẩn bị dự kiến:"),
  H.diemPara("a", "Trước ngày [NGÀY THÁNG NĂM]: hoàn thành khung đề án và dự toán sơ bộ;"),
  H.diemPara("b", "Trước ngày [NGÀY THÁNG NĂM]: trình cấp có thẩm quyền phê duyệt chủ trương tổ chức Sự kiện;"),
  H.diemPara("c", "Trước ngày [NGÀY THÁNG NĂM]: thành lập Ban Tổ chức, ban hành kế hoạch chi tiết và kế hoạch huy động nguồn lực."),
  H.khoanPara("4.7", "Việc tổ chức Sự kiện chỉ được thực hiện sau khi có quyết định phê duyệt của cấp có thẩm quyền và phải tuân thủ quy định của pháp luật về tổ chức và quản lý hội nghị, hội thảo quốc tế tại Việt Nam, pháp luật về xúc tiến thương mại và các quy định pháp luật khác có liên quan."),
);

/* ------------------------------- ĐIỀU 5 -------------------------------- */
add(
  H.dieuHeading(5, "Nội dung hợp tác thứ ba: hỗ trợ doanh nghiệp tỉnh Tây Ninh phát triển trên các sàn thương mại điện tử"),
  H.khoanPara("5.1", "Các Bên thống nhất tập trung hỗ trợ các nhóm ngành hàng trọng điểm, có tiềm năng xuất khẩu của tỉnh. Danh mục nhóm ngành hàng trọng điểm do các Bên thống nhất bằng văn bản và được lập thành Phụ lục của Bản ghi nhớ, trên cơ sở rà soát các nhóm sau: [DANH MỤC NHÓM NGÀNH HÀNG DO SỞ CÔNG THƯƠNG CHỐT], dự kiến gồm nông sản và nông sản chế biến; thực phẩm chế biến và đồ uống; dệt may, da giày; đồ gỗ và hàng nội thất; thủ công mỹ nghệ; cơ khí, linh kiện và sản phẩm công nghiệp hỗ trợ; sản phẩm OCOP và sản phẩm công nghiệp nông thôn tiêu biểu."),
  H.khoanPara("5.2", "Hỗ trợ doanh nghiệp phát triển trên các sàn thương mại điện tử trong nước:"),
  H.diemPara("a", "Hỗ trợ mở, chuẩn hóa và vận hành gian hàng; xây dựng khu gian hàng riêng của tỉnh Tây Ninh trên các sàn thương mại điện tử lớn;"),
  H.diemPara("b", "Hướng dẫn chuẩn hóa thông tin sản phẩm, hình ảnh, nội dung số, tối ưu hiển thị và vận hành bán hàng đa kênh;"),
  H.diemPara("c", "Kết nối các chương trình hỗ trợ, ưu đãi phí dịch vụ, truyền thông và khuyến mại do các sàn thương mại điện tử dành cho doanh nghiệp địa phương."),
  H.khoanPara("5.3", "Hỗ trợ doanh nghiệp phát triển thương mại điện tử xuyên biên giới:"),
  H.diemPara("a", "Hướng dẫn đăng ký, xác minh và vận hành tài khoản bán hàng trên các nền tảng thương mại điện tử xuyên biên giới;"),
  H.diemPara("b", "Tư vấn xây dựng và bảo hộ thương hiệu, nhãn hiệu, quyền sở hữu trí tuệ tại thị trường xuất khẩu;"),
  H.diemPara("c", "Tư vấn tuân thủ quy định của thị trường nhập khẩu về tiêu chuẩn, chất lượng, an toàn thực phẩm, ghi nhãn, bao bì, truy xuất nguồn gốc và các quy định về phát triển bền vững;"),
  H.diemPara("d", "Kết nối giải pháp logistics xuyên biên giới, kho hàng tại nước ngoài, thanh toán quốc tế và thủ tục hải quan điện tử."),
  H.khoanPara("5.4", "Tổ chức các chương trình đào tạo chuyên sâu, huấn luyện theo hình thức kèm cặp (mentoring) và tư vấn trực tiếp tại doanh nghiệp cho nhóm doanh nghiệp có tiềm năng xuất khẩu được lựa chọn."),
  H.khoanPara("5.5", "Xây dựng và duy trì cơ sở dữ liệu doanh nghiệp tiềm năng xuất khẩu trực tuyến của tỉnh, kèm công cụ đánh giá mức độ sẵn sàng thương mại điện tử của doanh nghiệp, phục vụ công tác quản lý và hỗ trợ có trọng tâm."),
  H.khoanPara("5.6", "Chỉ tiêu hỗ trợ dự kiến hằng năm: hỗ trợ tối thiểu [SỐ LƯỢNG] doanh nghiệp; đưa tối thiểu [SỐ LƯỢNG] sản phẩm lên các sàn thương mại điện tử; hỗ trợ tối thiểu [SỐ LƯỢNG] doanh nghiệp có phát sinh doanh thu xuất khẩu qua thương mại điện tử. Chỉ tiêu cụ thể của từng năm được xác định trong Kế hoạch triển khai hằng năm."),
);

/* ------------------------------- ĐIỀU 6 -------------------------------- */
add(
  H.dieuHeading(6, "Trách nhiệm của Bên A"),
  H.khoanPara("6.1", "Chủ trì tham mưu Ủy ban nhân dân tỉnh Tây Ninh chỉ đạo triển khai các nội dung hợp tác; lồng ghép các nội dung của Bản ghi nhớ vào kế hoạch phát triển thương mại điện tử, chương trình xúc tiến thương mại và chương trình khuyến công của tỉnh."),
  H.khoanPara("6.2", "Làm đầu mối kết nối với các sở, ban, ngành, Ủy ban nhân dân cấp xã, các hiệp hội doanh nghiệp và cộng đồng doanh nghiệp trên địa bàn tỉnh để triển khai các hoạt động hợp tác."),
  H.khoanPara("6.3", "Cung cấp thông tin, số liệu về doanh nghiệp, ngành hàng, sản phẩm và hiện trạng thương mại điện tử của tỉnh phục vụ hoạt động hợp tác, phù hợp với quy định của pháp luật về tiếp cận thông tin, bảo vệ bí mật nhà nước và bảo vệ dữ liệu cá nhân."),
  H.khoanPara("6.4", "Đề xuất bố trí kinh phí từ ngân sách nhà nước theo phân cấp và huy động các nguồn hợp pháp khác để thực hiện các hoạt động thuộc trách nhiệm của Bên A, theo quy định của pháp luật về ngân sách nhà nước."),
  H.khoanPara("6.5", "Hỗ trợ về địa điểm, thủ tục hành chính, công tác bảo đảm và truyền thông trên các phương tiện thông tin của tỉnh đối với các hoạt động hợp tác."),
  H.khoanPara("6.6", "Cử đại diện tham gia Tổ công tác chung và Ban Tổ chức các sự kiện thuộc phạm vi Bản ghi nhớ."),
);

/* ------------------------------- ĐIỀU 7 -------------------------------- */
add(
  H.dieuHeading(7, "Trách nhiệm của Bên B"),
  H.khoanPara("7.1", "Huy động mạng lưới hội viên, chuyên gia và đối tác trong nước, quốc tế của VECOM tham gia các hoạt động hợp tác trên địa bàn tỉnh Tây Ninh."),
  H.khoanPara("7.2", "Cung cấp chuyên gia, giảng viên, tài liệu và chương trình đào tạo; áp dụng chính sách ưu đãi về chi phí tham gia đối với doanh nghiệp của tỉnh theo chính sách [MÔ TẢ CHÍNH SÁCH ƯU ĐÃI]."),
  H.khoanPara("7.3", "Chủ trì tư vấn chuyên môn cho việc xây dựng đề án Sự kiện Go Global 2027; kết nối, mời và thẩm định nhà mua hàng quốc tế cùng các nền tảng thương mại điện tử xuyên biên giới tham gia Sự kiện."),
  H.khoanPara("7.4", "Chia sẻ Báo cáo Chỉ số Thương mại điện tử Việt Nam và các báo cáo nghiên cứu, dữ liệu thị trường có liên quan; khuyến nghị giải pháp cải thiện chỉ số của tỉnh."),
  H.khoanPara("7.5", "Phối hợp vận động tài trợ và huy động nguồn lực xã hội hóa hợp pháp cho các hoạt động hợp tác."),
  H.khoanPara("7.6", "Cử đại diện tham gia Tổ công tác chung; ưu tiên giới thiệu doanh nghiệp của tỉnh Tây Ninh tham gia các sự kiện, chương trình xúc tiến thương mại điện tử cấp quốc gia và quốc tế do VECOM tổ chức hoặc đồng tổ chức."),
);

/* ------------------------------- ĐIỀU 8 -------------------------------- */
add(
  H.dieuHeading(8, "Cơ chế phối hợp và đầu mối liên hệ"),
  H.khoanPara("8.1", "Trong thời hạn [SỐ] ngày kể từ ngày ký Bản ghi nhớ, các Bên thành lập Tổ công tác chung gồm đại diện lãnh đạo và cán bộ chuyên môn của mỗi Bên để điều phối việc triển khai."),
  H.khoanPara("8.2", "Tổ công tác chung họp định kỳ 06 tháng một lần và họp đột xuất theo đề nghị của một Bên. Cuộc họp có thể được tổ chức trực tiếp hoặc trực tuyến."),
  H.khoanPara("8.3", "Đầu mối liên hệ của các Bên:"),
  H.diemPara("a", "Bên A: Ông/Bà [HỌ VÀ TÊN], [CHỨC VỤ], [ĐƠN VỊ]; điện thoại [SỐ ĐIỆN THOẠI]; thư điện tử [ĐỊA CHỈ EMAIL];"),
  H.diemPara("b", "Bên B: Ông/Bà [HỌ VÀ TÊN], [CHỨC VỤ], [ĐƠN VỊ]; điện thoại [SỐ ĐIỆN THOẠI]; thư điện tử [ĐỊA CHỈ EMAIL]."),
  H.khoanPara("8.4", "Khi thay đổi đầu mối liên hệ, Bên thay đổi thông báo bằng văn bản cho Bên còn lại trong thời hạn 05 ngày làm việc kể từ ngày có thay đổi."),
  H.khoanPara("8.5", "Việc trao đổi thông tin giữa các Bên được thực hiện bằng văn bản giấy hoặc thông điệp dữ liệu theo quy định của pháp luật về giao dịch điện tử."),
  H.khoanPara("8.6", "Chậm nhất ngày [NGÀY THÁNG] hằng năm, các Bên hoàn thành báo cáo chung về kết quả thực hiện Bản ghi nhớ của năm báo cáo."),
);

/* ------------------------------- ĐIỀU 9 -------------------------------- */
add(
  H.dieuHeading(9, "Kinh phí thực hiện"),
  H.khoanPara("9.1", "Bản ghi nhớ không làm phát sinh nghĩa vụ tài chính của bất kỳ Bên nào đối với Bên còn lại."),
  H.khoanPara("9.2", "Kinh phí thực hiện từng hoạt động cụ thể được xác định trong kế hoạch, đề án, hợp đồng hoặc thỏa thuận riêng, từ các nguồn: ngân sách nhà nước theo phân cấp và theo quy định của pháp luật về ngân sách nhà nước; nguồn xã hội hóa, tài trợ hợp pháp; đóng góp của doanh nghiệp tham gia; và các nguồn hợp pháp khác."),
  H.khoanPara("9.3", "Việc tiếp nhận, quản lý và sử dụng các khoản tài trợ được thực hiện công khai, minh bạch, đúng mục đích và tuân thủ quy định của pháp luật."),
  H.khoanPara("9.4", "Trừ trường hợp có thỏa thuận khác bằng văn bản, mỗi Bên tự chịu chi phí hoạt động thường xuyên của Bên mình phát sinh trong quá trình thực hiện Bản ghi nhớ."),
);

/* ------------------------------ ĐIỀU 10 -------------------------------- */
add(
  H.dieuHeading(10, "Truyền thông, sử dụng tên gọi và biểu trưng"),
  H.khoanPara("10.1", "Mỗi Bên chỉ được sử dụng tên gọi, biểu trưng, nhãn hiệu và hình ảnh của Bên còn lại sau khi có văn bản chấp thuận của Bên đó, đúng mục đích, đúng phạm vi và đúng bộ nhận diện đã được cung cấp."),
  H.khoanPara("10.2", "Nội dung truyền thông, phát ngôn liên quan đến Bản ghi nhớ và các hoạt động hợp tác do các Bên thống nhất trước khi công bố."),
  H.khoanPara("10.3", "Quyền sở hữu trí tuệ đối với tài liệu, dữ liệu, sản phẩm được tạo ra trong quá trình hợp tác do các Bên thỏa thuận bằng văn bản riêng đối với từng hoạt động cụ thể."),
  H.khoanPara("10.4", "Khi Bản ghi nhớ hết hiệu lực hoặc chấm dứt, mỗi Bên chấm dứt việc sử dụng tên gọi và biểu trưng của Bên còn lại, trừ tài liệu lưu trữ và tài liệu đã phát hành hợp pháp trước thời điểm đó."),
);

/* ------------------------------ ĐIỀU 11 -------------------------------- */
add(
  H.dieuHeading(11, "Bảo mật thông tin và bảo vệ dữ liệu cá nhân"),
  H.khoanPara("11.1", "Mỗi Bên có trách nhiệm giữ bí mật các thông tin được Bên còn lại xác định là thông tin bảo mật và chỉ sử dụng cho mục đích thực hiện Bản ghi nhớ."),
  H.khoanPara("11.2", "Nghĩa vụ bảo mật không áp dụng đối với thông tin đã được công bố công khai hợp pháp, thông tin do Bên nhận tự có trước khi tiếp nhận, hoặc thông tin phải cung cấp theo yêu cầu của cơ quan nhà nước có thẩm quyền theo quy định của pháp luật."),
  H.khoanPara("11.3", "Việc thu thập, sử dụng và xử lý dữ liệu cá nhân của tổ chức, cá nhân tham gia các hoạt động hợp tác phải tuân thủ pháp luật về bảo vệ dữ liệu cá nhân; các Bên bảo đảm có sự đồng ý hợp lệ của chủ thể dữ liệu và áp dụng biện pháp bảo vệ dữ liệu phù hợp."),
  H.khoanPara("11.4", "Nghĩa vụ quy định tại Điều này tiếp tục có hiệu lực trong thời hạn 03 năm kể từ ngày Bản ghi nhớ hết hiệu lực hoặc chấm dứt."),
);

/* ------------------------------ ĐIỀU 12 -------------------------------- */
add(
  H.dieuHeading(12, "Hiệu lực, sửa đổi, bổ sung và chấm dứt"),
  H.khoanPara("12.1", "Bản ghi nhớ có hiệu lực kể từ ngày ký và hết hiệu lực vào ngày 31 tháng 12 năm 2030."),
  H.khoanPara("12.2", "Trước khi hết hiệu lực ít nhất 60 ngày, các Bên xem xét việc gia hạn. Việc gia hạn được thực hiện bằng văn bản do người đại diện có thẩm quyền của các Bên ký."),
  H.khoanPara("12.3", "Mọi sửa đổi, bổ sung Bản ghi nhớ phải được lập thành văn bản, có chữ ký của người đại diện có thẩm quyền của các Bên và là bộ phận không tách rời của Bản ghi nhớ."),
  H.khoanPara("12.4", "Bản ghi nhớ chấm dứt trước thời hạn trong các trường hợp sau:"),
  H.diemPara("a", "Các Bên thỏa thuận chấm dứt bằng văn bản;"),
  H.diemPara("b", "Một Bên thông báo bằng văn bản cho Bên còn lại về việc chấm dứt, chậm nhất 30 ngày trước ngày dự kiến chấm dứt;"),
  H.diemPara("c", "Do thay đổi của pháp luật, tổ chức bộ máy hoặc chức năng, nhiệm vụ khiến việc tiếp tục thực hiện không còn phù hợp;"),
  H.diemPara("d", "Trường hợp bất khả kháng kéo dài liên tục quá [SỐ] tháng làm cho các Bên không thể thực hiện Bản ghi nhớ."),
  H.khoanPara("12.5", "Việc chấm dứt Bản ghi nhớ không ảnh hưởng đến các hoạt động đang triển khai theo kế hoạch, đề án, hợp đồng hoặc thỏa thuận riêng đã được ký kết, cũng như không ảnh hưởng đến nghĩa vụ bảo mật quy định tại Điều 11."),
);

/* ------------------------------ ĐIỀU 13 -------------------------------- */
add(
  H.dieuHeading(13, "Giá trị pháp lý của Bản ghi nhớ"),
  H.khoanPara("13.1", "Bản ghi nhớ thể hiện thiện chí, cam kết chính trị và định hướng hợp tác của các Bên; không phải là hợp đồng và không làm phát sinh nghĩa vụ pháp lý có tính ràng buộc về tài chính hoặc thương mại đối với các Bên, trừ các quy định tại Điều 10, Điều 11 và Điều 13 có giá trị ràng buộc kể từ ngày ký."),
  H.khoanPara("13.2", "Mỗi hoạt động cụ thể phát sinh từ Bản ghi nhớ chỉ được thực hiện sau khi các Bên ký kết hợp đồng, thỏa thuận hoặc ban hành kế hoạch, đề án riêng theo đúng thẩm quyền và quy định của pháp luật."),
  H.khoanPara("13.3", "Bản ghi nhớ không hình thành quan hệ đại lý, đại diện, liên doanh, hợp tác kinh doanh hoặc bất kỳ hình thức liên kết pháp lý nào khác giữa các Bên; không Bên nào có quyền nhân danh Bên còn lại để xác lập giao dịch với bên thứ ba."),
  H.khoanPara("13.4", "Bản ghi nhớ không hạn chế quyền của mỗi Bên trong việc hợp tác với bên thứ ba về các nội dung tương tự."),
);

/* ------------------------------ ĐIỀU 14 -------------------------------- */
add(
  H.dieuHeading(14, "Điều khoản thi hành"),
  H.khoanPara("14.1", "Trong quá trình thực hiện, nếu phát sinh vướng mắc, các Bên chủ động thông báo cho nhau và cùng giải quyết trên tinh thần hợp tác, thiện chí, thông qua thương lượng."),
  H.khoanPara("14.2", "Các Phụ lục ban hành kèm theo Bản ghi nhớ là bộ phận không tách rời của Bản ghi nhớ, gồm:"),
  H.diemPara("a", "Phụ lục 01: Kế hoạch triển khai năm [NĂM];"),
  H.diemPara("b", "Phụ lục 02: Danh mục nhóm ngành hàng trọng điểm và tiêu chí lựa chọn doanh nghiệp tham gia;"),
  H.diemPara("c", "Phụ lục 03: Khung đề án sự kiện Go Global 2027 và chương trình kết nối giao thương 1:1."),
  H.khoanPara("14.3", "Bản ghi nhớ được lập thành 04 bản bằng tiếng Việt có giá trị pháp lý như nhau, mỗi Bên giữ 02 bản. Trường hợp Bản ghi nhớ được lập thêm bản tiếng Anh, bản tiếng Việt là bản gốc và được ưu tiên áp dụng khi có sự khác biệt trong cách hiểu."),
);

/* ----------------------------- KẾT THÚC -------------------------------- */
add(
  H.closingSlash(),
  H.signatureBlockMulti(
    ["ĐẠI DIỆN BÊN A", "SỞ CÔNG THƯƠNG TỈNH TÂY NINH", "GIÁM ĐỐC"],
    "(Ký, ghi rõ họ tên, đóng dấu)",
    ["ĐẠI DIỆN BÊN B", "HIỆP HỘI THƯƠNG MẠI ĐIỆN TỬ VIỆT NAM", "CHỦ TỊCH"],
    "(Ký, ghi rõ họ tên, đóng dấu)"
  ),
);

const doc = H.buildDoc(children);
Packer.toBuffer(doc).then(buf => {
  fs.writeFileSync(process.argv[2], buf);
  console.log("OK -> " + process.argv[2]);
});
