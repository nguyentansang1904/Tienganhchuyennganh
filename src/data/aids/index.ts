// Bản dịch chuyên ngành + gợi ý trả lời, tra theo id bộ đề.
// Muốn thêm: tạo file mới trong thư mục này (Record<setId, SetAid>) rồi gộp vào đây.

import type { SetAid } from '../../types';
import longReading from './long-reading';
import sampleExam from './sample-exam';
import shortReading from './short-reading';
import units0105 from './units-01-05';
import units0610 from './units-06-10';

const AIDS: Record<string, SetAid> = {
  ...sampleExam,
  ...longReading,
  ...shortReading,
  ...units0105,
  ...units0610,
};

export default AIDS;
