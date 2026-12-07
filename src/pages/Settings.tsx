import { useRef } from 'react';
import { Database, Download, Trash2, Upload } from 'lucide-react';
import { toast } from 'sonner';
import { SOURCE_INFO, STATS, setsBySource } from '../data';
import type { SetSource } from '../types';
import { exportProgress, importProgress, resetProgress } from '../lib/store';
import { Button, Card, PageHeader, SectionTitle } from '../components/kit';

export default function Settings() {
  const fileRef = useRef<HTMLInputElement>(null);

  const download = () => {
    const blob = new Blob([exportProgress()], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `geoenglish-tien-do-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
    toast.success('Đã tải file sao lưu tiến độ');
  };

  const upload = async (file: File) => {
    try {
      importProgress(await file.text());
      toast.success('Đã khôi phục tiến độ học tập');
    } catch {
      toast.error('File không hợp lệ');
    }
  };

  return (
    <div className="max-w-3xl">
      <PageHeader eyebrow="Cài đặt" title="Cài đặt & dữ liệu" />

      <SectionTitle>Tiến độ học tập</SectionTitle>
      <Card className="mb-8 divide-y">
        <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center">
          <div className="flex-1">
            <div className="font-semibold">Sao lưu tiến độ</div>
            <div className="text-sm text-muted-foreground">Tải file JSON chứa lịch sử thi, câu sai, thẻ từ vựng… để chuyển sang máy khác.</div>
          </div>
          <Button variant="secondary" onClick={download}>
            <Download /> Xuất file
          </Button>
        </div>
        <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center">
          <div className="flex-1">
            <div className="font-semibold">Khôi phục tiến độ</div>
            <div className="text-sm text-muted-foreground">Nhập file đã sao lưu. Dữ liệu hiện tại sẽ được thay thế.</div>
          </div>
          <input ref={fileRef} type="file" accept="application/json" className="hidden" onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])} />
          <Button variant="secondary" onClick={() => fileRef.current?.click()}>
            <Upload /> Nhập file
          </Button>
        </div>
        <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center">
          <div className="flex-1">
            <div className="font-semibold text-danger">Xoá toàn bộ dữ liệu</div>
            <div className="text-sm text-muted-foreground">Xoá lịch sử thi, sổ lỗi sai, tiến độ từ vựng và vấn đáp. Không thể hoàn tác.</div>
          </div>
          <Button
            variant="danger"
            onClick={() => {
              if (confirm('Xoá toàn bộ tiến độ học tập? Thao tác này không thể hoàn tác.')) {
                resetProgress();
                toast.success('Đã xoá toàn bộ dữ liệu');
              }
            }}
          >
            <Trash2 /> Xoá dữ liệu
          </Button>
        </div>
      </Card>

      <SectionTitle>Kho dữ liệu</SectionTitle>
      <Card className="p-5">
        <div className="mb-4 flex items-center gap-2 font-semibold">
          <Database className="size-4 text-primary" /> {STATS.sets} bộ đề · {STATS.questions} câu hỏi · {STATS.vocab} thuật ngữ · {STATS.oral} câu vấn đáp
        </div>
        <ul className="space-y-1.5 text-sm">
          {(Object.keys(SOURCE_INFO) as SetSource[]).map((s) => (
            <li key={s} className="flex justify-between gap-3">
              <span>{SOURCE_INFO[s].name}</span>
              <span className="text-muted-foreground tabular-nums">{setsBySource(s).length} bộ</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-[13px] text-muted-foreground">
          Một số đáp án trong ngân hàng đề gốc có lỗi (không khớp bài đọc) đã được sửa và ghi chú ngay tại câu hỏi. Dữ liệu nằm trong thư mục <code className="rounded bg-muted px-1">src/data</code>.
        </p>
      </Card>
    </div>
  );
}
