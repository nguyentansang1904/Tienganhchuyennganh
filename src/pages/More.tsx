import { PageHeader } from '../components/kit';
import RowLink from '../components/RowLink';

const GROUPS = [
  {
    title: 'Học thêm',
    items: [
      { to: '/vocab', title: 'Từ vựng', desc: 'Thẻ ghi nhớ, đố nghĩa và danh sách thuật ngữ' },
      { to: '/practice', title: 'Luyện theo dạng bài', desc: 'Chọn bộ đề theo từng nguồn' },
      { to: '/oral', title: 'Vấn đáp', desc: '30 câu hỏi kèm bài trả lời mẫu' },
      { to: '/bank', title: 'Ngân hàng đề', desc: 'Xem và tra cứu toàn bộ đề' },
    ],
  },
  {
    title: 'Của bạn',
    items: [
      { to: '/progress', title: 'Thống kê', desc: 'Tiến độ và hoạt động học' },
      { to: '/history', title: 'Lịch sử thi', desc: 'Xem lại các bài đã nộp' },
      { to: '/settings', title: 'Cài đặt', desc: 'Sao lưu và khôi phục tiến độ' },
    ],
  },
];

export default function More() {
  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader title="Thêm" />
      {GROUPS.map((g) => (
        <section key={g.title} className="mb-9">
          <h2 className="mb-2 text-[13px] text-muted-foreground">{g.title}</h2>
          <div className="divide-y border-y">
            {g.items.map((i) => (
              <RowLink key={i.to} {...i} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
