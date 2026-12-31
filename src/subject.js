// Thông tin riêng của môn Tư tưởng Hồ Chí Minh
import { CHAPTERS } from './chapters';
import { FORMULAS } from './data/formulas';

export default {
  key: 'tthcm-on-v2',
  brand: 'Ôn TTHCM',
  pageTitle: 'Ôn Tư tưởng Hồ Chí Minh',
  heroTitle: 'Ôn thi Tư tưởng Hồ Chí Minh',
  heroLead: 'Đọc lý thuyết 6 chương theo từng mục, thuộc sơ đồ và thẻ nhớ, rồi luyện trắc nghiệm đến khi hết câu sai. Sơ đồ cần thuộc lòng trước khi vào phòng thi:',
  heroHtml: `
<div class="circuit" aria-label="Cơ sở lý luận hình thành Tư tưởng Hồ Chí Minh">
<div class="node"><b>Dân tộc</b><small>Giá trị truyền thống Việt Nam</small></div>
<div class="arr"><span class="h">+</span><span class="v">+</span></div>
<div class="node"><b>Nhân loại</b><small><span>Phương Đông</span><span>Phương Tây</span></small></div>
<div class="arr"><span class="h">+</span><span class="v">+</span></div>
<div class="node"><b>Mác – Lênin</b><small>Cơ sở thế giới quan, phương pháp luận</small></div>
<div class="arr"><span class="h">→</span><span class="v">↓</span></div>
<div class="node hot"><b>TTHCM</b><small>+ nhân tố chủ quan của Hồ Chí Minh</small></div>
</div>
<div class="stages" style="grid-template-columns:repeat(3,1fr)"><span>Truyền thống dân tộc</span><span>Tinh hoa văn hóa nhân loại</span><span>Chủ nghĩa Mác – Lênin</span></div>
<div class="wbar" aria-label="Mục đích của Tư tưởng Hồ Chí Minh">
<div class="c" style="flex:1">Giải phóng dân tộc<small>Độc lập dân tộc</small></div>
<div class="vv" style="flex:1">Giải phóng giai cấp<small>Gắn liền chủ nghĩa xã hội</small></div>
<div class="m" style="flex:1">Giải phóng con người<small>Tự do, hạnh phúc cho nhân dân</small></div>
</div>`,
  chapters: CHAPTERS,
  formulas: FORMULAS,
  formulaTab: 'Sơ đồ & công thức',
  sources: [
    ['A', 'Bộ 270 câu', 'Bộ đề 270 câu, đã chia theo chương và giải thích cả 4 đáp án.', (q) => q.set === 'A'],
    ['B', 'Bộ 63 câu', 'Bộ đề 63 câu, đã chia theo chương và giải thích cả 4 đáp án.', (q) => q.set === 'B'],
    ['all', 'Trộn tất cả', 'Lấy ngẫu nhiên từ cả hai bộ đề.', () => true],
  ],
  srcTag: (q) => ` · <span class="gvt${q.set === 'B' ? ' bk' : ''}">${q.set === 'A' ? 'Bộ 270' : 'Bộ 63'} · câu ${q.n}</span>`,
  quizBlurb: 'Luyện tập hoặc thi thử có đồng hồ: bộ 270 câu và bộ 63 câu, giải thích cả 4 đáp án.',
  footer: 'Soạn từ slide 6 chương và 2 bộ trắc nghiệm môn Tư tưởng Hồ Chí Minh. Câu có ⚠ là câu đáp án gốc còn gây tranh luận, nên hỏi lại thầy cô. Kết quả làm bài được lưu trên trình duyệt của bạn.',
};
