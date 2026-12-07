// Bản dịch chuyên ngành + gợi ý trả lời – Đề mẫu (detienganh.docx).
import type { SetAid } from '../../types';

const aids: Record<string, SetAid> = {
  'sample-01': {
    passageVi: [
      'Đo ảnh (photogrammetry) là kỹ thuật cho phép đo đạc một đối tượng mà không cần tiếp xúc với nó. Việc đo có thể thực hiện trong không gian hai chiều và ba chiều (2D và 3D), khai thác cả ảnh tương tự (photogram – ảnh analog) chụp bằng máy chụp ảnh đo truyền thống lẫn ảnh số. Mặc dù đo ảnh ra đời để phục vụ đo vẽ kiến trúc, nó có thể được coi là công nghệ viễn thám đầu tiên dựa trên việc thu nhận các đặc tính hình học của đối tượng từ ảnh chụp. Ngày nay, đo ảnh được sử dụng rộng rãi trong đo vẽ địa hình bằng ảnh hàng không, thành lập bản đồ và cho các mục đích quân sự.',
      'Thuật ngữ viễn thám (Remote Sensing – RS) thường được dùng thay cho đo ảnh. RS là một thuật ngữ còn mới, ban đầu chỉ giới hạn ở việc làm việc với ảnh hàng không và ảnh vệ tinh. Ngày nay, viễn thám phát triển song hành, bổ trợ cho đo ảnh, mặc dù nó vẫn gắn nhiều hơn với công tác giải đoán ảnh (image interpretation).',
      'Các yếu tố cơ bản của đo ảnh truyền thống và đo ảnh số được trình bày dưới đây. Phần giới thiệu khái quát những kinh nghiệm được tích lũy dần từ đầu những năm 1800 trong lĩnh vực nhiếp ảnh, sau đó là đo ảnh vào thế kỷ XIX và, cùng với sự phát triển của ngành hàng không, là đo ảnh hàng không (aerial photogrammetry).',
      'Tọa độ 3D của các điểm trên đối tượng được xác định bằng các phép đo thực hiện trên hai hoặc nhiều tấm ảnh chụp từ các điểm chụp khác nhau: việc xử lý thích hợp các ảnh này tạo ra hiệu ứng nhìn lập thể nhân tạo (artificial stereoscopic vision). Việc nhận dạng các điểm cùng tên trên các ảnh khác nhau của cùng một đối tượng xác định một đường ngắm, hay tia ngắm (ray of sight), liên kết về mặt hình học điểm ảnh với điểm vật tương ứng. Giao điểm trong không gian của hai hoặc nhiều tia ngắm như vậy xác định vị trí 3D của điểm (theo nguyên lý giao hội thuận – forward intersection principle).',
    ],
    hints: {
      'sample-01-q1': {
        promptVi: 'Ngày nay đo ảnh chủ yếu được dùng vào việc gì?',
        tip: 'Đọc câu cuối Đoạn 1, tìm từ khóa “Nowadays” và “widely used in”. Loại các phương án chỉ là nguồn gốc (kiến trúc) hoặc dùng từ “only”.',
        cue: 'Nowadays it is widely used in topographic aerial survey and mapping, and for military purposes.',
      },
      'sample-01-q2': {
        promptVi: 'Ban đầu viễn thám (RS) chỉ giới hạn ở việc làm việc với loại dữ liệu nào sau đây?',
        tip: 'Đọc Đoạn 2, tìm cụm “originally confined to”. Chọn phương án nhắc lại đúng hai loại ảnh được nêu (thứ tự có thể đảo).',
        cue: 'RS is a young term, which was originally confined to working with aerial photographs and satellite images.',
      },
      'sample-01-q3': {
        promptVi: 'Theo bài đọc, “nguyên lý giao hội thuận” được dùng để làm gì trong đo ảnh?',
        tip: 'Đọc câu cuối Đoạn 4, chỗ có cụm “forward intersection principle” trong ngoặc; xem động từ “determines” ở phía trước. Loại các phương án về độ phân giải hay màu sắc vì bài không nhắc tới.',
        cue: 'The intersection in space of two or more of these rays determines the 3D position of the point (according to the forward intersection principle).',
      },
      'sample-01-q4': {
        promptVi: 'Đo ảnh là kỹ thuật cho phép đo đạc một đối tượng mà không cần __________ nó.',
        tip: 'Câu điền từ được chép gần như nguyên văn từ câu đầu tiên của Đoạn 1; đối chiếu từ đứng sau “without”.',
        cue: 'Photogrammetry is a technique that allows the measurement of an object without touching it.',
      },
      'sample-01-q5': {
        promptVi: 'Theo bài đọc, phát biểu nào về đo ảnh là đúng?',
        tip: 'Đọc Đoạn 1, tìm cụm “was born for”. Chú ý bẫy: “the only” (bài nói “the first”), “only … 2D” (bài nói 2D và 3D), và “satellite navigation” không có trong bài.',
        cue: 'Although photogrammetry was born for architectural survey',
      },
    },
  },
  'sample-02': {
    passageVi: [
      'Tổng quát hóa (generalization) được xem là một phần tất yếu của việc biểu diễn bản đồ (Slocum và cộng sự 2008). Việc dùng ký hiệu bản đồ để thể hiện các đối tượng không gian là một dạng tổng quát hóa; chẳng hạn, cùng một ký hiệu điểm có thể biểu thị các thành phố có diện tích khác nhau. Phân loại dữ liệu (data classification) là một dạng tổng quát hóa khác; ví dụ, một lớp có thể gồm một nhóm thành phố có quy mô dân số khác nhau.',
      'Thay đổi tỷ lệ thường là nguyên nhân dẫn đến tổng quát hóa (Foerster, Stoter và Kraak 2010). Nhiều lớp đối tượng ở Hoa Kỳ được số hóa ở tỷ lệ 1:24.000. Khi được thể hiện ở tỷ lệ 1:250.000, cùng các đối tượng đó chỉ còn chiếm một diện tích trên bản đồ nhỏ hơn rất nhiều so với bản đồ gốc. Hệ quả là các ký hiệu bản đồ trở nên dày đặc và thậm chí có thể chồng đè lên nhau. Vấn đề càng trở nên nghiêm trọng đối với những bản đồ thể hiện nhiều loại đối tượng không gian. Nhà bản đồ học giải quyết vấn đề này như thế nào? Các đối tượng không gian nằm sát nhau có thể được nhóm, gộp hoặc thu gọn thành một đối tượng duy nhất với đường bao được tinh chỉnh; một tuyến đường sắt và một đường cao tốc chạy song song dọc theo một con sông có thể phải được thay đổi hình học để tạo thêm khoảng trống giữa chúng; và ký hiệu của các đối tượng giao cắt như cầu, cầu vượt hay hầm chui có thể phải được ngắt quãng hoặc điều chỉnh.',
      'Mô hình dữ liệu vector (vector data model) chú trọng độ chính xác hình học của dữ liệu không gian địa lý trong GIS, nhưng có thể phải áp dụng nhiều nguyên tắc tổng quát hóa khác nhau đối với hình học của chúng để thể hiện các đối tượng không gian trên bản đồ một cách dễ hiểu. Vừa bảo toàn tính toàn vẹn của hình học vừa đáp ứng nhu cầu thành lập bản đồ luôn là thách thức đối với người làm bản đồ. Để giúp giải quyết thách thức này, Esri đã giới thiệu “representations” như một tùy chọn ký hiệu hóa mới. Representations cung cấp các công cụ biên tập có thể thay đổi cách hiển thị của các đối tượng không gian mà không làm thay đổi hình học của chúng trong cơ sở dữ liệu. Nhờ đó, một con sông có thể được che đi để thể hiện cây cầu bắc qua nó, và một tuyến đường sắt có thể được dịch đi một chút để nhường chỗ cho đường cao tốc chạy song song.',
    ],
    hints: {
      'sample-02-q1': {
        promptVi: 'Tổng quát hóa trong bản đồ học là gì?',
        tip: 'Đọc Đoạn 1: hai ví dụ về tổng quát hóa là “map symbols” và “data classification”. Chọn phương án gộp cả hai ý; loại phương án “increasing map detail” vì ngược nghĩa.',
        cue: 'The use of map symbols to represent spatial features is a type of generalization',
      },
      'sample-02-q2': {
        promptVi: 'Phương án nào sau đây là ví dụ về tổng quát hóa được nêu trong bài?',
        tip: 'Đọc Đoạn 1, tìm cụm “for example” và “point symbol”. Lưu ý “change of scale” là nguyên nhân của tổng quát hóa chứ không phải ví dụ về nó.',
        cue: 'the same point symbol may represent cities of different area extents',
      },
      'sample-02-q3': {
        promptVi: 'Vì sao việc thay đổi tỷ lệ thường dẫn đến nhu cầu tổng quát hóa?',
        tip: 'Đọc Đoạn 2, tìm cụm “greatly reduced amount of map space”. Chọn phương án nói về không gian bản đồ bị thu hẹp; loại các phương án “increases detail” hay “easier to read”.',
        cue: 'the same features occupy a greatly reduced amount of map space compared with the source map',
      },
      'sample-02-q4': {
        promptVi: 'Nhà bản đồ học có thể xử lý tình trạng ký hiệu bản đồ bị dày đặc bằng cách nào?',
        tip: 'Đọc Đoạn 2, ngay sau câu hỏi “How does a cartographer take care of the problem?”; tìm ba động từ đi liền nhau. Loại “adding more symbols” vì làm vấn đề tệ hơn.',
        cue: 'Spatial features in close proximity may be grouped, merged, or collapsed into one single feature with a refined outline',
      },
      'sample-02-q5': {
        promptVi: 'Điền vào chỗ trống: “Mô hình dữ liệu vector chú trọng độ chính xác hình học của dữ liệu không gian địa lý trong GIS, nhưng có thể phải áp dụng nhiều nguyên tắc tổng quát hóa đối với hình học của chúng để _______ các đối tượng không gian trên bản đồ.”',
        tip: 'Câu này chép từ câu đầu Đoạn 3; đối chiếu cụm từ đứng sau “to” và trước “spatial features on a map”.',
        cue: 'various generalization principles may have to be applied to their geometries to intelligibly represent spatial features on a map',
      },
    },
  },
};

export default aids;
