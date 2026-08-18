const fs = require("fs");
const H = require("./common");
const { AlignmentType, Packer } = H;

const c = [];
const add = (...x) => c.push(...x);

add(
  H.centerPara("CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM", true),
  H.centerPara("Độc lập – Tự do – Hạnh phúc", true),
  H.centerPara("───────────────"),
  H.italicPara("Hà Nội, ngày [NGÀY] tháng [THÁNG] năm 2026", AlignmentType.RIGHT),
  H.spacer(120, 120),
  H.centerPara("BÁO CÁO NGHIÊN CỨU VÀ GHI CHÚ PHÁP LÝ", true, 28),
  H.italicPara("V/v Dự thảo Bản ghi nhớ hợp tác giữa Sở Công Thương tỉnh Tây Ninh và Hiệp hội Thương mại điện tử Việt Nam, dự kiến ký ngày 05/9/2026"),
  H.spacer(120, 120),
);

/* ------------------------------- MỤC I -------------------------------- */
add(
  H.mucIHeading("I", "Mục đích và phạm vi tài liệu"),
  H.bodyPara("Tài liệu này được lập để phục vụ nội bộ, đi kèm dự thảo Bản ghi nhớ hợp tác giữa Sở Công Thương tỉnh Tây Ninh và Hiệp hội Thương mại điện tử Việt Nam. Tài liệu gồm ba phần: (i) cơ sở pháp lý đã rà soát; (ii) các lưu ý pháp lý cần xử lý trước khi trình ký; (iii) danh mục thông tin còn để trống trong dự thảo và đầu mối chịu trách nhiệm cung cấp."),
  H.bodyPara("Tài liệu này không phải là một phần của Bản ghi nhớ và không được đính kèm khi trình ký."),
);

/* ------------------------------- MỤC II ------------------------------- */
add(
  H.mucIHeading("II", "Cơ sở pháp lý đã rà soát"),
  H.bodyPara("Các văn bản dưới đây đã được rà soát và đưa vào phần Căn cứ của dự thảo Bản ghi nhớ:"),
  H.tableWithHeader(
    ["STT", "Văn bản", "Nội dung liên quan"],
    [
      ["1", "Luật Thương mại số 36/2005/QH11", "Hoạt động xúc tiến thương mại, hội chợ, triển lãm."],
      ["2", "Luật Giao dịch điện tử số 20/2023/QH15", "Giá trị pháp lý của thông điệp dữ liệu, chữ ký điện tử; cơ sở cho việc trao đổi văn bản điện tử giữa các Bên."],
      ["3", "Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15", "Hiệu lực từ 01/01/2026. Điều chỉnh việc thu thập, xử lý dữ liệu doanh nghiệp, cá nhân tham gia các chương trình đào tạo, kết nối giao thương."],
      ["4", "Luật Thương mại điện tử số 122/2025/QH15", "Được Quốc hội thông qua ngày 10/12/2025, hiệu lực từ 01/7/2026. Là đạo luật riêng đầu tiên về thương mại điện tử, gồm 7 chương, 41 điều. Đây là căn cứ trọng tâm của Bản ghi nhớ."],
      ["5", "Luật Tổ chức chính quyền địa phương số 72/2025/QH15", "Mô hình chính quyền địa phương hai cấp; cơ sở xác định thẩm quyền của Sở và Ủy ban nhân dân cấp xã."],
      ["6", "Nghị định số 126/2024/NĐ-CP ngày 08/10/2024", "Tổ chức, hoạt động và quản lý hội. Cơ sở pháp lý cho tư cách và phạm vi hoạt động của Bên B."],
      ["7", "Quyết định số 06/2020/QĐ-TTg ngày 21/02/2020", "Tổ chức và quản lý hội nghị, hội thảo quốc tế tại Việt Nam. Áp dụng trực tiếp cho sự kiện Go Global 2027 do có yếu tố nước ngoài."],
      ["8", "Quyết định số 1568/QĐ-BCT ngày 03/6/2025 của Bộ Công Thương", "Phê duyệt Kế hoạch tổng thể phát triển thương mại điện tử quốc gia giai đoạn 2026 – 2030; là cơ sở để địa phương xây dựng kế hoạch phù hợp điều kiện thực tế."],
      ["9", "Kế hoạch phát triển thương mại điện tử tỉnh Tây Ninh giai đoạn 2026 – 2030", "Cần bổ sung số hiệu và ngày ban hành. Theo thông tin công bố, tỉnh đặt mục tiêu đến năm 2030: 70% dân số trưởng thành mua sắm trực tuyến; doanh thu bán lẻ thương mại điện tử tăng bình quân 20 – 30%/năm, chiếm khoảng 20% tổng mức bán lẻ; mỗi năm duy trì tối thiểu 10 hoạt động xúc tiến thương mại nước ngoài, kết nối 50 doanh nghiệp tham gia giao thương ở nước ngoài và hỗ trợ 100 doanh nghiệp phát triển thương mại điện tử xuyên biên giới."],
      ["10", "Điều lệ Hiệp hội Thương mại điện tử Việt Nam", "Cần bổ sung số hiệu quyết định phê duyệt để đối chiếu phạm vi hoạt động và thẩm quyền ký kết của Chủ tịch."],
    ],
    [8, 30, 62]
  ),
);

/* ------------------------------ MỤC III ------------------------------- */
add(
  H.mucIHeading("III", "Các lưu ý pháp lý cần xử lý trước khi trình ký"),

  H.mucSoHeading("1", "Thẩm quyền ký kết"),
  H.bodyPara("Cần xác nhận bằng văn bản trước khi trình ký:"),
  H.diemNBPara("a", "Bên A: Giám đốc Sở Công Thương ký theo thẩm quyền được giao, hay phải có văn bản chấp thuận chủ trương của Ủy ban nhân dân tỉnh Tây Ninh. Với một văn kiện kéo dài đến năm 2030, có nội dung đề xuất tổ chức sự kiện quy mô lớn và liên quan đến bố trí ngân sách, khuyến nghị xin ý kiến chấp thuận chủ trương của Ủy ban nhân dân tỉnh trước ngày ký;"),
  H.diemNBPara("b", "Bên B: kiểm tra Điều lệ Hiệp hội về thẩm quyền của Chủ tịch trong việc ký kết thỏa thuận hợp tác với cơ quan nhà nước, và yêu cầu Nghị quyết của Ban Chấp hành hoặc Ban Thường vụ nếu Điều lệ có quy định."),

  H.mucSoHeading("2", "Tính chất không ràng buộc"),
  H.bodyPara("Điều 13 của dự thảo xác định rõ Bản ghi nhớ không phải là hợp đồng và không làm phát sinh nghĩa vụ tài chính, ngoại trừ các điều khoản về truyền thông, bảo mật và giá trị pháp lý. Đây là điểm cần giữ nguyên khi đàm phán, nhằm bảo đảm việc ký kết tại sự kiện không tạo ra rủi ro trách nhiệm ngoài dự kiến cho cả hai Bên."),

  H.mucSoHeading("3", "Kinh phí và ngân sách nhà nước"),
  H.bodyPara("Bên A là cơ quan hành chính nhà nước, do đó mọi khoản chi phải nằm trong dự toán được duyệt và tuân thủ pháp luật về ngân sách nhà nước. Dự thảo đã xử lý bằng cách không cam kết con số cụ thể và chuyển việc xác định kinh phí sang kế hoạch, đề án riêng. Cần lưu ý không bổ sung bất kỳ cam kết chi cụ thể nào vào Bản ghi nhớ."),

  H.mucSoHeading("4", "Sự kiện Go Global 2027 có yếu tố nước ngoài"),
  H.bodyPara("Việc mời nhà mua hàng quốc tế làm cho sự kiện thuộc phạm vi điều chỉnh của Quyết định số 06/2020/QĐ-TTg về tổ chức và quản lý hội nghị, hội thảo quốc tế tại Việt Nam. Hồ sơ xin phép cần được chuẩn bị sớm; thời gian thẩm định và phê duyệt phải được tính vào lộ trình tại khoản 4.6 của dự thảo. Ngoài ra cần rà soát quy định về xuất nhập cảnh, thị thực cho đại biểu nước ngoài và quy định về xúc tiến thương mại."),

  H.mucSoHeading("5", "Bảo vệ dữ liệu cá nhân"),
  H.bodyPara("Các hoạt động đào tạo, khảo sát, kết nối giao thương 1:1 và xây dựng cơ sở dữ liệu doanh nghiệp đều phát sinh việc xử lý dữ liệu cá nhân. Đề nghị xây dựng mẫu thông báo xử lý dữ liệu và mẫu thu thập sự đồng ý áp dụng thống nhất cho các chương trình triển khai theo Bản ghi nhớ, phù hợp Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15."),

  H.mucSoHeading("6", "Nguyên tắc không độc quyền và bình đẳng tiếp cận"),
  H.bodyPara("Do một Bên là cơ quan quản lý nhà nước, cần bảo đảm Bản ghi nhớ không tạo ra lợi thế riêng cho hội viên của Bên B so với doanh nghiệp khác trên địa bàn tỉnh khi tiếp cận các chương trình hỗ trợ sử dụng nguồn lực công. Khoản 1.2 và khoản 13.4 của dự thảo đã xử lý nội dung này; đề nghị giữ nguyên."),

  H.mucSoHeading("7", "Quyền sở hữu trí tuệ và sử dụng thương hiệu"),
  H.bodyPara("Điều 10 yêu cầu chấp thuận bằng văn bản trước khi sử dụng tên gọi, biểu trưng của Bên còn lại. Cần chuẩn bị sẵn bộ nhận diện và văn bản chấp thuận sử dụng biểu trưng phục vụ truyền thông cho lễ ký ngày 05/9/2026."),

  H.mucSoHeading("8", "Rủi ro thay đổi tổ chức bộ máy"),
  H.bodyPara("Sở Công Thương tỉnh Tây Ninh hiện nay được hình thành trên cơ sở hợp nhất Sở Công Thương tỉnh Long An và Sở Công Thương tỉnh Tây Ninh từ ngày 01/7/2025. Địa chỉ trụ sở, đầu mối liên hệ và thông tin định danh cần được xác nhận lại theo hiện trạng tổ chức tại thời điểm ký. Khoản 12.4 của dự thảo đã dự liệu trường hợp thay đổi tổ chức bộ máy."),

  H.mucSoHeading("9", "Ngôn ngữ và số bản"),
  H.bodyPara("Dự thảo quy định 04 bản tiếng Việt. Nếu ban tổ chức sự kiện có nhu cầu công bố bản tiếng Anh phục vụ truyền thông quốc tế, đề nghị lập bản dịch tham chiếu và giữ nguyên nguyên tắc bản tiếng Việt là bản gốc theo khoản 14.3."),

  H.mucSoHeading("10", "Chuẩn bị hồ sơ lễ ký"),
  H.bodyPara("Ngoài bản chính Bản ghi nhớ, cần chuẩn bị: kịch bản lễ ký, giấy ủy quyền (nếu người ký không phải người đại diện theo quy định), bảng tên, bìa ký, thông cáo báo chí và bản tóm tắt nội dung hợp tác dùng cho truyền thông."),
);

/* ------------------------------ MỤC IV -------------------------------- */
add(
  H.mucIHeading("IV", "Danh mục thông tin cần hoàn thiện trong dự thảo"),
  H.bodyPara("Các vị trí để trống trong dự thảo được đánh dấu bằng ngoặc vuông. Bảng dưới đây liệt kê theo thứ tự xuất hiện:"),
  H.tableWithHeader(
    ["STT", "Vị trí", "Thông tin cần bổ sung", "Đầu mối"],
    [
      ["1", "Tiêu đề", "Số hiệu Bản ghi nhớ theo sổ văn bản của mỗi Bên.", "Văn phòng hai Bên"],
      ["2", "Căn cứ", "Số hiệu và ngày ban hành Kế hoạch phát triển thương mại điện tử tỉnh Tây Ninh giai đoạn 2026 – 2030.", "Bên A"],
      ["3", "Căn cứ", "Số hiệu và ngày ban hành Quyết định quy định chức năng, nhiệm vụ, cơ cấu tổ chức của Sở Công Thương tỉnh Tây Ninh.", "Bên A"],
      ["4", "Căn cứ", "Số hiệu và ngày Quyết định phê duyệt Điều lệ Hiệp hội Thương mại điện tử Việt Nam.", "Bên B"],
      ["5", "Phần mở đầu", "Tên địa điểm tổ chức lễ ký và tên chính thức của sự kiện ngày 05/9/2026.", "Ban tổ chức sự kiện"],
      ["6", "Thông tin Bên A", "Địa chỉ trụ sở, điện thoại, thư điện tử, mã số đơn vị, họ tên Giám đốc.", "Bên A"],
      ["7", "Thông tin Bên B", "Tên phường theo đơn vị hành chính hiện hành, điện thoại, thư điện tử, mã số thuế, họ tên Chủ tịch.", "Bên B"],
      ["8", "Khoản 3.2", "Số khóa đào tạo và số lượt học viên tối thiểu mỗi năm.", "Hai Bên"],
      ["9", "Khoản 4.2", "Quý tổ chức, số ngày, địa điểm, quy mô đại biểu, số doanh nghiệp, số nhà mua hàng, số quốc gia; danh sách đơn vị chủ trì, phối hợp, tài trợ.", "Ban tổ chức sự kiện"],
      ["10", "Khoản 4.4 điểm d", "Số tháng theo dõi, hỗ trợ doanh nghiệp sau sự kiện.", "Hai Bên"],
      ["11", "Khoản 4.5", "Chỉ tiêu về số doanh nghiệp, số phiên kết nối, số biên bản ghi nhớ hoặc đơn hàng, giá trị giao dịch dự kiến.", "Hai Bên"],
      ["12", "Khoản 4.6", "Ba mốc thời gian của lộ trình chuẩn bị đề án.", "Hai Bên"],
      ["13", "Khoản 5.1", "Danh mục chính thức các nhóm ngành hàng trọng điểm của tỉnh.", "Bên A"],
      ["14", "Khoản 5.6", "Chỉ tiêu hỗ trợ doanh nghiệp, sản phẩm lên sàn, doanh nghiệp xuất khẩu qua thương mại điện tử.", "Hai Bên"],
      ["15", "Khoản 7.2", "Mô tả chính sách ưu đãi chi phí của Bên B dành cho doanh nghiệp tỉnh.", "Bên B"],
      ["16", "Khoản 8.1", "Số ngày thành lập Tổ công tác chung kể từ ngày ký.", "Hai Bên"],
      ["17", "Khoản 8.3", "Họ tên, chức vụ, đơn vị, điện thoại, thư điện tử của đầu mối mỗi Bên.", "Hai Bên"],
      ["18", "Khoản 8.6", "Mốc ngày tháng hoàn thành báo cáo chung hằng năm.", "Hai Bên"],
      ["19", "Khoản 12.4 điểm d", "Số tháng bất khả kháng làm căn cứ chấm dứt.", "Ban pháp chế"],
      ["20", "Khoản 14.2", "Năm của Kế hoạch triển khai tại Phụ lục 01.", "Hai Bên"],
      ["21", "Phần ký", "Họ tên người ký của mỗi Bên.", "Hai Bên"],
    ],
    [7, 17, 56, 20]
  ),
);

/* ------------------------------- MỤC V -------------------------------- */
add(
  H.mucIHeading("V", "Lộ trình đề xuất đến ngày ký"),
  H.tableWithHeader(
    ["Mốc thời gian", "Công việc", "Chủ trì"],
    [
      ["Tuần 1", "Gửi dự thảo cho Sở Công Thương tỉnh Tây Ninh; đề nghị cung cấp thông tin tại Mục IV.", "Ban pháp chế"],
      ["Tuần 2 – 3", "Hai Bên trao đổi, thống nhất nội dung ba nhóm hợp tác và bộ chỉ tiêu.", "Hai Bên"],
      ["Tuần 4", "Hoàn thiện dự thảo; xin ý kiến chấp thuận chủ trương của cấp có thẩm quyền mỗi Bên.", "Hai Bên"],
      ["Chậm nhất 15/8/2026", "Chốt bản cuối, rà soát pháp chế lần cuối, trình lãnh đạo phê duyệt.", "Ban pháp chế"],
      ["Chậm nhất 29/8/2026", "In ấn 04 bản chính, chuẩn bị hồ sơ lễ ký và thông cáo báo chí.", "Ban tổ chức sự kiện"],
      ["05/9/2026", "Ký kết Bản ghi nhớ tại sự kiện.", "Lãnh đạo hai Bên"],
    ],
    [22, 58, 20]
  ),
);

/* ------------------------------ MỤC VI -------------------------------- */
add(
  H.mucIHeading("VI", "Kiến nghị"),
  H.diemNBPara("a", "Thông qua dự thảo Bản ghi nhớ làm cơ sở trao đổi với Sở Công Thương tỉnh Tây Ninh;"),
  H.diemNBPara("b", "Giao đầu mối thu thập các thông tin tại Mục IV, hoàn thành chậm nhất ngày 15/8/2026;"),
  H.diemNBPara("c", "Xin ý kiến chấp thuận chủ trương của cấp có thẩm quyền của mỗi Bên trước khi trình ký;"),
  H.diemNBPara("d", "Xây dựng khung đề án sự kiện Go Global 2027 song song với quá trình đàm phán, do thủ tục xin phép hội nghị, hội thảo quốc tế cần thời gian chuẩn bị."),
);

add(
  H.closingSlash(),
  H.signatureBlock1Party("BAN PHÁP CHẾ", "(Ký, ghi rõ họ tên)"),
);

const doc = H.buildDoc(c);
Packer.toBuffer(doc).then(buf => {
  fs.writeFileSync(process.argv[2], buf);
  console.log("OK -> " + process.argv[2]);
});
