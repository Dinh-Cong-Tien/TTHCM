// Công thức / sơ đồ cần nhớ, lấy từ 6 file slide.
// Chỉ dùng ký hiệu có trong slide: dấu = + → => và các chữ viết tắt slide dùng
// (TT HCM, CM, CMVN, CNXH, XHCN, GPDT, CMGPDT, CMVS, ĐCS, PTCN, PTYN, GCCN, ND, DT, VH, XH, KT, MT, ĐĐK, ĐK, ĐL, TN, QT, TG, QC, XD, PT, TLSX, QHXH…).
// f: các dòng công thức (chuỗi, hoặc [nhãn, công thức]); k: giải thích [ký hiệu, nghĩa]; note: ghi chú.
export const FORMULAS = [
  // ---------- Chương 1 ----------
  { ch: 1, title: 'Đối tượng nghiên cứu', f: ['Đối tượng = Quan điểm, lý luận của HCM + Quá trình hiện thực hóa trong CMVN'], k: [
    ['Quan điểm, lý luận', 'toàn bộ quan điểm, lý luận trong di sản Hồ Chí Minh'],
    ['Quá trình', 'quá trình vận động, hiện thực hóa các quan điểm đó trong cách mạng Việt Nam'],
  ] },
  { ch: 1, title: 'Phương pháp luận (5 quan điểm)', f: ['1. Tính đảng + Tính khoa học', '2. Lý luận + Thực tiễn', '3. Lịch sử – cụ thể', '4. Toàn diện + Hệ thống', '5. Kế thừa + PT'], k: [
    ['+', 'thống nhất giữa hai mặt'],
    ['PT', 'phát triển'],
  ] },
  { ch: 1, title: 'Phương pháp cụ thể (3)', f: ['1. Logic + Lịch sử', '2. Phân tích văn bản + Nghiên cứu thực tiễn của HCM', '3. Chuyên ngành + Liên ngành'], k: [
    ['+', 'kết hợp các phương pháp'],
  ] },
  { ch: 1, title: 'Phong cách HCM (5)', f: ['Tư duy + Diễn đạt + Làm việc + Ứng xử + Sinh hoạt'], note: 'Phương châm: "Dĩ bất biến, ứng vạn biến".' },

  // ---------- Chương 2 ----------
  { ch: 2, title: 'Cơ sở hình thành TT HCM', f: ['TT HCM = Thực tiễn + Lý luận + Chủ quan', 'Thực tiễn = VN + TG', 'Lý luận = Truyền thống DT + Tinh hoa VH nhân loại + CN Mác – Lênin', 'Chủ quan = Phẩm chất + Tài năng của HCM'], k: [
    ['TT HCM', 'tư tưởng Hồ Chí Minh'],
    ['VN + TG', 'cơ sở thực tiễn Việt Nam + thế giới'],
    ['DT · VH', 'dân tộc · văn hóa'],
    ['CN Mác – Lênin', 'chủ nghĩa Mác – Lênin'],
  ], note: 'CN Mác – Lênin là cơ sở lý luận quyết định bản chất cách mạng, khoa học của TT HCM.' },
  { ch: 2, title: 'Tinh hoa VH nhân loại', f: ['Tinh hoa VH nhân loại = Phương Đông + Phương Tây', 'Phương Đông = Nho giáo + Phật giáo', 'Phương Tây = Dân chủ + Tự do – Bình đẳng – Bác ái'], k: [
    ['Nho giáo', 'tu dưỡng đạo đức'],
    ['Phật giáo', 'từ bi, bác ái'],
  ], note: 'Cùng với đó là CN Mác – Lênin trong cơ sở lý luận.' },
  { ch: 2, title: 'Phẩm chất HCM (4)', f: ['Phẩm chất = Hoài bão + Tư duy + Kiên cường + Nhân ái'], k: [
    ['Hoài bão', 'hoài bão, lý tưởng'],
    ['Tư duy', 'tư duy độc lập, sáng tạo, nhạy bén'],
    ['Kiên cường', 'kiên cường, bất khuất'],
    ['Nhân ái', 'trái tim nhân ái'],
  ] },
  { ch: 2, title: '5 thời kỳ hình thành – PT', f: ['1911 → 1920 → 1930 → 1941 → 1969'], k: [
    ['Trước 5/6/1911', 'HT tư tưởng yêu nước, chí hướng cứu nước'],
    ['5/6/1911 – 30/12/1920', 'tìm thấy con đường cứu nước: CMVS'],
    ['31/12/1920 – 3/2/1930', 'HT nội dung cơ bản về CMVN'],
    ['4/2/1930 – 28/1/1941', 'vượt qua thử thách, giữ vững đường lối'],
    ['29/1/1941 – 2/9/1969', 'tiếp tục PT, hoàn thiện'],
    ['HT · PT', 'hình thành · phát triển'],
  ] },
  { ch: 2, title: 'Bước chuyển năm 1920', f: ['Yêu nước → Cộng sản', 'Giác ngộ DT → Giác ngộ giai cấp'], k: [
    ['7/1920', 'đọc Sơ thảo Luận cương của Lênin (báo L’Humanité 16–17/7/1920)'],
    ['12/1920', 'tán thành Quốc tế III, tham gia sáng lập ĐCS Pháp'],
  ] },
  { ch: 2, title: 'Giá trị TT HCM', f: ['Giá trị = Với CMVN + Với nhân loại'], k: [
    ['Với CMVN', 'đưa CM GPDT đến thắng lợi + nền tảng tư tưởng, kim chỉ nam'],
    ['Với nhân loại', 'mở đường GPDT gắn với tiến bộ XH + góp phần đấu tranh vì ĐL dân tộc, hòa bình'],
  ] },

  // ---------- Chương 3 ----------
  { ch: 3, title: 'Độc lập dân tộc (4 nội dung)', f: ['1. ĐL, tự do = quyền thiêng liêng, bất khả xâm phạm', '2. ĐL + Tự do, hạnh phúc của ND', '3. ĐL hoàn toàn, triệt để', '4. ĐL + Thống nhất, toàn vẹn lãnh thổ'], k: [
    ['ĐL', 'độc lập'],
    ['ND', 'nhân dân'],
    ['+', 'gắn liền với'],
  ], note: '"Nếu nước độc lập mà dân không được hưởng hạnh phúc tự do, thì độc lập cũng chẳng có nghĩa lý gì."' },
  { ch: 3, title: 'CMGPDT (5 luận điểm)', f: ['CMGPDT = CMVS + ĐCS lãnh đạo + ĐĐK + Chủ động, sáng tạo + Bạo lực CM', 'Bạo lực CM = Chính trị + Vũ trang'], k: [
    ['CMGPDT', 'cách mạng giải phóng dân tộc'],
    ['CMVS', 'phải đi theo con đường cách mạng vô sản'],
    ['ĐĐK', 'lực lượng: đại đoàn kết dân tộc, nền tảng liên minh công – nông'],
    ['Chủ động, sáng tạo', 'có thể thắng lợi TRƯỚC CM vô sản ở chính quốc'],
  ], note: 'Hình ảnh: "Chủ nghĩa đế quốc là con đỉa hai vòi".' },
  { ch: 3, title: 'Đặc trưng CNXH (4)', f: ['CNXH = Chính trị + KT + VH, ĐĐ, QHXH + Chủ thể'], k: [
    ['Chính trị', 'chế độ dân chủ, ND làm chủ'],
    ['KT', 'kinh tế PT cao, chế độ công hữu về TLSX'],
    ['VH, ĐĐ, QHXH', 'văn hóa, đạo đức, quan hệ xã hội PT cao, công bằng'],
    ['Chủ thể', 'công trình tập thể của ND, do Đảng lãnh đạo'],
  ] },
  { ch: 3, title: 'Động lực CNXH', f: ['Động lực = Vật chất + Chính trị, tinh thần + Khoa học – kỹ thuật + QT', 'Động lực quan trọng nhất = Con người'], k: [
    ['QT', 'yếu tố quốc tế'],
    ['Con người', 'sức mạnh toàn dân, đoàn kết'],
  ], note: 'Kẻ địch nguy hiểm của CNXH: chủ nghĩa cá nhân.' },
  { ch: 3, title: 'Thời kỳ quá độ', f: ['Nông nghiệp lạc hậu → CNXH (không qua tư bản chủ nghĩa)', 'Nhiệm vụ = Xây + Chống'], k: [
    ['Nông nghiệp lạc hậu', 'đặc điểm lớn nhất của nước ta'],
    ['Xây', 'trọng tâm, lâu dài'],
    ['Chống', 'cải tạo XH cũ'],
  ] },
  { ch: 3, title: 'Nguyên tắc XD CNXH (4)', f: ['1. Nền tảng CN Mác – Lênin', '2. Giữ vững ĐL dân tộc', '3. ĐK, học tập các nước anh em', '4. Xây + Chống'], k: [
    ['XD · ĐK', 'xây dựng · đoàn kết'],
    ['Xây + Chống', 'xây đi đôi với chống'],
  ] },
  { ch: 3, title: 'Quan hệ ĐL dân tộc – CNXH', f: ['ĐL dân tộc → CNXH', 'CNXH => ĐL dân tộc vững chắc'], k: [
    ['→', 'ĐL dân tộc là cơ sở, tiền đề để tiến lên CNXH'],
    ['=>', 'CNXH là điều kiện bảo đảm ĐL dân tộc vững chắc'],
  ], note: 'Điều kiện (3): Đảng lãnh đạo · Liên minh công – nông – trí · CMVN gắn với CM thế giới.' },

  // ---------- Chương 4 ----------
  { ch: 4, title: 'Sự ra đời của ĐCSVN (luận điểm HCM)', f: ['ĐCSVN = CN Mác – Lênin + PTCN + PTYN', ['Quy luật chung (Lênin)', 'ĐCS = CN Mác – Lênin + PTCN']], k: [
    ['PTCN', 'phong trào công nhân'],
    ['PTYN', 'phong trào yêu nước — HCM bổ sung, là điểm sáng tạo'],
  ] },
  { ch: 4, title: 'Vai trò của Đảng (3)', f: ['1. Lãnh đạo CM', '2. Đề ra mục tiêu, đường lối, phương pháp CM', '3. ĐK toàn DT + Sức mạnh DT + Sức mạnh thời đại'], k: [
    ['ĐK', 'đoàn kết lực lượng'],
  ] },
  { ch: 4, title: 'Nguyên tắc hoạt động của Đảng (8)', f: ['Nền tảng: CN Mác – Lênin', '+ Tập trung dân chủ + Tự phê bình và phê bình', '+ Kỷ luật + Tự chỉnh đốn + ĐK trong Đảng', '+ Gắn bó với ND + ĐK QT'], k: [
    ['Tập trung dân chủ', 'nguyên tắc tổ chức cơ bản'],
    ['Kỷ luật', 'nghiêm minh, tự giác'],
    ['ĐK · QT · ND', 'đoàn kết · quốc tế · nhân dân'],
  ] },
  { ch: 4, title: 'Nhà nước của dân – do dân – vì dân', f: ['Nhà nước = Của dân + Do dân + Vì dân'], k: [
    ['Của dân', 'mọi quyền lực thuộc về ND, dân có quyền kiểm soát Nhà nước'],
    ['Do dân', 'dân bầu ra, dân ủng hộ – đóng thuế, dân phê bình – XD'],
    ['Vì dân', 'lấy lợi ích chính đáng của dân làm mục tiêu'],
  ], note: '"Việc gì lợi cho dân, ta phải hết sức làm. Việc gì hại đến dân, ta phải hết sức tránh."' },
  { ch: 4, title: 'Bản chất GCCN của Nhà nước', f: ['Bản chất GCCN = Đảng của GCCN lãnh đạo + Định hướng CNXH + Tập trung dân chủ', 'Bản chất GCCN + Tính ND + Tính DT (thống nhất)'], k: [
    ['GCCN', 'giai cấp công nhân'],
  ], note: '"Dân chủ là của quý báu nhất, chuyên chính là cái khóa."' },
  { ch: 4, title: 'Nhà nước pháp quyền', f: ['Pháp quyền = Hợp hiến, hợp pháp + Thượng tôn pháp luật + Nhân nghĩa'], note: 'Tổng tuyển cử đầu tiên 6/1/1946; Hiến pháp 1946, Điều 1: "Tất cả quyền bính trong nước là của toàn thể nhân dân Việt Nam".' },
  { ch: 4, title: 'Tiêu cực cần chống', f: ['Giặc nội xâm = Tham ô + Lãng phí + Quan liêu', 'Chống: Đặc quyền đặc lợi + "Tư túng" + "Chia rẽ" + "Kiêu ngạo"'] },

  // ---------- Chương 5 ----------
  { ch: 5, title: 'Vai trò của ĐĐK', f: ['ĐĐK = Chiến lược + Mục tiêu, nhiệm vụ hàng đầu'], k: [
    ['ĐĐK', 'đại đoàn kết dân tộc'],
    ['Chiến lược', 'quyết định thành công của CM'],
  ], note: '"Đoàn kết, đoàn kết, đại đoàn kết — Thành công, thành công, đại thành công."' },
  { ch: 5, title: 'Lực lượng – Nền tảng', f: ['Chủ thể = Toàn dân', 'Nền tảng = Công nhân + Nông dân + Trí thức'], k: [
    ['Toàn dân', '"mọi con dân nước Việt"'],
  ] },
  { ch: 5, title: 'Điều kiện XD ĐĐK (4)', f: ['1. Lợi ích chung', '2. Truyền thống yêu nước – nhân nghĩa – ĐK', '3. Khoan dung, độ lượng', '4. Niềm tin vào ND'], note: '"Dễ trăm lần không dân cũng chịu, khó vạn lần dân liệu cũng xong."' },
  { ch: 5, title: 'MTDT TN (3 nguyên tắc)', f: ['1. Nền tảng Công – Nông – Trí + Đảng lãnh đạo', '2. Hiệp thương dân chủ + Thống nhất lợi ích', '3. ĐK lâu dài, chặt chẽ, thật sự, chân thành'], k: [
    ['MTDT TN', 'Mặt trận dân tộc thống nhất'],
  ] },
  { ch: 5, title: 'Phương thức XD (3)', f: ['Vận động QC → Đoàn thể → MT'], k: [
    ['QC', 'quần chúng'],
    ['Đoàn thể', 'thành lập đoàn thể phù hợp'],
    ['MT', 'tập hợp trong Mặt trận'],
  ] },
  { ch: 5, title: 'Đoàn kết QT', f: ['Sức mạnh DT + Sức mạnh thời đại = Sức mạnh tổng hợp', 'Nguyên tắc = Thống nhất mục tiêu, lợi ích + ĐL, tự chủ'], k: [
    ['Thống nhất mục tiêu, lợi ích', 'có lý, có tình'],
    ['ĐL, tự chủ', 'tự lực cánh sinh'],
  ], note: '"Muốn người ta giúp cho, thì trước hết mình phải tự giúp lấy mình đã." Thiên thời – địa lợi – nhân hòa: nhân hòa quyết định.' },

  // ---------- Chương 6 ----------
  { ch: 6, title: 'VH với các lĩnh vực', f: ['VH + Chính trị + KT + XH (quan hệ)', 'VH = Mục tiêu + Động lực của CM'], k: [
    ['Lưu ý', 'VH là một mặt trận; phục vụ QC'],
  ] },
  { ch: 6, title: 'Nền VH mới qua các thời kỳ', f: [['1943', 'VH = Tâm lý + Luân lý + XH + Chính trị + KT'], ['Kháng chiến chống Pháp', 'VH = DT + Khoa học + Đại chúng'], ['XD CNXH', 'VH = Nội dung XHCN + Tính chất DT']] },
  { ch: 6, title: 'ĐĐ', f: ['ĐĐ = Gốc, nền tảng tinh thần của XH, của người CM'], k: [
    ['ĐĐ', 'đạo đức'],
  ] },
  { ch: 6, title: 'Chuẩn mực ĐĐ CM (4)', f: ['1. Trung với nước, hiếu với dân (quan trọng nhất)', '2. Cần, Kiệm, Liêm, Chính, Chí công vô tư', '3. Thương yêu con người', '4. Tinh thần QT trong sáng'] },
  { ch: 6, title: 'Nguyên tắc XD ĐĐ (3)', f: ['1. Nói + Làm, nêu gương', '2. Xây + Chống', '3. Tu dưỡng suốt đời'], k: [
    ['+', 'đi đôi với'],
  ], note: '"Ngọc càng mài càng sáng, vàng càng luyện càng trong."' },
  { ch: 6, title: 'Con người', f: ['Con người = Mặt sinh vật + Mặt XH', 'Con người = Thể lực + Trí lực + Tâm lực', 'Con người = Mục tiêu + Động lực của CM'], k: [
    ['Vai trò', 'vốn quý nhất'],
  ], note: '"Muốn XD CNXH, trước hết cần có những con người XHCN." "Vì lợi ích trăm năm thì phải trồng người."' },
];
