// Công thức / sơ đồ cần nhớ, lấy từ 6 file slide.
// f: các dòng công thức (hiện trong khung riêng); note: ghi chú ngắn.
export const FORMULAS = [
  // ---------- Chương 1 ----------
  { ch: 1, title: 'Đối tượng nghiên cứu', f: ['Đối tượng = Toàn bộ quan điểm, lý luận trong di sản HCM', '        + Quá trình vận động, hiện thực hóa các quan điểm đó trong CMVN'] },
  { ch: 1, title: 'Phương pháp luận (5 quan điểm)', f: ['1. Thống nhất tính đảng và tính khoa học', '2. Thống nhất lý luận và thực tiễn', '3. Quan điểm lịch sử – cụ thể', '4. Quan điểm toàn diện và hệ thống', '5. Quan điểm kế thừa và phát triển'] },
  { ch: 1, title: 'Phương pháp cụ thể (3)', f: ['1. Logic + Lịch sử (và kết hợp 2 PP)', '2. Phân tích văn bản + Nghiên cứu hoạt động thực tiễn của HCM', '3. Chuyên ngành, liên ngành'] },
  { ch: 1, title: 'Phong cách HCM (5)', f: ['Tư duy · Diễn đạt · Làm việc · Ứng xử · Sinh hoạt'], note: 'Phương châm: "Dĩ bất biến, ứng vạn biến".' },

  // ---------- Chương 2 ----------
  { ch: 2, title: 'Cơ sở hình thành TT HCM', f: ['TT HCM = Cơ sở thực tiễn (VN + thế giới)', '       + Cơ sở lý luận (Truyền thống dân tộc + Tinh hoa văn hóa nhân loại + CN Mác – Lênin)', '       + Nhân tố chủ quan (Phẩm chất + Tài năng của HCM)'], note: 'CN Mác – Lênin là cơ sở lý luận quyết định bản chất cách mạng, khoa học của TT HCM.' },
  { ch: 2, title: 'Tinh hoa văn hóa nhân loại', f: ['Phương Đông: Nho giáo (tu dưỡng đạo đức) + Phật giáo (từ bi, bác ái)', 'Phương Tây: tư tưởng dân chủ, tự do – bình đẳng – bác ái', '+ Chủ nghĩa Mác – Lênin'] },
  { ch: 2, title: 'Phẩm chất HCM (4)', f: ['1. Hoài bão, lý tưởng', '2. Tư duy độc lập, sáng tạo, nhạy bén', '3. Kiên cường, bất khuất', '4. Trái tim nhân ái'] },
  { ch: 2, title: '5 thời kỳ hình thành – phát triển', f: ['Trước 5/6/1911        → Hình thành tư tưởng yêu nước, chí hướng cứu nước', '5/6/1911 – 30/12/1920 → Tìm thấy con đường cứu nước: cách mạng vô sản', '31/12/1920 – 3/2/1930 → Hình thành nội dung cơ bản về CMVN', '4/2/1930 – 28/1/1941  → Vượt qua thử thách, giữ vững đường lối', '29/1/1941 – 2/9/1969  → Tiếp tục phát triển, hoàn thiện'] },
  { ch: 2, title: 'Bước chuyển năm 1920', f: ['7/1920: đọc Sơ thảo Luận cương của Lênin (báo L’Humanité 16–17/7/1920)', '12/1920: tán thành Quốc tế III, tham gia sáng lập ĐCS Pháp', 'Yêu nước → Cộng sản  ·  Giác ngộ dân tộc → Giác ngộ giai cấp'] },
  { ch: 2, title: 'Giá trị TT HCM', f: ['Với CMVN: đưa CM GPDT đến thắng lợi + nền tảng tư tưởng, kim chỉ nam', 'Với nhân loại: mở đường GPDT gắn với tiến bộ XH + góp phần đấu tranh vì độc lập, hòa bình'] },

  // ---------- Chương 3 ----------
  { ch: 3, title: 'Độc lập dân tộc (4 nội dung)', f: ['a. Độc lập, tự do là quyền thiêng liêng, bất khả xâm phạm', 'b. Độc lập gắn liền với tự do, hạnh phúc của nhân dân', 'c. Độc lập hoàn toàn, triệt để', 'd. Độc lập gắn với thống nhất, toàn vẹn lãnh thổ'], note: '"Nếu nước độc lập mà dân không được hưởng hạnh phúc tự do, thì độc lập cũng chẳng có nghĩa lý gì."' },
  { ch: 3, title: 'Cách mạng GPDT (5 luận điểm)', f: ['a. Phải đi theo con đường cách mạng vô sản', 'b. Phải do Đảng Cộng sản lãnh đạo', 'c. Lực lượng: đại đoàn kết dân tộc, nền tảng liên minh công – nông', 'd. Chủ động, sáng tạo, có thể thắng lợi TRƯỚC CM vô sản ở chính quốc', 'e. Phải bằng bạo lực cách mạng (chính trị + vũ trang)'], note: 'Hình ảnh: "Chủ nghĩa đế quốc là con đỉa hai vòi".' },
  { ch: 3, title: 'Đặc trưng CNXH (4)', f: ['Chính trị: chế độ dân chủ, nhân dân làm chủ', 'Kinh tế: phát triển cao, chế độ công hữu về TLSX', 'Văn hóa – đạo đức – QHXH: phát triển cao, công bằng', 'Chủ thể: công trình tập thể của nhân dân, do Đảng lãnh đạo'] },
  { ch: 3, title: 'Động lực CNXH', f: ['Động lực = Vật chất + Chính trị, tinh thần + KH–KT và yếu tố quốc tế', 'Động lực quan trọng nhất: CON NGƯỜI (sức mạnh toàn dân, đoàn kết)'], note: 'Kẻ địch nguy hiểm của CNXH: chủ nghĩa cá nhân.' },
  { ch: 3, title: 'Thời kỳ quá độ', f: ['Đặc điểm lớn nhất: nước nông nghiệp lạc hậu → tiến thẳng lên CNXH, không qua TBCN', 'Nhiệm vụ: Xây (trọng tâm, lâu dài) + Chống (cải tạo xã hội cũ)'] },
  { ch: 3, title: 'Nguyên tắc xây dựng CNXH (4)', f: ['1. Trên nền tảng CN Mác – Lênin', '2. Giữ vững độc lập dân tộc', '3. Đoàn kết, học tập kinh nghiệm các nước anh em', '4. Xây đi đôi với chống'] },
  { ch: 3, title: 'Quan hệ ĐLDT ↔ CNXH', f: ['Độc lập dân tộc = cơ sở, tiền đề → tiến lên CNXH', 'CNXH = điều kiện bảo đảm độc lập dân tộc vững chắc'], note: 'Điều kiện (3): Đảng lãnh đạo · Liên minh công – nông – trí · CMVN gắn với CM thế giới.' },

  // ---------- Chương 4 ----------
  { ch: 4, title: 'Sự ra đời của Đảng (luận điểm HCM)', f: ['ĐCSVN = CN Mác – Lênin + Phong trào công nhân + Phong trào yêu nước'], note: 'Quy luật chung (Lênin) chỉ có 2 yếu tố: CN Mác – Lênin + Phong trào công nhân. HCM bổ sung "Phong trào yêu nước" — đó là điểm sáng tạo.' },
  { ch: 4, title: 'Vai trò của Đảng (3)', f: ['1. Lãnh đạo cách mạng', '2. Đề ra mục tiêu, đường lối, phương pháp cách mạng', '3. Đoàn kết lực lượng toàn dân tộc; kết hợp sức mạnh dân tộc với sức mạnh thời đại'] },
  { ch: 4, title: 'Nguyên tắc hoạt động của Đảng', f: ['Nền tảng: CN Mác – Lênin', '+ Tập trung dân chủ (nguyên tắc tổ chức cơ bản)', '+ Tự phê bình và phê bình', '+ Kỷ luật nghiêm minh, tự giác', '+ Thường xuyên tự chỉnh đốn', '+ Đoàn kết, thống nhất trong Đảng', '+ Gắn bó mật thiết với nhân dân', '+ Đoàn kết quốc tế'], note: 'Slide liệt kê 8 nguyên tắc.' },
  { ch: 4, title: 'Nhà nước của dân – do dân – vì dân', f: ['CỦA dân: mọi quyền lực thuộc về nhân dân, dân có quyền kiểm soát NN', 'DO dân: dân bầu ra, dân ủng hộ – đóng thuế, dân phê bình – xây dựng', 'VÌ dân: lấy lợi ích chính đáng của dân làm mục tiêu'], note: '"Việc gì lợi cho dân, ta phải hết sức làm. Việc gì hại đến dân, ta phải hết sức tránh."' },
  { ch: 4, title: 'Bản chất giai cấp công nhân của Nhà nước', f: ['Thể hiện ở: Đảng của GCCN lãnh đạo', '         + Định hướng đi lên CNXH', '         + Nguyên tắc tập trung dân chủ', 'Bản chất GCCN thống nhất với tính nhân dân và tính dân tộc'], note: '"Dân chủ là của quý báu nhất, chuyên chính là cái khóa."' },
  { ch: 4, title: 'Nhà nước pháp quyền', f: ['Hợp hiến, hợp pháp + Thượng tôn pháp luật + Pháp quyền nhân nghĩa'], note: 'Tổng tuyển cử đầu tiên 6/1/1946; Hiến pháp 1946, Điều 1: "Tất cả quyền bính trong nước là của toàn thể nhân dân Việt Nam".' },
  { ch: 4, title: 'Tiêu cực cần chống', f: ['Đặc quyền đặc lợi', 'Tham ô, lãng phí, quan liêu  (= 3 thứ "giặc nội xâm")', '"Tư túng", "chia rẽ", "kiêu ngạo"'] },

  // ---------- Chương 5 ----------
  { ch: 5, title: 'Vai trò của đại đoàn kết', f: ['Là vấn đề CHIẾN LƯỢC, quyết định thành công của CM', 'Là MỤC TIÊU, NHIỆM VỤ hàng đầu của CMVN'], note: '"Đoàn kết, đoàn kết, đại đoàn kết — Thành công, thành công, đại thành công."' },
  { ch: 5, title: 'Lực lượng – Nền tảng', f: ['Chủ thể: toàn dân ("mọi con dân nước Việt")', 'Nền tảng: liên minh Công – Nông – Trí thức'] },
  { ch: 5, title: 'Điều kiện xây dựng (4)', f: ['1. Lấy lợi ích chung làm điểm quy tụ', '2. Kế thừa truyền thống yêu nước – nhân nghĩa – đoàn kết', '3. Khoan dung, độ lượng với con người', '4. Niềm tin vào nhân dân'], note: '"Dễ trăm lần không dân cũng chịu, khó vạn lần dân liệu cũng xong."' },
  { ch: 5, title: 'Mặt trận dân tộc thống nhất (3 nguyên tắc)', f: ['1. Nền tảng liên minh công – nông – trí, dưới sự lãnh đạo của Đảng', '2. Hiệp thương dân chủ, trên cơ sở thống nhất lợi ích', '3. Đoàn kết lâu dài, chặt chẽ, thật sự, chân thành'] },
  { ch: 5, title: 'Phương thức xây dựng (3)', f: ['Vận động quần chúng → Thành lập đoàn thể phù hợp → Tập hợp trong Mặt trận'] },
  { ch: 5, title: 'Đoàn kết quốc tế', f: ['Mục đích: Sức mạnh dân tộc + Sức mạnh thời đại = Sức mạnh tổng hợp', 'Nguyên tắc: (a) thống nhất mục tiêu, lợi ích, có lý có tình', '           (b) độc lập, tự chủ, tự lực cánh sinh'], note: '"Muốn người ta giúp cho, thì trước hết mình phải tự giúp lấy mình đã." Thiên thời – địa lợi – nhân hòa: nhân hòa quyết định.' },

  // ---------- Chương 6 ----------
  { ch: 6, title: 'Quan hệ văn hóa với các lĩnh vực', f: ['Văn hóa ↔ Chính trị · Kinh tế · Xã hội', 'Văn hóa = mục tiêu + động lực của CM', 'Văn hóa là một mặt trận; phục vụ quần chúng'] },
  { ch: 6, title: 'Nền văn hóa mới qua các thời kỳ', f: ['Trước CMT8 (1943): 5 nội dung — tâm lý, luân lý, xã hội, chính trị, kinh tế', 'Kháng chiến chống Pháp: Dân tộc – Khoa học – Đại chúng', 'Xây dựng CNXH: nội dung XHCN + tính chất dân tộc'] },
  { ch: 6, title: 'Đạo đức', f: ['Đạo đức là GỐC, là nền tảng tinh thần của xã hội, của người cách mạng'] },
  { ch: 6, title: 'Chuẩn mực đạo đức CM (4)', f: ['1. Trung với nước, hiếu với dân  (quan trọng nhất)', '2. Cần, Kiệm, Liêm, Chính, Chí công vô tư', '3. Thương yêu con người, sống có tình nghĩa', '4. Tinh thần quốc tế trong sáng'] },
  { ch: 6, title: 'Nguyên tắc xây dựng đạo đức (3)', f: ['1. Nói đi đôi với làm, nêu gương', '2. Xây đi đôi với chống', '3. Tu dưỡng đạo đức suốt đời'], note: '"Ngọc càng mài càng sáng, vàng càng luyện càng trong."' },
  { ch: 6, title: 'Con người', f: ['Con người = Mặt sinh vật + Mặt xã hội (thống nhất)', 'Con người = Thể lực + Trí lực + Tâm lực', 'Vai trò: vốn quý nhất · vừa là mục tiêu, vừa là động lực CM'], note: '"Muốn xây dựng CNXH, trước hết cần có những con người XHCN." "Vì lợi ích trăm năm thì phải trồng người."' },
];
