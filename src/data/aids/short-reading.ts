// Bản dịch chuyên ngành + gợi ý trả lời – Ngân hàng đề V2: Bài đọc ngắn.
import type { SetAid } from '../../types';

const aids: Record<string, SetAid> = {
  'short-01': {
    passageVi: [
      'Thuật ngữ địa tin học (geoinformatics) được ghép từ hai từ: geo (Trái Đất) và informatics (tin học – ngành nghiên cứu về xử lý thông tin). Vì vậy, có thể hiểu địa tin học là sự kết hợp giữa các khoa học về Trái Đất và tin học. Nói một cách khái quát, địa tin học nghiên cứu việc ứng dụng công nghệ thông tin để thu thập, phân tích, lưu trữ, truy xuất, biểu diễn và phổ biến thông tin về Trái Đất.',
      'Người ta cho rằng thuật ngữ “địa tin học” mới chỉ xuất hiện cách đây vài thập kỷ, là kết quả của sự tích hợp ba ngành: đo ảnh (photogrammetry), viễn thám (remote sensing) và hệ thống thông tin địa lý (geographic information systems – GIS).',
      'Bên cạnh đó còn có một thuật ngữ khác là “geomatics” (ngành khoa học đo đạc – bản đồ tích hợp), lần đầu được sử dụng ở Canada tại Đại học Laval vào đầu những năm 1980 để chỉ các ngành nêu trên, xuất phát từ nhận thức rằng năng lực tính toán ngày càng tăng đang tạo nên cuộc cách mạng trong các ngành đo đạc và biểu diễn dữ liệu. Theo Khoa Kỹ thuật Geomatics, Đại học Calgary, “Kỹ thuật Geomatics là một ngành hiện đại, tích hợp việc thu nhận, mô hình hóa, phân tích và quản lý dữ liệu có tham chiếu không gian (spatially referenced data), tức là dữ liệu được xác định theo vị trí của chúng”.',
    ],
    hints: {
      'short-01-q1': {
        promptVi: 'Thuật ngữ “geoinformatics” gồm bao nhiêu từ?',
        tip: 'Đọc câu đầu tiên của Đoạn 1, tìm cụm “consists of”. Mẫu trả lời: “It consists of … words.”',
        cue: 'The term geoinformatics consists of two words, geo (Earth) and informatics (the study of information processing).',
      },
      'short-01-q2': {
        promptVi: 'Nói khái quát, địa tin học nghiên cứu về vấn đề gì?',
        tip: 'Tìm cụm “broadly deals with” ở cuối Đoạn 1 và chép phần phía sau. Mẫu trả lời: “It broadly deals with the use of …”',
        cue: 'We can say that Geoinformatics broadly deals with the use of information technology for collection, analysis, storage, retrieval, representation and dissemination of information about the Earth.',
      },
      'short-01-q3': {
        promptVi: 'Người ta cho rằng thuật ngữ “geoinformatics” ra đời do sự tích hợp của những ngành nào?',
        tip: 'Đọc Đoạn 2, tìm từ khóa “integration of three disciplines, namely”. Liệt kê đủ ba ngành. Mẫu trả lời: “It came from the integration of …, … and …”',
        cue: 'as a result of the integration of three disciplines, namely photogrammetry, remote sensing and geographic information systems',
      },
      'short-01-q4': {
        promptVi: 'Thuật ngữ “geomatics” được dùng lần đầu ở Canada vào khi nào?',
        tip: 'Đọc câu đầu Đoạn 3, tìm cụm “first used in Canada” rồi tìm mốc thời gian đứng sau. Mẫu trả lời: “It was first used in …”',
        cue: 'which was first used in Canada at Laval University in the early 1980s',
      },
      'short-01-q5': {
        promptVi: 'Theo Khoa Kỹ thuật Geomatics, Đại học Calgary, Kỹ thuật Geomatics là gì?',
        tip: 'Đọc phần trích dẫn trong ngoặc kép ở cuối Đoạn 3. Mẫu trả lời: “Geomatics Engineering is a modern discipline, which integrates …”',
        cue: 'Geomatics Engineering is a modern discipline, which integrates acquisition, modelling, analysis, and management of spatially referenced data',
      },
    },
  },
  'short-02': {
    passageVi: [
      'Hiệp hội Công nghiệp Geomatics Canada (GIAC) định nghĩa geomatics là “một lĩnh vực công nghệ và dịch vụ tập trung vào việc thu nhận, lưu trữ, phân tích, phổ biến và quản lý thông tin có tham chiếu địa lý (geographically referenced information) nhằm hỗ trợ ra quyết định tốt hơn”.',
      'Từ Geomatics có nguồn gốc từ từ tiếng Pháp Géomatique, do Dubuisson – một nhà đo ảnh (photogrammetrist) người Pháp – đặt ra. Thuật ngữ Geomatics được dùng phổ biến hơn ở Bắc Mỹ, trong khi Geoinformatics dường như thông dụng hơn ở châu Âu, chẳng hạn ở Hà Lan, nơi có Khoa Địa tin học tại Viện ITC nổi tiếng (Viện Quốc tế về Đo đạc Hàng không – Vũ trụ và Khoa học Trái Đất).',
      'Michalak (2000) coi thuật ngữ “geomatics” có thể dùng thay thế cho “geoinformatics”. Tuy nhiên, một số người cho rằng mặc dù cả geomatics và geoinformatics đều bao hàm và dựa rất nhiều vào lý thuyết cũng như ứng dụng thực tiễn của trắc địa cao cấp (geodesy), hai thuật ngữ này vẫn mang những ý nghĩa khác nhau.',
      'Theo Jachimski (2001), “geoinformatics” là “...khoa học về thu thập, xử lý và phổ biến thông tin được xác định về mặt không gian trong hệ thống Trái Đất”.',
    ],
    hints: {
      'short-02-q1': {
        promptVi: 'Từ Geomatics có nguồn gốc từ đâu?',
        tip: 'Đọc câu đầu Đoạn 2, tìm cụm “is derived from”. Mẫu trả lời: “It is derived from the … word …”',
        cue: 'The word Geomatics is derived from the French word Géomatique',
      },
      'short-02-q2': {
        promptVi: 'Thuật ngữ Geomatics được dùng phổ biến hơn ở đâu?',
        tip: 'Đọc Đoạn 2, tìm cụm “more commonly used in”. Mẫu trả lời: “It is more commonly used in …”',
        cue: 'The term Geomatics is more commonly used in North America',
      },
      'short-02-q3': {
        promptVi: 'Thuật ngữ Geoinformatics dường như thông dụng hơn ở đâu?',
        tip: 'Vẫn ở Đoạn 2, sau từ nối “whereas”, tìm cụm “more popular in”. Mẫu trả lời: “It seems to be more popular in …”',
        cue: 'whereas Geoinformatics seems to be more popular in Europe',
      },
      'short-02-q4': {
        promptVi: 'Michalak coi thuật ngữ nào có thể dùng thay thế cho “geoinformatics”?',
        tip: 'Đọc câu đầu Đoạn 3, tìm tên Michalak và từ “interchangeable”. Mẫu trả lời: “He considers the term … to be interchangeable with ‘geoinformatics’.”',
        cue: 'Michalak (2000) considers the term ‘geomatics’ to be interchangeable with ‘geoinformatics’.',
      },
      'short-02-q5': {
        promptVi: 'Ai đã định nghĩa “geoinformatics” là “...khoa học về thu thập, xử lý và phổ biến thông tin được xác định về mặt không gian trong hệ thống Trái Đất”?',
        tip: 'Đọc Đoạn 4, tìm tên tác giả đứng sau “According to”. Mẫu trả lời: “It was defined by …”',
        cue: 'According to Jachimski (2001), ‘geoinformatics’ is',
      },
    },
  },
  'short-04': {
    passageVi: [
      'Một hệ quy chiếu không gian (spatial reference system) cần phải có hệ quy chiếu (datum). Vì vậy, độ chính xác (accuracy) của datum là một vấn đề quan trọng trong thành lập bản đồ. NAD27 được xây dựng dựa trên kết quả đo đạc khoảng 26.000 điểm trạm (station), tại mỗi điểm đều xác định tọa độ vĩ độ và kinh độ. Để nâng cao độ chính xác của NAD27, NAD83 đã sử dụng tổng cộng 250.000 điểm trạm, bằng cách kết hợp các điểm của NAD27 với các vị trí bổ sung được đo từ dữ liệu vệ tinh Doppler. Các lần cập nhật NAD83 sau đó đều dựa vào công nghệ GPS để xác định các vị trí trên bề mặt Trái Đất và đưa chúng vào NAD83.',
      'Mỗi datum mới đều thể hiện sự cải thiện về độ chính xác khi định vị các điểm trên hệ tọa độ địa lý (geographic coordinate system). Độ chính xác được nâng cao này rất quan trọng đối với việc xác định ranh giới thửa đất (land parcel boundaries), xây dựng đường giao thông, đường ống và nhiều công việc khác. Tuy nhiên, đối với nhiều người dùng GIS, sự dịch chuyển datum (datum shift) có lẽ còn quan trọng hơn độ chính xác của datum. Nguyên nhân là một dự án GIS thường sử dụng các lớp dữ liệu (layer) từ nhiều nguồn khác nhau, có thể dựa trên các datum khác nhau. Nếu không thực hiện phép chuyển đổi datum hay phép chuyển đổi hệ tọa độ địa lý (geographic transformation), các lớp dữ liệu này sẽ không chồng khớp chính xác (register correctly) với nhau.',
    ],
    hints: {
      'short-04-q1': {
        promptVi: 'Hệ quy chiếu không gian cần có yếu tố gì?',
        tip: 'Đọc câu đầu tiên của Đoạn 1, tìm động từ “requires”. Mẫu trả lời: “It requires …”',
        cue: 'A spatial reference system requires a datum.',
      },
      'short-04-q2': {
        promptVi: 'Mục đích của NAD83 là gì?',
        tip: 'Trong Đoạn 1, tìm cấu trúc chỉ mục đích “To improve …” đứng trước NAD83. Mẫu trả lời: “Its purpose is to …”',
        cue: 'To improve the accuracy of NAD27, NAD83 used a total of 250,000 stations',
      },
      'short-04-q3': {
        promptVi: 'NAD83 đã sử dụng bao nhiêu điểm trạm để nâng cao độ chính xác của NAD27?',
        tip: 'Đọc Đoạn 1, tìm cụm “a total of”. Cẩn thận: 26,000 là số điểm của NAD27, không phải NAD83. Mẫu trả lời: “It used … stations.”',
        cue: 'NAD83 used a total of 250,000 stations by combining those stations from NAD27 and additional positions measured from Doppler satellite data',
      },
      'short-04-q4': {
        promptVi: 'Các lần cập nhật NAD83 sau đó đã dựa vào công nghệ gì để xác định vị trí trên bề mặt Trái Đất?',
        tip: 'Đọc câu cuối Đoạn 1, tìm cụm “subsequent updates” và “relied on”. Mẫu trả lời: “They have relied on …”',
        cue: 'The subsequent updates of NAD83 have relied on GPS technology to identify locations on the Earth’s surface',
      },
      'short-04-q5': {
        promptVi: 'Vì sao sự dịch chuyển datum có lẽ quan trọng hơn độ chính xác của datum?',
        tip: 'Đọc Đoạn 2, tìm câu bắt đầu bằng “This is because”. Mẫu trả lời: “Because a GIS project tends to …”',
        cue: 'This is because a GIS project tends to involve layers from different sources, which may be based on different datums.',
      },
    },
  },
  'short-05': {
    passageVi: [
      'Tỷ lệ bản đồ (map scale) là tỷ số giữa khoảng cách trên bản đồ và khoảng cách tương ứng ngoài thực địa. Định nghĩa này áp dụng cho mọi đơn vị đo. Bản đồ tỷ lệ 1:24.000 có thể hiểu là 1 cm trên bản đồ tương ứng với 24.000 cm (240 m) ngoài thực địa. Bản đồ tỷ lệ 1:24.000 cũng có thể hiểu là 1 inch trên bản đồ tương ứng với 24.000 inch (2000 feet) ngoài thực địa. Dù dùng đơn vị đo nào, 1:24.000 vẫn là tỷ lệ lớn hơn 1:100.000, và cùng một đối tượng không gian (ví dụ một thị trấn) sẽ hiện lên lớn hơn trên bản đồ tỷ lệ 1:24.000 so với trên bản đồ tỷ lệ 1:100.000. Một số nhà bản đồ học coi các bản đồ có tỷ lệ từ 1:24.000 trở lên là bản đồ tỷ lệ lớn.',
      'Không nên nhầm lẫn tỷ lệ bản đồ với quy mô không gian (spatial scale) – một thuật ngữ thường dùng trong quản lý tài nguyên thiên nhiên. Quy mô không gian chỉ kích thước của khu vực hay phạm vi. Khác với tỷ lệ bản đồ, quy mô không gian không được định nghĩa một cách chặt chẽ. Quy mô không gian lớn đơn giản có nghĩa là nó bao phủ một khu vực rộng hơn so với quy mô không gian nhỏ. Do đó, một quy mô không gian lớn đối với nhà sinh thái học lại là một tỷ lệ bản đồ nhỏ đối với nhà bản đồ học.',
    ],
    hints: {
      'short-05-q1': {
        promptVi: 'Tỷ số giữa khoảng cách trên bản đồ và khoảng cách tương ứng ngoài thực địa được gọi là gì?',
        tip: 'Đọc câu đầu tiên của Đoạn 1; đáp án là chủ ngữ của câu định nghĩa. Mẫu trả lời: “It is …”',
        cue: 'Map scale is the ratio of the map distance to the corresponding ground distance.',
      },
      'short-05-q2': {
        promptVi: 'Trên bản đồ tỷ lệ 1:24.000, 1 cm trên bản đồ tương ứng với bao nhiêu cm ngoài thực địa?',
        tip: 'Đọc Đoạn 1, tìm câu có “1 centimeter represents”. Đừng nhầm với ví dụ dùng inch. Mẫu trả lời: “It represents … centimeters on the ground.”',
        cue: 'A 1:24,000 scale map can mean that a map distance of 1 centimeter represents 24,000 centimeters (240 meters) on the ground.',
      },
      'short-05-q3': {
        promptVi: 'Cùng một đối tượng không gian hiện lên như thế nào trên bản đồ tỷ lệ 1:24.000 so với bản đồ tỷ lệ 1:100.000?',
        tip: 'Đọc gần cuối Đoạn 1, tìm cụm “the same spatial feature … appears”. Mẫu trả lời: “It appears … on a 1:24,000 scale map.”',
        cue: 'the same spatial feature (e.g., a town) appears larger on a 1:24,000 scale map than on a 1:100,000 scale map',
      },
      'short-05-q4': {
        promptVi: 'Quy mô không gian (spatial scale) dùng để chỉ điều gì?',
        tip: 'Đọc Đoạn 2, tìm cụm “Spatial scale refers to”. Mẫu trả lời: “It refers to the …”',
        cue: 'Spatial scale refers to the size of area or extent.',
      },
      'short-05-q5': {
        promptVi: 'Quy mô không gian khác tỷ lệ bản đồ ở điểm nào?',
        tip: 'Đọc Đoạn 2, tìm cụm “Unlike map scale”. Mẫu trả lời: “Unlike map scale, spatial scale is …”',
        cue: 'Unlike map scale, spatial scale is not rigidly defined.',
      },
    },
  },
  'short-06': {
    passageVi: [
      'Trong GIS, raster còn được gọi là lưới (grid) hoặc ảnh (image). Chương này sử dụng thuật ngữ raster. Raster biểu diễn một bề mặt liên tục, nhưng để lưu trữ và phân tích dữ liệu, raster được chia thành các hàng, cột và ô (cell). Đối với ảnh, các ô còn được gọi là điểm ảnh (pixel). Gốc của hệ hàng và cột thường nằm ở góc trên bên trái của raster. Hàng đóng vai trò tọa độ y, còn cột đóng vai trò tọa độ x. Mỗi ô trong raster được xác định rõ ràng bởi vị trí hàng và cột của nó.',
      'Dữ liệu raster biểu diễn điểm bằng một ô đơn, đường bằng chuỗi các ô kề nhau và vùng (polygon) bằng tập hợp các ô liền kề nhau. Mặc dù mô hình dữ liệu raster (raster data model) không đạt được độ chính xác như mô hình vector trong việc thể hiện vị trí và ranh giới của các đối tượng không gian, nó có ưu điểm nổi bật là vị trí các ô cố định (Tomlin 1990). Trong các thuật toán tính toán, raster có thể được xem như một ma trận gồm các hàng và cột, giá trị các ô có thể được lưu trong một mảng hai chiều và xử lý như một biến mảng trong mã lệnh. Vì vậy, dữ liệu raster dễ thao tác, tổng hợp và phân tích hơn nhiều so với dữ liệu vector.',
    ],
    hints: {
      'short-06-q1': {
        promptVi: 'Raster còn được gọi là gì?',
        tip: 'Đọc câu đầu Đoạn 1, tìm cụm “also called”. Nêu đủ hai tên. Mẫu trả lời: “It is also called a … or an …”',
        cue: 'A raster is also called a grid or an image in GIS.',
      },
      'short-06-q2': {
        promptVi: 'Các ô (cell) còn được gọi là gì?',
        tip: 'Đọc Đoạn 1, tìm câu “Cells are also called …”. Mẫu trả lời: “They are also called …”',
        cue: 'Cells are also called pixels with images.',
      },
      'short-06-q3': {
        promptVi: 'Gốc của hệ hàng và cột thường nằm ở đâu?',
        tip: 'Đọc Đoạn 1, tìm từ khóa “origin”. Mẫu trả lời: “It is typically at the … corner of the raster.”',
        cue: 'The origin of rows and columns is typically at the upper-left corner of the raster.',
      },
      'short-06-q4': {
        promptVi: 'Dữ liệu raster biểu diễn điểm bằng gì?',
        tip: 'Đọc câu đầu Đoạn 2, tìm cụm “represent points with”. Chú ý không nhầm với đường (lines) và vùng (polygons). Mẫu trả lời: “They represent points with …”',
        cue: 'Raster data represent points with single cells',
      },
      'short-06-q5': {
        promptVi: 'Trong các thuật toán tính toán, raster có thể được xem như cái gì?',
        tip: 'Đọc Đoạn 2, tìm cụm “In computing algorithms” và “treated as”. Mẫu trả lời: “It can be treated as a …”',
        cue: 'In computing algorithms, a raster can be treated as a matrix with rows and columns',
      },
    },
  },
  'short-07': {
    passageVi: [
      'Vì bản đồ là mặt phẳng, một số phép chiếu đơn giản nhất được thực hiện lên các mặt hình học có thể trải phẳng mà không làm giãn bề mặt. Những mặt này được gọi là mặt khai triển được (developable surfaces). Các ví dụ phổ biến là mặt nón, mặt trụ và mặt phẳng. Phép chiếu bản đồ (map projection) chiếu một cách có hệ thống các vị trí từ bề mặt của spheroid (elipxoit tròn xoay) sang các vị trí tương ứng trên mặt phẳng bằng các thuật toán toán học.',
      'Bước đầu tiên khi chiếu từ mặt này sang mặt khác là tạo ra một hoặc nhiều điểm tiếp xúc. Mỗi chỗ tiếp xúc được gọi là điểm (hoặc đường) tiếp xúc (point/line of tangency). Phép chiếu phương vị (planar projection) tiếp xúc với quả địa cầu tại một điểm.',
      'Mặt nón và mặt trụ tiếp xúc chạm vào quả địa cầu theo một đường. Nếu mặt chiếu cắt quả địa cầu thay vì chỉ tiếp xúc với bề mặt của nó thì phép chiếu thu được là trường hợp cát tuyến (secant) chứ không phải tiếp tuyến (tangent). Dù là tiếp xúc hay cắt, các điểm hoặc đường tiếp xúc đều có ý nghĩa quan trọng vì chúng xác định những vị trí không có biến dạng (zero distortion). Các đường giữ đúng tỷ lệ thường được gọi là đường chuẩn (standard lines). Nhìn chung, biến dạng tăng dần theo khoảng cách tính từ điểm tiếp xúc.',
      'Nhiều phép chiếu bản đồ phổ biến được phân loại theo mặt chiếu được sử dụng: phép chiếu hình nón, phép chiếu hình trụ hoặc phép chiếu phương vị (mặt phẳng).',
    ],
    hints: {
      'short-07-q1': {
        promptVi: 'Bản đồ là loại bề mặt gì?',
        tip: 'Đọc ngay mệnh đề đầu tiên của Đoạn 1 (“Because maps are …”). Mẫu trả lời: “A map is a … surface.”',
        cue: 'Because maps are flat',
      },
      'short-07-q2': {
        promptVi: 'Các mặt hình học có thể trải phẳng mà không làm giãn bề mặt được gọi là gì?',
        tip: 'Đọc Đoạn 1, tìm câu “These are called …” ngay sau câu mô tả các mặt có thể trải phẳng. Mẫu trả lời: “They are called …”',
        cue: 'These are called developable surfaces.',
      },
      'short-07-q3': {
        promptVi: 'Phép chiếu bản đồ dùng công cụ gì để chiếu spheroid lên mặt phẳng?',
        tip: 'Đọc câu cuối Đoạn 1, tìm cụm “using …”. Mẫu trả lời: “It uses …”',
        cue: 'A map projection systematically projects locations from the surface of a spheroid to representative positions on a flat surface using mathematical algorithms.',
      },
      'short-07-q4': {
        promptVi: 'Loại phép chiếu bản đồ tiếp xúc (chạm) với spheroid được gọi là gì?',
        tip: 'Đọc Đoạn 3, tìm từ “touching” và cặp từ đối lập “secant rather than a …”. Mẫu trả lời: “It is a … projection.”',
        cue: 'If the projection surface intersects the globe instead of merely touching its surface, the resulting projection is a secant rather than a tangent case.',
      },
      'short-07-q5': {
        promptVi: 'Loại phép chiếu bản đồ cắt spheroid được gọi là gì?',
        tip: 'Vẫn ở câu đó trong Đoạn 3, tìm động từ “intersects”. Đừng nhầm với trường hợp tiếp xúc ở câu trước. Mẫu trả lời: “It is a … projection.”',
        cue: 'If the projection surface intersects the globe instead of merely touching its surface, the resulting projection is a secant rather than a tangent case.',
      },
    },
  },
  'short-08': {
    passageVi: [
      'Phép chiếu hình nón (conic projection) đơn giản nhất tiếp xúc với quả địa cầu theo một vĩ tuyến. Vĩ tuyến này được gọi là vĩ tuyến chuẩn (standard parallel). Các kinh tuyến được chiếu lên mặt nón và gặp nhau tại đỉnh (apex) của hình nón.',
      'Các vĩ tuyến được chiếu lên mặt nón thành những vòng tròn. Sau đó, hình nón được cắt dọc theo một kinh tuyến bất kỳ để tạo ra phép chiếu hình nón hoàn chỉnh, trong đó kinh tuyến là những đường thẳng hội tụ, còn vĩ tuyến là những cung tròn đồng tâm. Kinh tuyến nằm đối diện với đường cắt trở thành kinh tuyến trục (central meridian).',
      'Nhìn chung, càng xa vĩ tuyến chuẩn thì biến dạng càng tăng. Vì vậy, cắt bỏ phần đỉnh của hình nón sẽ cho phép chiếu chính xác hơn. Có thể thực hiện điều này bằng cách không sử dụng vùng cực của dữ liệu đã chiếu. Phép chiếu hình nón được dùng cho các vùng vĩ độ trung bình có dạng trải dài theo hướng đông – tây.',
      'Các phép chiếu hình nón phức tạp hơn tiếp xúc với bề mặt quả địa cầu tại hai vị trí. Những phép chiếu này được gọi là phép chiếu cát tuyến (secant projection) và được xác định bởi hai vĩ tuyến chuẩn. Cũng có thể xác định phép chiếu cát tuyến bằng một vĩ tuyến chuẩn và một hệ số tỷ lệ (scale factor). Đặc điểm phân bố biến dạng của phép chiếu cát tuyến ở khoảng giữa hai vĩ tuyến chuẩn khác với ở phía ngoài chúng. Nhìn chung, phép chiếu cát tuyến có tổng biến dạng nhỏ hơn phép chiếu tiếp tuyến. Ở những phép chiếu hình nón phức tạp hơn nữa, trục của hình nón không trùng với trục cực của quả địa cầu. Các phép chiếu loại này được gọi là phép chiếu nghiêng (oblique).',
      'Việc thể hiện các đối tượng địa lý phụ thuộc vào khoảng cách giữa các vĩ tuyến. Khi các vĩ tuyến cách đều nhau, phép chiếu giữ đúng khoảng cách theo hướng bắc – nam (đẳng cự) nhưng không đồng góc (conformal) cũng không đồng diện tích (equal area). Ví dụ của loại phép chiếu này là phép chiếu hình nón đẳng cự (Equidistant Conic). Đối với các khu vực nhỏ, tổng biến dạng là rất nhỏ. Trên phép chiếu hình nón đồng góc Lambert (Lambert Conic Conformal), các vĩ tuyến ở giữa được bố trí gần nhau hơn so với các vĩ tuyến ở gần biên, và hình dạng của các đối tượng địa lý nhỏ được bảo toàn trên cả bản đồ tỷ lệ nhỏ lẫn tỷ lệ lớn.',
    ],
    hints: {
      'short-08-q1': {
        promptVi: 'Phép chiếu hình nón chiếu spheroid lên mặt nào?',
        tip: 'Đọc câu cuối Đoạn 1, tìm cụm “projected onto the …”. Mẫu trả lời: “It maps the spheroid onto a … surface.”',
        cue: 'The meridians are projected onto the conical surface, meeting at the apex, or point, of the cone.',
      },
      'short-08-q2': {
        promptVi: 'Các vĩ tuyến được thể hiện trên bản đồ như thế nào?',
        tip: 'Đọc câu đầu Đoạn 2, tìm “Parallel lines of latitude” và cụm “projected onto the cone as …”. Mẫu trả lời: “They are drawn as …”',
        cue: 'Parallel lines of latitude are projected onto the cone as rings.',
      },
      'short-08-q3': {
        promptVi: 'Các kinh tuyến gặp nhau ở đâu?',
        tip: 'Đọc câu cuối Đoạn 1, tìm từ “meeting at”. Mẫu trả lời: “They meet at the … of the cone.”',
        cue: 'meeting at the apex, or point, of the cone',
      },
      'short-08-q4': {
        promptVi: 'Kinh tuyến nằm đối diện với đường cắt được gọi là gì?',
        tip: 'Đọc câu cuối Đoạn 2, tìm cụm “opposite the cut line becomes”. Mẫu trả lời: “It is called the …”',
        cue: 'The meridian opposite the cut line becomes the central meridian.',
      },
      'short-08-q5': {
        promptVi: 'Biến dạng thay đổi thế nào khi càng xa vĩ tuyến chuẩn?',
        tip: 'Đọc câu đầu Đoạn 3, chú ý cấu trúc so sánh kép “the further …, the more …”. Mẫu trả lời: “The distortion …”',
        cue: 'In general, the further you get from the standard parallel, the more distortion increases.',
      },
    },
  },
  'short-09': {
    passageVi: [
      'Giống như phép chiếu hình nón, phép chiếu hình trụ (cylindrical projection) cũng có trường hợp tiếp tuyến hoặc cát tuyến. Phép chiếu Mercator là một trong những phép chiếu hình trụ phổ biến nhất, và đường xích đạo thường là đường tiếp xúc của nó. Các kinh tuyến được chiếu lên mặt trụ theo phương pháp hình học, còn các vĩ tuyến được chiếu theo phương pháp toán học. Nhờ đó, lưới kinh vĩ tuyến (graticule) tạo thành các góc 90 độ. Mặt trụ được cắt dọc theo một kinh tuyến bất kỳ để tạo ra phép chiếu hình trụ hoàn chỉnh. Các kinh tuyến cách đều nhau, trong khi khoảng cách giữa các vĩ tuyến tăng dần về phía hai cực. Phép chiếu này là phép chiếu đồng góc (conformal) và thể hiện đúng phương hướng dọc theo các đường thẳng. Trên phép chiếu Mercator, đường tà hành (rhumb line) – đường có phương vị không đổi – là đường thẳng, nhưng phần lớn các vòng tròn lớn (great circle) thì không.',
      'Đối với các phép chiếu hình trụ phức tạp hơn, mặt trụ được xoay đi, do đó làm thay đổi các đường tiếp xúc hoặc đường cắt.',
      'Các phép chiếu hình trụ ngang (transverse), chẳng hạn phép chiếu Mercator ngang (Transverse Mercator), sử dụng một kinh tuyến làm đường tiếp xúc, hoặc các đường song song với kinh tuyến làm đường cắt. Khi đó, các đường chuẩn chạy theo hướng bắc – nam và dọc theo các đường này tỷ lệ được giữ đúng.',
      'Mặt trụ nghiêng (oblique) được xoay quanh một đường vòng tròn lớn nằm ở vị trí bất kỳ giữa xích đạo và các kinh tuyến. Trong những phép chiếu phức tạp này, phần lớn các kinh tuyến và vĩ tuyến không còn là đường thẳng.',
    ],
    hints: {
      'short-09-q1': {
        promptVi: 'Phép chiếu Mercator tiếp xúc với spheroid ở đâu?',
        tip: 'Đọc Đoạn 1, tìm cụm “line of tangency” trong câu nói về Mercator. Mẫu trả lời: “It touches the spheroid along the …”',
        cue: 'The Mercator projection is one of the most common cylindrical projections, and the equator is usually its line of tangency.',
      },
      'short-09-q2': {
        promptVi: 'Trên phép chiếu Mercator, các kinh tuyến được thể hiện như thế nào?',
        tip: 'Đọc Đoạn 1: kết hợp ý góc lưới 90 độ (“graticular angles of 90 degrees”) và các kinh tuyến cách đều để suy ra hình dạng của chúng. Mẫu trả lời: “They are displayed as … lines.”',
        cue: 'This produces graticular angles of 90 degrees.',
      },
      'short-09-q3': {
        promptVi: 'Đặc điểm chính của phép chiếu Mercator (hình trụ) là gì?',
        tip: 'Đọc Đoạn 1, tìm câu “This projection is …”. Mẫu trả lời: “It is … and displays …”',
        cue: 'This projection is conformal and displays true direction along straight lines.',
      },
      'short-09-q4': {
        promptVi: 'Các kinh tuyến được bố trí như thế nào trong phép chiếu Mercator?',
        tip: 'Đọc Đoạn 1, tìm cụm “The meridians are …” (trước từ “while”). Mẫu trả lời: “They are …”',
        cue: 'The meridians are equally spaced',
      },
      'short-09-q5': {
        promptVi: 'Các vĩ tuyến được bố trí như thế nào trong phép chiếu Mercator?',
        tip: 'Đọc Đoạn 1, phần sau từ “while”, tìm cụm “spacing between parallel lines”. Mẫu trả lời: “The spacing between them … toward the poles.”',
        cue: 'while the spacing between parallel lines of latitude increases toward the poles',
      },
    },
  },
  'short-10': {
    passageVi: [
      'Phép chiếu mặt phẳng (planar projection) chiếu dữ liệu bản đồ lên một mặt phẳng tiếp xúc với quả địa cầu. Phép chiếu mặt phẳng còn được gọi là phép chiếu phương vị (azimuthal projection) hay phép chiếu thiên đỉnh (zenithal projection). Loại phép chiếu này thường tiếp xúc với quả địa cầu tại một điểm nhưng cũng có thể là phép chiếu cát tuyến. Điểm tiếp xúc có thể là Cực Bắc, Cực Nam, một điểm trên xích đạo hoặc bất kỳ điểm nào ở giữa. Điểm này xác định dạng chiếu (aspect) và là tâm chiếu (focus) của phép chiếu. Tâm chiếu được xác định bởi một kinh độ trung tâm và một vĩ độ trung tâm. Các dạng chiếu có thể có là dạng cực (polar), dạng xích đạo (equatorial) và dạng nghiêng (oblique).',
      'Các phương hướng tính từ tâm chiếu là chính xác. Các vòng tròn lớn đi qua tâm chiếu được biểu diễn bằng những đường thẳng; do đó, khoảng cách ngắn nhất từ tâm tới bất kỳ điểm nào khác trên bản đồ là một đường thẳng. Biến dạng về diện tích và hình dạng phân bố theo những vòng tròn quanh tâm chiếu. Vì lý do này, phép chiếu phương vị phù hợp với các khu vực có dạng tròn hơn là dạng chữ nhật. Phép chiếu phương vị được dùng nhiều nhất để thành lập bản đồ các vùng cực. Một số phép chiếu phương vị quan sát dữ liệu bề mặt từ một điểm xác định trong không gian. Điểm nhìn quyết định cách dữ liệu trên mặt cầu được chiếu lên mặt phẳng. Điểm nhìn mà từ đó mọi vị trí được quan sát là khác nhau giữa các phép chiếu phương vị. Điểm nhìn (perspective point) có thể là tâm Trái Đất, một điểm trên bề mặt nằm đối diện trực tiếp với tâm chiếu, hoặc một điểm nằm bên ngoài quả địa cầu, giống như nhìn từ vệ tinh hay từ một hành tinh khác.',
    ],
    hints: {
      'short-10-q1': {
        promptVi: 'Phép chiếu mặt phẳng thể hiện các đối tượng bản đồ lên đâu?',
        tip: 'Đọc câu đầu Đoạn 1, tìm cụm “project map data onto”. Mẫu trả lời: “It projects them onto a …”',
        cue: 'Planar projections project map data onto a flat surface touching the globe.',
      },
      'short-10-q2': {
        promptVi: 'Tên gọi khác của phép chiếu mặt phẳng (planar projection) là gì?',
        tip: 'Đọc câu thứ hai Đoạn 1, tìm cụm “also known as”. Nêu đủ hai tên. Mẫu trả lời: “It is also known as an … or a …”',
        cue: 'A planar projection is also known as an azimuthal projection or a zenithal projection.',
      },
      'short-10-q3': {
        promptVi: 'Phép chiếu phương vị được dùng nhiều nhất cho những vùng nào?',
        tip: 'Đọc Đoạn 2, tìm cụm “used most often to map”. Mẫu trả lời: “They are most often used to map …”',
        cue: 'Planar projections are used most often to map polar regions.',
      },
      'short-10-q4': {
        promptVi: 'Điểm tiếp xúc của phép chiếu phương vị có thể nằm ở đâu?',
        tip: 'Đọc Đoạn 1, tìm cụm “The point of contact may be”. Liệt kê đủ bốn khả năng. Mẫu trả lời: “It may be the …, the …, a point … or any point …”',
        cue: 'The point of contact may be the North Pole, the South Pole, a point on the equator, or any point in between.',
      },
      'short-10-q5': {
        promptVi: 'Điểm nhìn (perspective point) trong phép chiếu phương vị nằm ở đâu?',
        tip: 'Đọc câu cuối Đoạn 2, tìm cụm “The perspective point may be”. Liệt kê đủ ba khả năng. Mẫu trả lời: “It may be the …, a … or a point external to …”',
        cue: 'The perspective point may be the center of the earth, a surface point directly opposite from the focus, or a point external to the globe',
      },
    },
  },
};

export default aids;
