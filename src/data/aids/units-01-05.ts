// Bản dịch chuyên ngành + gợi ý trả lời – Bài giảng Unit 1–5.
import type { SetAid } from '../../types';

const aids: Record<string, SetAid> = {
  // ───────────────────────── UNIT 1 ─────────────────────────
  'lecture-u01-p1': {
    passageVi: [
      'Ngày nay, địa tin học (geoinformatics) đã trở thành một công nghệ quan trọng đối với những người ra quyết định trong nhiều chuyên ngành, lĩnh vực công nghiệp và tổ chức khác nhau, bởi nó cho phép họ thu nhận, xử lý, phân tích, trực quan hoá thông tin không gian (spatial information) và tạo ra các sản phẩm đầu ra. Trước khi đi sâu vào công nghệ địa tin học, trước hết chúng ta hãy tìm hiểu ý nghĩa của thuật ngữ này.',
      'Thuật ngữ geoinformatics gồm hai thành tố: geo (Trái Đất) và informatics (tin học – ngành nghiên cứu về xử lý thông tin). Vì vậy, có thể hiểu địa tin học là sự kết hợp giữa khoa học Trái Đất và tin học. Nhìn chung, địa tin học đề cập đến việc ứng dụng công nghệ thông tin để thu thập, phân tích, lưu trữ, truy xuất, thể hiện và phổ biến thông tin về Trái Đất.',
      'Người ta cho rằng thuật ngữ “địa tin học” mới ra đời cách đây chỉ vài thập kỷ, là kết quả của sự tích hợp ba ngành, cụ thể là đo ảnh (photogrammetry), viễn thám (remote sensing) và hệ thống thông tin địa lý (geographic information systems – GIS).',
    ],
    hints: {
      'u01-p1-q1': {
        promptVi: 'Theo bài đọc, thuật ngữ "geoinformatics" bao gồm những thành tố nào?',
        tip: 'Xem Đoạn 2, tìm cụm "consists of two words". Loại các phương án ghép sai ngành (geography, geology, geodesy).',
        cue: 'The term geoinformatics consists of two words: geo (Earth) and informatics (the study of information processing).',
      },
      'u01-p1-q2': {
        promptVi: 'Địa tin học có thể được hiểu là sự kết hợp giữa __________.',
        tip: 'Đoạn 2, quét từ khoá "union of" ngay sau "Hence". Chọn cặp ngành khớp nguyên văn.',
        cue: 'Hence, geoinformatics can be understood as the union of Earth sciences and Informatics.',
      },
      'u01-p1-q3': {
        promptVi: 'Ba ngành nào đã được tích hợp để hình thành nên thuật ngữ "geoinformatics"?',
        tip: 'Đoạn 3, tìm "three disciplines, namely". Cẩn thận các phương án chỉ đúng một phần (có GNSS, cartography, geodesy là sai).',
        cue: 'as a result of the integration of three disciplines, namely photogrammetry, remote sensing and geographic information systems',
      },
      'u01-p1-q4': {
        promptVi: 'Điều nào sau đây KHÔNG được nhắc đến như một ứng dụng của công nghệ thông tin trong địa tin học?',
        tip: 'Câu hỏi có bẫy "NOT". Đối chiếu danh sách ở cuối Đoạn 2 (collection, analysis, storage…) rồi loại các phương án có xuất hiện.',
        cue: 'the use of information technology for the collection, analysis, storage, retrieval, representation and dissemination of information about the Earth',
      },
      'u01-p1-q5': {
        promptVi: 'Theo bài đọc, phát biểu nào sau đây là đúng?',
        tip: 'Kiểm tra từng phương án; chú ý các từ tuyệt đối như "only", "cannot". Đoạn 3 nói về thời điểm thuật ngữ ra đời.',
        cue: 'is believed to have come into existence just a few decades back',
      },
    },
  },
  'lecture-u01-p2': {
    passageVi: [
      'Hiểu rõ địa hình (terrain) là một trong những yếu tố thiết yếu nhất của hoạt động quân sự. Phân tích địa hình quân sự là việc đánh giá các đặc điểm địa hình, địa vật nhằm xác định chúng ảnh hưởng thế nào đến các quyết định chiến thuật và việc cơ động. Người chỉ huy và binh sĩ dựa vào thông tin địa hình để chọn những vị trí thuận lợi cho tiến công, phòng thủ và giám sát.',
      'Các yếu tố chính trong phân tích địa hình gồm độ cao (elevation), độ dốc (slope), thảm thực vật và khả năng tiếp cận. Chẳng hạn, điểm cao mang lại lợi thế chiến thuật vì cho tầm quan sát rộng hơn và khiến đối phương khó tấn công hơn. Tương tự, rừng và bụi cây có thể giúp che khuất, trong khi sông ngòi và vách đá có thể hạn chế cơ động hoặc đóng vai trò chướng ngại vật tự nhiên.',
      'Các trạm quan sát (observation post) thường được bố trí trên địa hình cao để bộ đội theo dõi hoạt động của đối phương. Đường ngắm (line of sight) có ý nghĩa then chốt trong việc bố trí các trạm này một cách hiệu quả. Một đường ngắm thông thoáng giúp tăng tầm nhìn và cho phép phát hiện mục tiêu tốt hơn.',
      'Các sơ đồ quân sự, như sơ đồ đường và sơ đồ khu vực, đóng vai trò quan trọng trong phân tích địa hình. Những sơ đồ này thường do các đơn vị trinh sát vẽ, cung cấp tài liệu tham khảo nhanh cho việc lập kế hoạch và hành động. Sơ đồ vẽ trực tiếp (eye sketch) được vẽ khi quan sát trực tiếp địa hình, còn sơ đồ vẽ theo trí nhớ (memory sketch) được vẽ sau đó dựa trên sự hồi tưởng.',
      'Việc sử dụng đường đồng mức (contour line) trên bản đồ địa hình (topographic map) giúp hình dung sự thay đổi độ cao, nhờ đó dễ giải đoán địa hình hơn. Binh sĩ phải được huấn luyện đọc bản đồ và nhận biết các dạng địa hình then chốt như sống núi, thung lũng và chỗ trũng. Phân tích địa hình không chỉ quan trọng đối với việc cơ động trên mặt đất mà còn đối với việc hiệp đồng pháo binh, lập kế hoạch phục kích và xây dựng trận địa phòng ngự. Tóm lại, hiểu đúng địa hình có thể là yếu tố quyết định sự thành công của nhiệm vụ. Nó cho phép lực lượng tận dụng lợi thế tự nhiên, tránh chướng ngại và vượt mặt đối phương một cách hiệu quả.',
    ],
    hints: {
      'u01-p2-q1': {
        promptVi: 'Phân tích địa hình quân sự bao gồm việc gì?',
        tip: 'Đoạn 1, tìm cụm "Military terrain analysis involves". Loại các phương án nói về dân sự, trọng lực hay thể lực.',
        cue: 'Military terrain analysis involves the evaluation of land features to determine how they affect tactical decisions and movement.',
      },
      'u01-p2-q2': {
        promptVi: 'Yếu tố nào sau đây KHÔNG được liệt kê là yếu tố chính trong phân tích địa hình?',
        tip: 'Bẫy "NOT": đối chiếu danh sách "Key elements" ở đầu Đoạn 2; phương án nào không có trong danh sách là đáp án.',
        cue: 'Key elements in terrain analysis include elevation, slope, vegetation, and accessibility.',
      },
      'u01-p2-q3': {
        promptVi: 'Vì sao điểm cao mang lại lợi thế chiến thuật?',
        tip: 'Đoạn 2, quét "High ground". Đừng nhầm với tác dụng che khuất của rừng (forests and bushes) ở câu sau.',
        cue: 'High ground, for example, offers a tactical advantage by providing a broader view and making it harder for enemies to attack.',
      },
      'u01-p2-q4': {
        promptVi: 'Sơ đồ vẽ trực tiếp được vẽ khi quan sát trực tiếp địa hình, còn sơ đồ vẽ theo trí nhớ được vẽ sau đó dựa trên __________.',
        tip: 'Cuối Đoạn 4, tìm "memory sketch". Từ "memory" (trí nhớ) gợi ý từ đồng nghĩa cần chọn.',
        cue: 'An eye sketch is drawn by observing the landscape directly, whereas a memory sketch is made later based on recollection.',
      },
      'u01-p2-q5': {
        promptVi: 'Theo bài đọc, đường đồng mức trên bản đồ địa hình giúp binh sĩ __________.',
        tip: 'Đầu Đoạn 5, tìm "contour lines". Loại các phương án về tốc độ, liên lạc, tín hiệu vô tuyến.',
        cue: 'The use of contour lines on topographic maps helps visualize elevation changes, making it easier to interpret the landscape.',
      },
    },
  },

  // ───────────────────────── UNIT 2 ─────────────────────────
  'lecture-u02-p1': {
    passageVi: [
      'Hệ toạ độ (coordinate system) là những khung tham chiếu thiết yếu cho phép mô tả vị trí của các điểm trong không gian. Chúng cung cấp cách thể hiện thế giới ba chiều trên bản đồ hai chiều hoặc màn hình số. Hai hệ toạ độ được dùng phổ biến nhất là hệ toạ độ Đề-các (Cartesian) và hệ toạ độ cực (polar).',
      'Hệ toạ độ Đề-các: Hệ toạ độ Đề-các dùng hai hoặc ba trục vuông góc (x, y và có thể thêm z) để xác định vị trí của một điểm. Trong hệ này, vị trí điểm được cho dưới dạng một cặp số có thứ tự (trong 2D) hoặc một bộ ba (trong 3D), biểu thị khoảng cách tới các trục. Ví dụ, điểm P(3, 4) nằm cách 3 đơn vị dọc theo trục x và 4 đơn vị dọc theo trục y.',
      'Hệ toạ độ cực: Ngược lại, hệ toạ độ cực xác định vị trí một điểm dựa trên khoảng cách từ điểm đó tới một điểm tham chiếu (gốc toạ độ – origin) và một góc đo từ một hướng tham chiếu. Trong toạ độ cực, một điểm được biểu diễn là (r, θ), trong đó r là khoảng cách xuyên tâm từ gốc toạ độ và θ là góc. Hệ này đặc biệt hữu ích trong các lĩnh vực như vật lý và kỹ thuật, nơi cần phân tích chuyển động tròn và chuyển động quay.',
      'Ứng dụng của hệ toạ độ: Hệ toạ độ được sử dụng rộng rãi trong nhiều ngành, gồm địa lý, đồ hoạ máy tính và robot học. Chẳng hạn, trong địa lý, toạ độ GPS được dùng để xác định chính xác các vị trí trên bề mặt Trái Đất. Trong đồ hoạ máy tính, hệ toạ độ giúp kết xuất hình ảnh và hoạt hình bằng cách xác định vị trí của các đối tượng trong không gian ảo. Trong robot học, hiểu biết về hệ toạ độ là yếu tố then chốt cho việc dẫn đường và di chuyển. Khi công nghệ phát triển, các hệ toạ độ mới, như hệ toạ độ địa lý dựa trên vĩ độ (latitude) và kinh độ (longitude), được xây dựng để thể hiện tốt hơn các quan hệ không gian phức tạp. Hiểu rõ các hệ này là nền tảng đối với những người làm chuyên môn trong khoa học, kỹ thuật và nhiều lĩnh vực khác.',
    ],
    hints: {
      'u02-p1-q1': {
        promptVi: 'Hai hệ toạ độ được dùng phổ biến nhất được nhắc đến trong bài là gì?',
        tip: 'Câu cuối Đoạn 1, tìm "most commonly used". Các phương án UTM, State Plane… không xuất hiện trong bài.',
        cue: 'The two most commonly used coordinate systems are Cartesian and polar coordinates.',
      },
      'u02-p1-q2': {
        promptVi: 'Hệ toạ độ Đề-các xác định vị trí của một điểm bằng cách nào?',
        tip: 'Đoạn 2, tìm "perpendicular axes". Đừng nhầm với cách dùng "khoảng cách và góc" của hệ toạ độ cực ở Đoạn 3.',
        cue: 'The Cartesian coordinate system uses two or three perpendicular axes (x, y, and optionally z) to define a point’s location.',
      },
      'u02-p1-q3': {
        promptVi: 'Trong toạ độ cực (r, θ), "r" biểu thị điều gì?',
        tip: 'Đoạn 3, tìm "where r is". Phân biệt r (khoảng cách) với θ (góc).',
        cue: 'where r is the radial distance from the origin, and θ is the angle',
      },
      'u02-p1-q4': {
        promptVi: 'Hệ toạ độ cực đặc biệt hữu ích trong những lĩnh vực phân tích chuyển động __________.',
        tip: 'Câu cuối Đoạn 3, tìm "physics and engineering". Hệ cực gắn với góc, nên hãy nghĩ tới chuyển động quay.',
        cue: 'This system is particularly useful in fields such as physics and engineering, where circular and rotational motion is analyzed.',
      },
      'u02-p1-q5': {
        promptVi: 'Phát biểu nào đúng về điểm P(3, 4)?',
        tip: 'Cuối Đoạn 2, tìm "P(3, 4)". Chú ý thứ tự trục x trước, y sau; loại phương án đảo trục hoặc nói về hệ cực/3D.',
        cue: 'For example, a point P(3, 4) is located 3 units along the x-axis and 4 units along the y-axis.',
      },
    },
  },
  'lecture-u02-p2': {
    passageVi: [
      'Hệ toạ độ địa lý (geographic coordinate system) là một hệ quy chiếu dùng để xác định vị trí trên bề mặt cong của Trái Đất. Các vị trí trên bề mặt Trái Đất được đo bằng đơn vị góc tính từ tâm Trái Đất, so với hai mặt phẳng: mặt phẳng xích đạo (equatorial plane) và mặt phẳng kinh tuyến gốc (prime meridian – đi qua Greenwich, nước Anh).',
      'Do đó, một vị trí được xác định bởi hai giá trị: giá trị vĩ độ và giá trị kinh độ. Vĩ độ (latitude) là góc tính từ mặt phẳng xích đạo đến vị trí trên bề mặt Trái Đất. Kinh độ (longitude) là góc giữa mặt phẳng kinh tuyến gốc và mặt phẳng Bắc – Nam đi qua vị trí cần xác định. Ví dụ, trường Colby College nằm ở khoảng 45,56° vĩ Bắc và 69,66° kinh Tây.',
    ],
    hints: {
      'u02-p2-q1': {
        promptVi: 'Hệ toạ độ địa lý là gì?',
        tip: 'Câu đầu Đoạn 1 là câu định nghĩa. Từ khoá "curved surface" giúp loại phương án "flat grid" và phép chiếu.',
        cue: 'A geographic coordinate system is a reference system for identifying locations on the curved surface of the earth.',
      },
      'u02-p2-q2': {
        promptVi: 'Các vị trí trên bề mặt Trái Đất được đo bằng đơn vị __________ tính từ tâm Trái Đất.',
        tip: 'Đoạn 1, tìm "measured in". Vĩ độ, kinh độ đều là góc (độ), nên loại các đơn vị đo chiều dài.',
        cue: 'Locations on the earth’s surface are measured in angular units from the center of the earth',
      },
      'u02-p2-q3': {
        promptVi: 'Kinh tuyến gốc đi qua thành phố nào?',
        tip: 'Cuối Đoạn 1, xem phần trong ngoặc sau "prime meridian".',
        cue: 'the plane defined by the prime meridian (which crosses Greenwich England)',
      },
      'u02-p2-q4': {
        promptVi: 'Vĩ độ đo đại lượng gì?',
        tip: 'Đoạn 2, tìm "A latitude measures". Đừng nhầm với định nghĩa kinh độ (prime meridian plane) ở câu tiếp theo.',
        cue: 'A latitude measures the angle from the equatorial plane to the location on the earth’s surface.',
      },
      'u02-p2-q5': {
        promptVi: 'Theo bài đọc, Colby College nằm ở đâu?',
        tip: 'Câu cuối Đoạn 2, tìm "Colby College". So khớp cả con số lẫn hướng (North/West), cẩn thận phương án đảo số.',
        cue: 'For example Colby College is located at around 45.56° North and 69.66° West.',
      },
    },
  },

  // ───────────────────────── UNIT 3 ─────────────────────────
  'lecture-u03-p1': {
    passageVi: [
      'Cơ sở dữ liệu không gian (spatial database) là các hệ thống chuyên dụng được thiết kế để lưu trữ, truy xuất và quản lý dữ liệu liên quan đến các đối tượng trong không gian, chẳng hạn như đối tượng địa lý, bản đồ và các quan hệ không gian. Khác với cơ sở dữ liệu truyền thống vốn chỉ xử lý dữ liệu văn bản hoặc số, cơ sở dữ liệu không gian có thể chứa các kiểu dữ liệu phức tạp như điểm, đường và vùng (polygon), do đó trở nên thiết yếu cho các ứng dụng trong địa lý, quy hoạch đô thị, khoa học môi trường và giao thông vận tải.',
      'Một trong những thành phần then chốt của cơ sở dữ liệu không gian là khả năng thực hiện truy vấn không gian (spatial query). Truy vấn không gian cho phép người dùng đặt câu hỏi về mối quan hệ giữa các thực thể không gian. Ví dụ, có thể truy vấn cơ sở dữ liệu để tìm tất cả các công viên nằm trong một khoảng cách nhất định tính từ một trường học, hoặc xác định các khu vực có mật độ dân số cao. Các truy vấn này thường sử dụng phương pháp chỉ mục không gian (spatial indexing) chuyên dụng như R-tree và quadtree để nâng cao hiệu năng và giảm thời gian truy xuất kết quả.',
      'Cơ sở dữ liệu không gian được sử dụng phổ biến trong hệ thống thông tin địa lý (GIS) – công cụ dùng để trực quan hoá và phân tích dữ liệu không gian. Các ứng dụng GIS cho phép người dùng thành lập bản đồ chi tiết và thực hiện các phân tích phức tạp, như tối ưu hoá tuyến đường cho mạng lưới giao thông hay đánh giá tác động môi trường cho các dự án phát triển đất đai. Nhờ tích hợp cơ sở dữ liệu không gian với GIS, các tổ chức có thể đưa ra quyết định dựa trên dữ liệu, có tính đến bối cảnh địa lý.',
      'Ngoài các chức năng không gian cơ bản, cơ sở dữ liệu không gian hiện đại còn hỗ trợ phân tích nâng cao, gồm kết nối không gian (spatial join), phân tích lân cận (proximity analysis) và mã hoá địa lý (geocoding). Kết nối không gian cho phép kết hợp dữ liệu từ nhiều nguồn dựa trên quan hệ không gian của chúng. Phân tích lân cận giúp xác định các đối tượng nằm gần nhau, còn mã hoá địa lý chuyển địa chỉ thành toạ độ địa lý, tạo thuận lợi cho việc lập bản đồ và phân tích.',
      'Khi tầm quan trọng của dữ liệu không gian ngày càng tăng, nhu cầu quản lý hiệu quả các cơ sở dữ liệu này cũng tăng theo. Những thách thức như chất lượng dữ liệu, tích hợp dữ liệu không gian và khả năng mở rộng (scalability) cần được giải quyết để bảo đảm sử dụng hiệu quả. Các đổi mới trong công nghệ cơ sở dữ liệu, như cơ sở dữ liệu NoSQL và điện toán đám mây (cloud computing), đang giúp vượt qua những thách thức này, mang lại các giải pháp linh hoạt và dễ mở rộng hơn để quản lý khối lượng lớn dữ liệu không gian.',
    ],
    hints: {
      'u03-p1-q1': {
        promptVi: 'Cơ sở dữ liệu không gian khác cơ sở dữ liệu truyền thống ở điểm nào?',
        tip: 'Đoạn 1, tìm từ so sánh "Unlike traditional databases". Loại các phương án có "only", "do not".',
        cue: 'spatial databases can accommodate complex data types like points, lines, and polygons',
      },
      'u03-p1-q2': {
        promptVi: 'Bài đọc nhắc đến những phương pháp chỉ mục không gian nào?',
        tip: 'Cuối Đoạn 2, tìm "spatial indexing methods". Kriging/IDW là nội suy (bài sau), TIN/DEM là mô hình bề mặt – đều là bẫy.',
        cue: 'These queries often utilize specialized spatial indexing methods, such as R-trees and quadtrees',
      },
      'u03-p1-q3': {
        promptVi: 'Mã hoá địa lý (geocoding) có chức năng gì?',
        tip: 'Cuối Đoạn 4, tìm "geocoding translates". Các phương án còn lại là chức năng của spatial join và proximity analysis.',
        cue: 'while geocoding translates addresses into geographic coordinates, facilitating mapping and analysis',
      },
      'u03-p1-q4': {
        promptVi: 'Kết nối không gian cho phép người dùng kết hợp dữ liệu từ nhiều nguồn dựa trên __________ của chúng.',
        tip: 'Đoạn 4, tìm câu bắt đầu bằng "Spatial joins allow". Chữ "spatial" trong tên gọi là manh mối.',
        cue: 'Spatial joins allow users to combine data from multiple sources based on their spatial relationships.',
      },
      'u03-p1-q5': {
        promptVi: 'Những đổi mới nào đang giúp vượt qua các thách thức trong quản lý cơ sở dữ liệu không gian?',
        tip: 'Đoạn 5, tìm "Innovations in database technology". Loại các công cụ thủ công, lạc hậu.',
        cue: 'Innovations in database technology, such as NoSQL databases and cloud computing, are helping to overcome these challenges',
      },
    },
  },
  'lecture-u03-p2': {
    passageVi: [
      'Phân tích dữ liệu không gian (spatial data analysis) là một quá trình then chốt được dùng để diễn giải và hiểu thông tin không gian, qua đó làm sáng tỏ mối quan hệ địa lý giữa các đối tượng. Phân tích này đóng vai trò thiết yếu trong nhiều lĩnh vực như quy hoạch đô thị, nghiên cứu môi trường, y tế công cộng và giao thông vận tải. Bằng cách áp dụng các kỹ thuật thống kê và tính toán khác nhau, phân tích dữ liệu không gian giúp các nhà nghiên cứu và người ra quyết định rút ra những kết luận có ý nghĩa từ dữ liệu không gian.',
      'Một khía cạnh then chốt của phân tích dữ liệu không gian là phân tích khám phá dữ liệu không gian (exploratory spatial data analysis – ESDA), bao gồm việc trực quan hoá và tóm tắt dữ liệu không gian để phát hiện các quy luật và xu hướng. Các công cụ như hệ thống thông tin địa lý (GIS) đóng vai trò thiết yếu trong ESDA, cho phép người phân tích thành lập bản đồ và các hình thức thể hiện trực quan của dữ liệu. Thông qua trực quan hoá, người phân tích có thể nhận ra các cụm (cluster), giá trị ngoại lai (outlier) và sự phân bố không gian mà dữ liệu thô có thể không thể hiện rõ.',
      'Một kỹ thuật quan trọng khác trong phân tích dữ liệu không gian là nội suy không gian (spatial interpolation). Phương pháp này ước tính các giá trị chưa biết tại những vị trí cụ thể dựa trên các điểm dữ liệu đã biết. Các kỹ thuật nội suy phổ biến gồm Kriging và nội suy trọng số nghịch đảo khoảng cách (inverse distance weighting – IDW). Các phương pháp này đặc biệt hữu ích trong khoa học môi trường, khi các nhà nghiên cứu cần dự đoán các giá trị như nhiệt độ hay mức độ ô nhiễm tại những vị trí chưa lấy mẫu.',
      'Phân tích điểm nóng (hotspot analysis) là một công cụ giá trị khác trong phân tích dữ liệu không gian. Nó giúp xác định những khu vực có mức độ tập trung có ý nghĩa thống kê của một hiện tượng cụ thể, như tội phạm hay sự bùng phát dịch bệnh. Bằng cách lập bản đồ các điểm nóng này, các nhà hoạch định chính sách có thể can thiệp đúng mục tiêu và phân bổ nguồn lực hiệu quả hơn. Nhìn chung, phân tích dữ liệu không gian kết hợp nhiều kỹ thuật để mang lại hiểu biết toàn diện về các hiện tượng không gian. Nhờ tận dụng các phương pháp này, người phân tích có thể giải quyết những câu hỏi phức tạp về quan hệ không gian và góp phần vào việc ra quyết định có cơ sở.',
    ],
    hints: {
      'u03-p2-q1': {
        promptVi: 'Phân tích khám phá dữ liệu không gian (ESDA) bao gồm những gì?',
        tip: 'Đoạn 2, tìm "ESDA" và động từ "involves". Phương án "ước tính giá trị chưa biết" là nội suy (Đoạn 3) – bẫy.',
        cue: 'which involves visualizing and summarizing spatial data to uncover patterns and trends',
      },
      'u03-p2-q2': {
        promptVi: 'Đâu là các kỹ thuật nội suy không gian phổ biến?',
        tip: 'Đoạn 3, tìm "Common interpolation techniques". R-trees/quadtrees là chỉ mục không gian của bài trước – loại.',
        cue: 'Common interpolation techniques include kriging and inverse distance weighting (IDW).',
      },
      'u03-p2-q3': {
        promptVi: 'Nội suy không gian ước tính giá trị chưa biết tại các vị trí cụ thể dựa trên __________.',
        tip: 'Đoạn 3, câu thứ hai bắt đầu bằng "This method estimates". Đối lập "unknown" với từ trái nghĩa.',
        cue: 'This method estimates unknown values at specific locations based on known data points.',
      },
      'u03-p2-q4': {
        promptVi: 'Phân tích điểm nóng được dùng để làm gì?',
        tip: 'Đoạn 4, tìm "Hotspot analysis" và câu "It helps identify". Chú ý cụm "statistically significant concentrations".',
        cue: 'It helps identify areas with statistically significant concentrations of a particular phenomenon, such as crime or disease outbreaks.',
      },
      'u03-p2-q5': {
        promptVi: 'Thông qua trực quan hoá trong ESDA, người phân tích có thể nhận ra tất cả những điều sau, NGOẠI TRỪ __________.',
        tip: 'Bẫy "EXCEPT": tìm câu cuối Đoạn 2 bắt đầu bằng "Through visualization", gạch các mục có trong danh sách; mục còn lại là đáp án.',
        cue: 'Through visualization, analysts can identify clusters, outliers, and spatial distributions that might not be apparent in raw data.',
      },
    },
  },

  // ───────────────────────── UNIT 4 ─────────────────────────
  'lecture-u04-p1': {
    passageVi: [
      'Trắc địa (geodesy) là ngành khoa học nghiên cứu hình dạng của Trái Đất, sự định hướng của Trái Đất trong không gian và trường trọng lực (gravitational field) của nó. Ngành này đòi hỏi các phép đo và tính toán có độ chính xác cao để xác định vị trí chính xác trên bề mặt Trái Đất. Các nhà trắc địa sử dụng toạ độ trắc địa (geodetic coordinates) như vĩ độ, kinh độ và độ cao để xác định vị trí. Lĩnh vực này còn nghiên cứu chuyển động của vỏ Trái Đất, giúp các nhà khoa học hiểu rõ hoạt động kiến tạo và các hiểm hoạ tự nhiên.',
      'Một trong những công cụ chủ yếu của trắc địa là Hệ thống vệ tinh dẫn đường toàn cầu (Global Navigation Satellite System – GNSS), bao gồm các hệ thống như GPS. GNSS cung cấp dữ liệu vị trí chính xác bằng cách phân tích tín hiệu vệ tinh, phục vụ việc lập bản đồ, dẫn đường và đo đạc chính xác. Trắc địa còn sử dụng trọng lực kế (gravimeter) để đo sự biến thiên trọng lực, phản ánh những thay đổi trong sự phân bố khối lượng của Trái Đất. Hơn nữa, các vệ tinh được trang bị công nghệ radar hoặc laser theo dõi sự thay đổi mực nước biển và chuyển động của sông băng.',
      'Thông qua trắc địa, các nhà nghiên cứu góp phần nâng cao hiểu biết khoa học về biến đổi khí hậu, biến dạng đất và rủi ro địa chấn. Họ xây dựng các mô hình hình dạng Trái Đất, gọi là mô hình geoid (geoid model), vốn thiết yếu cho kỹ thuật công trình, thám hiểm không gian và nhiều ứng dụng khoa học khác. Rốt cuộc, trắc địa đóng vai trò then chốt trong việc nâng cao hiểu biết của chúng ta về Trái Đất và bảo đảm an toàn cho cơ sở hạ tầng.',
    ],
    hints: {
      'u04-p1-q1': {
        promptVi: 'Trắc địa là gì?',
        tip: 'Câu đầu Đoạn 1 là câu định nghĩa ("Geodesy is…"). Loại phương án về bản đồ học, sinh vật, thời tiết.',
        cue: 'Geodesy is the scientific study of Earth’s shape, orientation in space, and gravitational field.',
      },
      'u04-p1-q2': {
        promptVi: 'Các nhà trắc địa dùng gì để xác định vị trí?',
        tip: 'Đoạn 1, tìm "Geodesists use geodetic coordinates". Chọn bộ ba toạ độ được liệt kê.',
        cue: 'Geodesists use geodetic coordinates, such as latitude, longitude, and height, to define locations.',
      },
      'u04-p1-q3': {
        promptVi: 'Trắc địa dùng thiết bị nào để đo sự biến thiên trọng lực?',
        tip: 'Đoạn 2, tìm "gravity variations". Gốc từ "grav-" (trọng lực) là manh mối.',
        cue: 'Geodesy also utilizes gravimeters to measure gravity variations, which indicate changes in Earth’s mass distribution.',
      },
      'u04-p1-q4': {
        promptVi: 'Các mô hình hình dạng Trái Đất do các nhà trắc địa xây dựng được gọi là mô hình __________.',
        tip: 'Đoạn 3, tìm "models of Earth’s shape, known as". Raster/vector/TIN là mô hình dữ liệu GIS – loại.',
        cue: 'They create models of Earth’s shape, known as geoid models, that are essential for engineering, space exploration, and various scientific applications.',
      },
      'u04-p1-q5': {
        promptVi: 'Theo bài đọc, các vệ tinh được trang bị công nghệ radar hoặc laser theo dõi __________.',
        tip: 'Câu cuối Đoạn 2, tìm "radar or laser technology". Loại các đối tượng không liên quan tới trắc địa (giao thông, dân số).',
        cue: 'Moreover, satellites equipped with radar or laser technology monitor changes in sea level and glacier movements.',
      },
    },
  },
  'lecture-u04-p2': {
    passageVi: [
      'Theo Từ điển thuật ngữ Trắc địa (Geodetic Glossary, NGS 2009), trắc địa có thể được định nghĩa là “khoa học xác định kích thước và hình dạng của Trái Đất” hoặc “khoa học định vị các điểm trên Trái Đất và xác định trường trọng lực của Trái Đất”. Có lẽ khó thấy điều gì quá thú vị hay hấp dẫn trong những định nghĩa này.',
      'Suy cho cùng, nói chung Trái Đất có dạng tròn – một sự thật đã được biết đến ít nhất từ thời Hy Lạp cổ đại. Công trình mang tính xác định sớm nhất được biết đến về vấn đề này là của Aristarchus xứ Samos (khoảng 310–230 TCN), một nhà thiên văn học đã xây dựng phương pháp hình học để xác định tỉ số giữa khoảng cách Mặt Trời – Trái Đất và khoảng cách Mặt Trăng – Trái Đất; phương pháp này đòi hỏi phải biết rằng cả ba thiên thể đều có dạng tròn.',
    ],
    hints: {
      'u04-p2-q1': {
        promptVi: 'Theo Từ điển thuật ngữ Trắc địa (NGS 2009), trắc địa là khoa học xác định __________.',
        tip: 'Đoạn 1, tìm định nghĩa thứ nhất trong ngoặc kép sau "The science concerned with".',
        cue: '“The science concerned with determining the size and shape of the Earth”',
      },
      'u04-p2-q2': {
        promptVi: 'Sự thật rằng Trái Đất có dạng tròn đã được biết đến từ khi nào?',
        tip: 'Câu đầu Đoạn 2, tìm "a fact known at least since". Loại các mốc thời gian hiện đại.',
        cue: 'the Earth is round, a fact known at least since the time of the ancient Greeks',
      },
      'u04-p2-q3': {
        promptVi: 'Ai là người thực hiện công trình xác định sớm nhất được biết đến về việc Trái Đất có dạng tròn?',
        tip: 'Đoạn 2, tìm "The earliest known definitive work". Mercator thuộc Unit 5 (bản đồ học) – bẫy.',
        cue: 'The earliest known definitive work on this was done by Aristarchus of Samos',
      },
      'u04-p2-q4': {
        promptVi: 'Phương pháp hình học của Aristarchus xác định điều gì?',
        tip: 'Đoạn 2, tìm "geometric method to determine ratios". Chú ý từ "ratios" (tỉ số) – không phải bán kính hay trọng lực.',
        cue: 'an astronomer who worked out a geometric method to determine ratios of the distance between the Sun and the Earth with the distance between the Moon and the Earth',
      },
      'u04-p2-q5': {
        promptVi: 'Định nghĩa nào sau đây là một trong các định nghĩa về trắc địa được nêu trong bài?',
        tip: 'Đoạn 1 có hai định nghĩa nối bằng "or"; đọc định nghĩa thứ hai. Loại các phương án mô tả bản đồ học, đo ảnh, thiên văn.',
        cue: '“The science that locates positions on the Earth and determines the Earth’s gravity field.”',
      },
    },
  },

  // ───────────────────────── UNIT 5 ─────────────────────────
  'lecture-u05-p1': {
    passageVi: [
      'Bản đồ học (cartography) là nghệ thuật và khoa học thành lập bản đồ, một lĩnh vực thiết yếu giúp con người hiểu biết địa lý và định hướng trên thế giới. Các nhà bản đồ học thời kỳ đầu sử dụng nhiều dụng cụ, gồm la bàn, kính lục phân (sextant) và thước trắc tinh (astrolabe), để thu thập thông tin địa lý. Họ dựa vào quan sát thiên văn để xác định vị trí và phát triển các kỹ thuật chiếu cơ bản nhằm thể hiện bề mặt cong của Trái Đất lên bản đồ phẳng.',
      'Vào thế kỷ 16, Gerardus Mercator đã tạo ra một cuộc cách mạng trong bản đồ học khi giới thiệu phép chiếu Mercator (Mercator projection), cho phép thuỷ thủ đi biển chính xác hơn khi vượt đại dương. Các nhà bản đồ học cũng thể hiện các yếu tố tự nhiên như núi, sông, rừng, cũng như ranh giới hành chính và khu dân cư. Độ chính xác (accuracy) của bản đồ được nâng cao theo mỗi bước tiến của kỹ thuật đo đạc và công nghệ.',
      'Bản đồ học đóng vai trò then chốt trong thám hiểm và thương mại khi cung cấp cho các nhà thám hiểm và thương nhân những bản đồ hàng hải chi tiết. Những bản đồ này hỗ trợ việc trao đổi hàng hoá và tri thức văn hoá giữa các vùng xa xôi. Theo thời gian, bản đồ học phát triển cùng với sự ra đời của chụp ảnh hàng không (aerial photography) và ảnh vệ tinh (satellite imagery), cho phép thành lập các bản đồ rất chi tiết và chính xác.',
    ],
    hints: {
      'u05-p1-q1': {
        promptVi: 'Các nhà bản đồ học thời kỳ đầu đã dùng những dụng cụ nào để thu thập thông tin địa lý?',
        tip: 'Đoạn 1, tìm "Early cartographers used various tools". Chữ "Early" giúp loại các thiết bị hiện đại (GPS, LiDAR, drone).',
        cue: 'Early cartographers used various tools, including compasses, sextants, and astrolabes, to gather geographic information.',
      },
      'u05-p1-q2': {
        promptVi: 'Ai đã tạo ra cuộc cách mạng trong bản đồ học vào thế kỷ 16?',
        tip: 'Đầu Đoạn 2, tìm "In the 16th century". Aristarchus là nhà thiên văn Hy Lạp cổ đại (Unit 4) – loại.',
        cue: 'In the 16th century, Gerardus Mercator revolutionized cartography by introducing the Mercator projection',
      },
      'u05-p1-q3': {
        promptVi: 'Phép chiếu Mercator cho phép thuỷ thủ làm gì?',
        tip: 'Đoạn 2, tìm "allowed sailors". Phép chiếu phục vụ đi biển, không đo độ sâu hay dự báo thời tiết.',
        cue: 'which allowed sailors to navigate more accurately across oceans',
      },
      'u05-p1-q4': {
        promptVi: 'Các nhà bản đồ học thời kỳ đầu dựa vào quan sát __________ để xác định vị trí.',
        tip: 'Đoạn 1, tìm "relied on". Thời kỳ đầu chưa có vệ tinh, radar hay ảnh hàng không.',
        cue: 'They relied on astronomical observations to determine positions',
      },
      'u05-p1-q5': {
        promptVi: 'Theo bài đọc, phát biểu nào sau đây là đúng?',
        tip: 'Xét từng phương án; chú ý các phủ định tuyệt đối ("no role", "stayed the same", "did not show"). Câu cuối Đoạn 3 là bằng chứng.',
        cue: 'cartography evolved with the development of aerial photography and satellite imagery, which enabled the creation of highly detailed and accurate maps',
      },
    },
  },
  'lecture-u05-p2': {
    passageVi: [
      'Bản đồ học có tầm quan trọng nền tảng đối với mọi dữ liệu địa lý mang thuộc tính không gian (spatial attribute), tức là toạ độ theo hệ quy chiếu (datum), vì nó mang lại một cách mô tả hình dạng và kích thước của Trái Đất cùng các chi tiết tự nhiên và nhân tạo trên đó. Vai trò của bản đồ học là thể hiện lên bản đồ các sự kiện và hiện tượng địa lý (ví dụ: địa danh) có thể nhận biết qua vị trí của chúng, có thể được tham chiếu địa lý (georeference), lưu trữ và chuyển lên bản đồ.',
      'Bản đồ là sự thể hiện phẳng, gần đúng, thu nhỏ và bằng ký hiệu của bề mặt Trái Đất hoặc một phần của nó. Điều này được thực hiện theo các hệ thống, hay các phép biểu diễn (phép chiếu bản đồ), chuyển các hình trên mặt elipxoit (ellipsoidal figures) thành hình phẳng và, thông qua các ký hiệu thích hợp, có thể tái hiện thông tin về hình dạng và kích thước của các yếu tố mặt đất, cũng như thể hiện tương đối các hiện tượng thực hoặc trừu tượng có thể định vị trong không gian.',
    ],
    hints: {
      'u05-p2-q1': {
        promptVi: 'Theo bài đọc, bản đồ là gì?',
        tip: 'Câu đầu Đoạn 2, tìm "A cartographic map is". Từ "flat" và "reduced" giúp loại phương án 3D, bản sao chính xác.',
        cue: 'A cartographic map is a flat, approximate, reduced and symbolic representation of the Earth’s surface or of its parts.',
      },
      'u05-p2-q2': {
        promptVi: 'Vai trò của bản đồ học là gì?',
        tip: 'Đoạn 1, tìm "The role of cartography is". Đo trọng lực là việc của trắc địa – loại.',
        cue: 'The role of cartography is to map geographic facts and phenomena (e.g. places) which are identifiable by their position',
      },
      'u05-p2-q3': {
        promptVi: 'Các hệ thống biểu diễn bản đồ chuyển các hình __________ thành hình phẳng.',
        tip: 'Đoạn 2, tìm "turn ... into plane figures". Nghĩ đến bề mặt mô phỏng hình dạng Trái Đất (elipxoit).',
        cue: 'that turn ellipsoidal figures into plane figures',
      },
      'u05-p2-q4': {
        promptVi: 'Vì sao bản đồ học có tầm quan trọng nền tảng đối với dữ liệu địa lý có thuộc tính không gian?',
        tip: 'Đoạn 1, tìm liên từ chỉ lý do "as it provides". Loại các phương án phóng đại ("replaces", "removes all").',
        cue: 'as it provides a possible description of the shape and size of the Earth and its natural and artificial details',
      },
      'u05-p2-q5': {
        promptVi: 'Từ nào KHÔNG được dùng trong bài để mô tả bản đồ?',
        tip: 'Bẫy "NOT": đối chiếu chuỗi tính từ ở câu đầu Đoạn 2, gạch các từ có xuất hiện; từ còn lại là đáp án.',
        cue: 'A cartographic map is a flat, approximate, reduced and symbolic representation',
      },
    },
  },
};

export default aids;
