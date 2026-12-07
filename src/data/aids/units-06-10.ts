// Bản dịch chuyên ngành + gợi ý trả lời – Bài giảng Unit 6–10.
import type { SetAid } from '../../types';

const aids: Record<string, SetAid> = {
  // ───────────────────────── UNIT 6 – PHOTOGRAMMETRY ─────────────────────────
  'lecture-u06-p1': {
    passageVi: [
      'Đo ảnh (photogrammetry) là khoa học và công nghệ thu nhận các phép đo tin cậy (reliable measurements) và sự thể hiện chính xác (accurate representations) của các vật thể vật lý cũng như môi trường xung quanh từ ảnh chụp. Kỹ thuật này đã phát triển mạnh mẽ nhờ những tiến bộ của nhiếp ảnh kỹ thuật số (digital photography), chụp ảnh hàng không (aerial imaging) và xử lý bằng máy tính. Theo truyền thống, đo ảnh được sử dụng trong các lĩnh vực như lập bản đồ địa hình (topographic mapping), kiến trúc, kỹ thuật và khảo cổ học. Tuy nhiên, với những bước phát triển gần đây, đo ảnh đã mở rộng sang các ứng dụng mới như mô hình hóa 3 chiều (3D modeling), thực tế ảo (virtual reality) và giám sát môi trường.',
      'Đo ảnh dựa trên việc chụp các ảnh chồng phủ (overlapping images) từ nhiều góc nhìn khác nhau để ghi nhận hình học của đối tượng. Bằng cách phân tích các ảnh này, phần mềm chuyên dụng có thể tái tạo hình dạng 3 chiều của đối tượng. Kỹ thuật này đã trở thành một thành phần thiết yếu của Hệ thống thông tin địa lý (Geographic Information Systems – GIS) và cũng được sử dụng rộng rãi trong các ngành như xây dựng, lâm nghiệp và nông nghiệp. Dữ liệu thu được từ đo ảnh có thể dùng để thành lập mô hình số độ cao (Digital Elevation Models – DEM), bản đồ đường đồng mức (contour maps) và mô hình 3 chiều của cảnh quan và công trình.',
    ],
    hints: {
      'u06-p1-q1': {
        promptVi: 'Theo bài đọc, đo ảnh là gì?',
        tip: 'Đoạn 1, câu đầu tiên – câu định nghĩa có cấu trúc "Photogrammetry is the science and technology of...". Loại các phương án nói về trọng lực, dẫn đường tàu biển hay cơ sở dữ liệu vì không xuất hiện trong bài.',
        cue: 'Photogrammetry is the science and technology of obtaining reliable measurements and accurate representations of physical objects and the environment from photographs',
      },
      'u06-p1-q2': {
        promptVi: 'Phương án nào sau đây là một ứng dụng MỚI của đo ảnh được nêu trong bài?',
        tip: 'Đoạn 1 có hai danh sách: ứng dụng truyền thống ("Traditionally...") và ứng dụng mới ("new applications like..."). Chú ý chữ NEW – loại các phương án thuộc danh sách "Traditionally".',
        cue: 'it has expanded into new applications like 3D modeling, virtual reality, and environmental monitoring',
      },
      'u06-p1-q3': {
        promptVi: 'Đo ảnh ghi nhận hình học của đối tượng bằng cách nào?',
        tip: 'Đoạn 2, câu đầu – tìm cụm "capture the geometry of a subject". Lưu ý từ "overlapping" và "different perspectives": phương án chỉ dùng một ảnh từ một góc là sai.',
        cue: 'Photogrammetry involves taking overlapping images from different perspectives to capture the geometry of a subject',
      },
      'u06-p1-q4': {
        promptVi: 'Bằng cách phân tích các ảnh chồng phủ, phần mềm chuyên dụng có thể tái tạo __________ của đối tượng.',
        tip: 'Đoạn 2, câu thứ hai – tìm động từ "reconstruct" và xem danh từ đứng ngay sau. Đo ảnh liên quan đến hình học, không phải màu sắc, thành phần hóa học hay nhiệt độ.',
        cue: 'By analyzing these images, specialized software can reconstruct the 3D shape of the subject',
      },
      'u06-p1-q5': {
        promptVi: 'Những sản phẩm nào có thể được tạo ra từ dữ liệu đo ảnh?',
        tip: 'Đoạn 2, câu cuối – tìm cụm "can be used to create". Chọn phương án liệt kê đúng các sản phẩm bản đồ/mô hình trong câu đó.',
        cue: 'The data obtained through photogrammetry can be used to create Digital Elevation Models (DEMs), contour maps, and 3D models of landscapes and structures',
      },
    },
  },

  'lecture-u06-p2': {
    passageVi: [
      'Đo ảnh là công nghệ được phát triển để xác định các tính chất hình học (geometric properties) của vật thể từ ảnh chụp của chúng. Đo ảnh nghiên cứu việc đo đạc vị trí và hình dạng của vật thể với sự trợ giúp của ảnh. Hiệp hội Đo ảnh và Viễn thám Hoa Kỳ (ASPRS) đã định nghĩa đo ảnh là “…nghệ thuật, khoa học và công nghệ thu nhận thông tin tin cậy về các vật thể vật lý và môi trường thông qua các quá trình ghi nhận, đo đạc và giải đoán ảnh chụp cũng như các mẫu hình năng lượng bức xạ điện từ (radiant electromagnetic energy) đã ghi được và các hiện tượng khác”.',
      'Mặc dù cả bản đồ và ảnh hàng không (aerial photographs) đều thể hiện Trái Đất theo “góc nhìn từ trên cao” (bird’s eye-view), ảnh hàng không không phải là bản đồ. Bản đồ là sự thể hiện trực giao (orthogonal representation) bề mặt Trái Đất, nghĩa là chúng chính xác về phương hướng và hình học (ít nhất là trong giới hạn do việc chiếu một vật thể 3 chiều lên mặt phẳng 2 chiều gây ra). Ngược lại, ảnh hàng không có biến dạng xuyên tâm (radial distortion) rất lớn. Nói cách khác, địa hình trên ảnh bị biến dạng, và chừng nào chưa hiệu chỉnh biến dạng thì các phép đo trên ảnh vẫn chưa chính xác. Tuy vậy, ảnh hàng không vẫn là một công cụ mạnh mẽ để nghiên cứu môi trường Trái Đất.',
      'Vào cuối những năm 1800, máy ảnh được đặt trên cao so với mặt đất trong khí cầu, diều và máy bay để chụp ảnh hàng không xiên (oblique aerial photographs) cảnh quan. Trong Chiến tranh thế giới thứ nhất, chụp ảnh hàng không đóng vai trò quan trọng trong việc thu thập thông tin về vị trí và sự di chuyển của quân địch. Sau chiến tranh, việc sử dụng ảnh hàng không chụp từ máy bay cho mục đích dân sự bắt đầu với việc chụp ảnh thẳng đứng (vertical imaging) một cách có hệ thống trên những vùng rộng lớn của Canada, Hoa Kỳ và châu Âu. Nhiều ảnh trong số này đã được dùng để thành lập bản đồ địa hình và các loại bản đồ tham chiếu (reference maps) khác thể hiện các đối tượng tự nhiên và nhân tạo trên bề mặt Trái Đất.',
      'Đo ảnh hữu ích trong nhiều lĩnh vực, bao gồm lập bản đồ địa hình, kiến trúc, kỹ thuật, chế tạo, kiểm soát chất lượng, điều tra của cảnh sát và địa chất. Các nhà khảo cổ dùng đo ảnh để lập bình đồ các khu di chỉ rộng lớn hoặc phức tạp. Các nhà khí tượng học dùng nó để xác định tốc độ gió thực tế của lốc xoáy ở những nơi không thể thu được số liệu thời tiết khách quan. Trong sản xuất phim, đo ảnh được dùng để kết hợp cảnh quay thật với hình ảnh do máy tính tạo ra (computer generated imagery – CGI).',
    ],
    hints: {
      'u06-p2-q1': {
        promptVi: 'Tổ chức nào đã định nghĩa đo ảnh là "nghệ thuật, khoa học và công nghệ thu nhận thông tin tin cậy về các vật thể vật lý..."?',
        tip: 'Đoạn 1, câu cuối – tìm cụm "has defined photogrammetry as". Tên tổ chức có chứa cả hai từ "Photogrammetry" và "Remote Sensing"; các tổ chức khác không được nhắc tới.',
        cue: 'The American Society for Photogrammetry and Remote Sensing (ASPRS) has defined photogrammetry as',
      },
      'u06-p2-q2': {
        promptVi: 'Vì sao ảnh hàng không KHÔNG phải là bản đồ?',
        tip: 'Đoạn 2 – tìm cụm "on the other hand", nơi bài đối chiếu ảnh với bản đồ. Lưu ý cả bản đồ và ảnh đều nhìn từ trên cao, nên phương án "không thể hiện Trái Đất từ trên cao" là bẫy.',
        cue: 'Aerial photographs, on the other hand, display a high degree of radial distortion',
      },
      'u06-p2-q3': {
        promptVi: 'Trong Chiến tranh thế giới thứ nhất, chụp ảnh hàng không đóng vai trò quan trọng trong việc __________.',
        tip: 'Đoạn 3 – quét từ khóa "World War I". Các phương án về làm phim, đo gió lốc xoáy thuộc đoạn 4, không liên quan đến chiến tranh.',
        cue: 'During World War I, aerial photography played an important role in gathering information about the position and movements of enemy troops',
      },
      'u06-p2-q4': {
        promptVi: 'Vào cuối những năm 1800, máy ảnh được đặt ở đâu để chụp ảnh hàng không xiên?',
        tip: 'Đoạn 3, câu đầu – tìm mốc thời gian "late 1800s". Vệ tinh và drone là công nghệ của thế kỷ 20–21 nên có thể loại ngay.',
        cue: 'In the late 1800s, cameras were positioned above the Earth’s surface in balloons or kites and aeroplanes to take oblique aerial photographs of the landscape',
      },
      'u06-p2-q5': {
        promptVi: 'Các nhà khí tượng học sử dụng đo ảnh như thế nào?',
        tip: 'Đoạn 4 – quét từ khóa "Meteorologists". Các phương án còn lại là ứng dụng của nhà khảo cổ, ngành điện ảnh và cảnh sát – cùng đoạn nhưng khác chủ thể.',
        cue: 'Meteorologists use it to determine the actual wind speed of a tornado in places where objective weather data cannot be obtained',
      },
    },
  },

  // ───────────────────────── UNIT 7 – REMOTE SENSING ─────────────────────────
  'lecture-u07-p1': {
    passageVi: [
      'Viễn thám (remote sensing) là một công nghệ mạnh mẽ dùng để thu thập thông tin về bề mặt Trái Đất mà không cần tiếp xúc trực tiếp (direct contact). Viễn thám sử dụng các bộ cảm biến (sensors) gắn trên vệ tinh, máy bay hoặc thiết bị bay không người lái (drone) để thu nhận dữ liệu ở nhiều bước sóng (wavelengths) khác nhau của bức xạ điện từ (electromagnetic radiation), bao gồm ánh sáng khả kiến, hồng ngoại và radar. Phương pháp này cho phép giám sát các đối tượng địa lý và điều kiện môi trường trên những vùng rộng lớn, và có vai trò then chốt trong các lĩnh vực như nông nghiệp, lâm nghiệp, quy hoạch đô thị và quản lý môi trường.',
      'Sự phân biệt cơ bản trong các hệ thống viễn thám là giữa cảm biến bị động (passive sensors) và cảm biến chủ động (active sensors). Cảm biến bị động thu nhận bức xạ tự nhiên do Trái Đất phản xạ hoặc phát ra, trong khi cảm biến chủ động tự phát năng lượng và đo tín hiệu phản xạ trở lại. Khả năng này cho phép thu được ảnh và dữ liệu có độ phân giải cao (high-resolution) ngay cả trong điều kiện khó khăn như khi có mây che phủ (cloud cover) hoặc vào ban đêm.',
      'Viễn thám đóng vai trò quan trọng trong thành lập bản đồ sử dụng đất (land use), đánh giá tài nguyên thiên nhiên, giám sát biến đổi khí hậu và ứng phó với thảm họa thiên nhiên. Chẳng hạn, viễn thám giúp nông dân tối ưu hóa việc quản lý cây trồng (crop management) nhờ cung cấp thông tin về độ ẩm đất (soil moisture) và tình trạng sức khỏe của cây, còn các nhà quy hoạch đô thị dùng nó để phân tích xu hướng tăng trưởng và sự phát triển cơ sở hạ tầng.',
      'Cùng với sự tiến bộ của công nghệ, viễn thám tiếp tục phát triển với những cải tiến về thiết kế cảm biến, xử lý dữ liệu và tích hợp với Hệ thống thông tin địa lý (GIS). Những bước phát triển này nâng cao khả năng phân tích dữ liệu không gian phức tạp, giúp ra quyết định có cơ sở hơn và quản lý tài nguyên hiệu quả hơn. Tóm lại, viễn thám là công cụ thiết yếu để hiểu biết và quản lý tài nguyên, môi trường Trái Đất, góp phần vào phát triển bền vững và ứng phó hiệu quả với các thách thức toàn cầu.',
    ],
    hints: {
      'u07-p1-q1': {
        promptVi: 'Theo bài đọc, viễn thám được dùng để làm gì?',
        tip: 'Đoạn 1, câu đầu – câu định nghĩa có cụm "used to gather information". Chú ý cụm "without direct contact": phương án "chạm vào vật thể" là ngược nghĩa.',
        cue: 'Remote sensing is a powerful technology used to gather information about the Earth’s surface without direct contact',
      },
      'u07-p1-q2': {
        promptVi: 'Sự khác nhau giữa cảm biến bị động và cảm biến chủ động là gì?',
        tip: 'Đoạn 2, câu thứ hai – có cấu trúc "Passive sensors..., while active sensors...". Cẩn thận phương án đảo ngược vai trò của hai loại cảm biến.',
        cue: 'Passive sensors detect natural radiation reflected or emitted from the Earth, while active sensors emit their own energy and measure the reflected signals',
      },
      'u07-p1-q3': {
        promptVi: 'Cảm biến chủ động có thể thu được ảnh độ phân giải cao ngay cả trong điều kiện khó khăn, chẳng hạn như __________.',
        tip: 'Đoạn 2, câu cuối – tìm cụm "challenging conditions, such as". Điều kiện "khó khăn" không thể là ngày nắng hay thời tiết êm dịu.',
        cue: 'This capability enables the collection of high-resolution images and data even in challenging conditions, such as cloud cover or nighttime',
      },
      'u07-p1-q4': {
        promptVi: 'Viễn thám giúp ích cho nông dân như thế nào?',
        tip: 'Đoạn 3 – quét từ khóa "farmers". Bài chỉ nói về cung cấp thông tin (insights), không nói đến trồng cây tự động, bán hàng hay dự báo giá.',
        cue: 'it helps farmers optimize crop management by providing insights into soil moisture and plant health',
      },
      'u07-p1-q5': {
        promptVi: 'Các cảm biến viễn thám được gắn trên những phương tiện (nền tảng) nào?',
        tip: 'Đoạn 1, câu thứ hai – tìm cụm "sensors mounted on". Chú ý các phương án có chữ "only" hoặc nền tảng không có trong bài.',
        cue: 'It employs sensors mounted on satellites, aircraft, or drones to capture data in various wavelengths of electromagnetic radiation',
      },
    },
  },

  'lecture-u07-p2': {
    passageVi: [
      'Viễn thám là một công nghệ mang tính đột phá, cho phép thu thập và phân tích thông tin về bề mặt Trái Đất từ xa, thường sử dụng vệ tinh, máy bay hoặc thiết bị bay không người lái. Công nghệ này vận hành dựa trên những nguyên lý cơ bản chi phối cách dữ liệu được thu nhận, xử lý và giải đoán, mang lại hiểu biết sâu sắc trong nhiều lĩnh vực như giám sát môi trường, nông nghiệp, quy hoạch đô thị và quản lý thiên tai.',
      'Cốt lõi của viễn thám là khái niệm bức xạ điện từ (electromagnetic radiation – EMR). Bức xạ điện từ bao gồm một phổ (spectrum) các bước sóng, gồm ánh sáng khả kiến, hồng ngoại và vi sóng (microwave). Các vật thể trên bề mặt Trái Đất tương tác với bức xạ này theo những cách khác nhau: phản xạ, hấp thụ hoặc phát xạ năng lượng. Ví dụ, thực vật khỏe mạnh phản xạ ánh sáng cận hồng ngoại (near-infrared) mạnh hơn so với cây bị suy yếu, nên đặc tính phổ này rất hữu ích để đánh giá tình trạng cây trồng. Các hệ thống viễn thám được thiết kế để thu nhận những bước sóng EMR cụ thể, cho phép phân biệt các loại vật chất dựa trên đặc trưng phổ (spectral signatures) riêng của chúng.',
      'Viễn thám sử dụng hai loại cảm biến chính: bị động và chủ động. Cảm biến bị động: loại cảm biến này thu nhận bức xạ tự nhiên do Trái Đất phản xạ hoặc phát ra. Chúng phụ thuộc vào nguồn năng lượng bên ngoài, chủ yếu là ánh sáng Mặt Trời. Ví dụ về cảm biến bị động là các hệ thống chụp ảnh vệ tinh như Landsat, thu nhận dữ liệu ở các bước sóng khả kiến và hồng ngoại. Cảm biến bị động đặc biệt hiệu quả cho các ứng dụng như phân loại lớp phủ bề mặt (land cover classification) và giám sát môi trường.',
      'Cảm biến chủ động: ngược lại, cảm biến chủ động tự phát năng lượng và đo tín hiệu phản xạ trở lại. Chúng có thể hoạt động không phụ thuộc vào ánh sáng Mặt Trời, vì vậy vô cùng hữu ích vào ban đêm hoặc khi trời nhiều mây. Một ví dụ nổi tiếng về viễn thám chủ động là radar (chẳng hạn Radar khẩu độ tổng hợp – Synthetic Aperture Radar, SAR), được dùng để lập bản đồ địa hình và giám sát biến dạng mặt đất. LiDAR (Light Detection and Ranging – đo khoảng cách bằng ánh sáng laser) là một loại cảm biến chủ động khác, sử dụng các xung laser (laser pulses) để tạo ra thông tin 3 chiều có độ phân giải cao về bề mặt Trái Đất.',
      'Độ phân giải (resolution) là một yếu tố then chốt trong viễn thám và có thể chia thành ba loại. Độ phân giải không gian (spatial resolution): là kích thước của vật thể nhỏ nhất có thể phát hiện được trên ảnh. Độ phân giải không gian cao cho phép nhận biết các chi tiết nhỏ hơn, chẳng hạn từng cái cây hoặc từng tòa nhà. Độ phân giải phổ (spectral resolution): thể hiện khả năng của cảm biến trong việc thu nhận và phân biệt các bước sóng ánh sáng khác nhau. Độ phân giải phổ cao giúp nhận dạng vật chất chính xác hơn dựa trên phản ứng phổ của chúng. Độ phân giải thời gian (temporal resolution): mô tả tần suất cảm biến có thể thu dữ liệu lặp lại cho cùng một khu vực. Độ phân giải thời gian cao là yếu tố thiết yếu để giám sát các quá trình động như sự sinh trưởng của thực vật hay sự mở rộng đô thị, giúp ra quyết định kịp thời.',
      'Sau khi được thu thập, dữ liệu trải qua một loạt bước xử lý nhằm nâng cao chất lượng và chiết xuất thông tin cần thiết. Các bước này có thể gồm hiệu chỉnh ảnh hưởng của khí quyển (atmospheric effects), nắn ảnh về hệ tọa độ địa lý (georeferencing) và áp dụng các kỹ thuật phân loại khác nhau để phân lớp sử dụng đất hoặc các loại thảm thực vật. Hệ thống thông tin địa lý (GIS) thường tích hợp dữ liệu viễn thám, giúp người dùng phân tích các mối quan hệ không gian và trực quan hóa xu hướng một cách hiệu quả.',
      'Các nguyên lý của viễn thám mở ra rất nhiều ứng dụng. Trong nông nghiệp, viễn thám cung cấp dữ liệu quan trọng cho nông nghiệp chính xác (precision farming), giúp nông dân tối ưu hóa tưới tiêu và theo dõi sức khỏe cây trồng. Trong quy hoạch đô thị, nó hỗ trợ phân tích các mô hình sử dụng đất, phục vụ các sáng kiến phát triển bền vững. Các nhà khoa học môi trường sử dụng viễn thám để theo dõi nạn phá rừng, đánh giá thảm họa thiên nhiên và nghiên cứu tác động của biến đổi khí hậu.',
      'Tóm lại, các nguyên lý của viễn thám là nền tảng để hiểu cách công nghệ này vận hành và vô số ứng dụng của nó. Bằng cách khai thác sức mạnh của bức xạ điện từ và sử dụng nhiều loại cảm biến khác nhau, viễn thám mang lại những hiểu biết giá trị về các hệ thống động của Trái Đất. Khi công nghệ tiếp tục tiến bộ, viễn thám sẽ đóng vai trò ngày càng quan trọng trong việc giải quyết các thách thức toàn cầu, tăng cường quản lý môi trường và thúc đẩy phát triển bền vững.',
    ],
    hints: {
      'u07-p2-q1': {
        promptVi: 'Điều gì là cốt lõi của viễn thám?',
        tip: 'Đoạn 2, câu đầu – tìm cụm "At the core of remote sensing". Các khái niệm trọng lực, tỷ lệ bản đồ, phép nối không gian không được nhắc tới trong bài.',
        cue: 'At the core of remote sensing is the concept of electromagnetic radiation (EMR)',
      },
      'u07-p2-q2': {
        promptVi: 'Thực vật khỏe mạnh phản xạ ánh sáng __________ mạnh hơn so với cây bị suy yếu.',
        tip: 'Đoạn 2 – tìm cụm "healthy vegetation" và "stressed plants". Vi sóng và cực tím không gắn với ví dụ về thực vật trong bài.',
        cue: 'healthy vegetation reflects more near-infrared light than stressed plants, making this spectral property useful for assessing crop health',
      },
      'u07-p2-q3': {
        promptVi: 'Phương án nào sau đây là ví dụ về cảm biến chủ động?',
        tip: 'Đoạn 4 (Active Sensors) – tìm cụm "example of active sensing". Landsat được nêu ở đoạn 3 là cảm biến bị động; mắt người và máy ảnh dùng ánh sáng Mặt Trời cũng là bị động.',
        cue: 'A well-known example of active sensing is radar (e.g., Synthetic Aperture Radar, or SAR), which is used for topographic mapping and monitoring land deformation',
      },
      'u07-p2-q4': {
        promptVi: 'Độ phân giải thời gian mô tả điều gì?',
        tip: 'Đoạn 5 – tìm nhãn "Temporal Resolution:". Hai phương án khác chính là định nghĩa của độ phân giải không gian và độ phân giải phổ – đừng nhầm.',
        cue: 'Temporal Resolution: This describes how often a sensor can capture data for the same area',
      },
      'u07-p2-q5': {
        promptVi: 'Theo bài đọc, phát biểu nào về cảm biến bị động là đúng?',
        tip: 'Đoạn 3 (Passive Sensors) – tìm cụm "rely on". Phương án "phát xung laser" là đặc điểm của LiDAR (chủ động); Landsat thu được cả bước sóng hồng ngoại.',
        cue: 'They rely on external energy sources, predominantly sunlight',
      },
    },
  },

  'lecture-u07-p3': {
    passageVi: [
      'Ảnh viễn thám quang học (optical remote sensing images) là một thành phần cơ bản của quan sát Trái Đất (Earth observation), cung cấp dữ liệu quan trọng cho rất nhiều ứng dụng trong nhiều lĩnh vực. Các ảnh này được chụp bằng cảm biến thu nhận ánh sáng Mặt Trời phản xạ từ bề mặt Trái Đất, hoạt động chủ yếu ở dải khả kiến và hồng ngoại của phổ điện từ. Bằng cách phân tích các ảnh này, nhà nghiên cứu và người ra quyết định có thể hiểu rõ về lớp phủ bề mặt, sức khỏe thảm thực vật, sự phát triển đô thị và các biến đổi môi trường. Cảm biến quang học có thể gắn trên vệ tinh, máy bay hoặc thiết bị bay không người lái, cho phép chụp ảnh độ phân giải cao từ nhiều độ cao bay (altitudes) và góc nhìn khác nhau.',
      'Một trong những ưu điểm chính của viễn thám quang học là khả năng tạo ra các ảnh chi tiết, có màu sắc phản ánh diện mạo tự nhiên của Trái Đất. Điều này đặc biệt có lợi cho các ứng dụng nông nghiệp, nơi nông dân có thể theo dõi sức khỏe cây trồng và đánh giá độ ẩm đất bằng các chỉ số phổ (spectral indices) tính từ ảnh. Ví dụ, Chỉ số thực vật chuẩn hóa (Normalized Difference Vegetation Index – NDVI) thường được dùng để đánh giá sức khỏe thảm thực vật, giúp nông dân đưa ra quyết định đúng đắn về tưới tiêu, bón phân và kiểm soát sâu bệnh.',
      'Trong quy hoạch đô thị, ảnh viễn thám quang học cung cấp dữ liệu thiết yếu để phân tích mô hình sử dụng đất và giám sát tình trạng đô thị hóa tràn lan (urban sprawl). Các nhà quy hoạch thành phố sử dụng các ảnh này để đánh giá sự phát triển cơ sở hạ tầng, đánh giá sự phân bố không gian xanh và xác định những khu vực cần cải thiện. Nhờ trực quan hóa được các thay đổi theo thời gian, họ có thể xây dựng chiến lược thúc đẩy tăng trưởng bền vững và bảo tồn môi trường.',
      'Giám sát môi trường là một ứng dụng quan trọng khác của viễn thám quang học. Các ảnh này cho phép các nhà khoa học theo dõi sự thay đổi của hệ sinh thái, giám sát nạn phá rừng và đánh giá tình trạng thoái hóa đất (land degradation). Bằng cách cung cấp cái nhìn toàn diện về bề mặt Trái Đất, viễn thám quang học hỗ trợ công tác bảo tồn, giúp các nhà nghiên cứu xác định những khu vực dễ bị tổn thương và đánh giá hiệu quả của các biện pháp bảo vệ.',
      'Tuy nhiên, viễn thám quang học cũng có những hạn chế. Công nghệ này nhạy cảm với điều kiện khí quyển; mây che phủ có thể che khuất ảnh, khiến việc thu được dữ liệu rõ ràng ở một số khu vực trở nên khó khăn. Ngoài ra, thảm thực vật dày đặc có thể gây khó khăn cho việc giải đoán dữ liệu, vì phản xạ từ lá cây có thể che lấp lớp đất hoặc mặt nước bên dưới. Bất chấp những thách thức này, các tiến bộ về công nghệ cảm biến và kỹ thuật xử lý ảnh đang liên tục nâng cao chất lượng và khả năng sử dụng của ảnh viễn thám quang học.',
      'Nhìn chung, ảnh viễn thám quang học là công cụ thiết yếu để hiểu biết và quản lý hành tinh của chúng ta. Bằng cách tích hợp các ảnh này với Hệ thống thông tin địa lý (GIS) và các phương pháp phân tích tiên tiến, các bên liên quan (stakeholders) có thể cải thiện quá trình ra quyết định, thúc đẩy các hoạt động bền vững và giải quyết những thách thức môi trường cấp bách. Khi công nghệ tiếp tục phát triển, tiềm năng đóng góp của viễn thám quang học cho nghiên cứu khoa học và ứng dụng thực tiễn sẽ ngày càng lớn, biến nó thành tài sản không thể thiếu trong nỗ lực giám sát và bảo vệ tài nguyên Trái Đất.',
    ],
    hints: {
      'u07-p3-q1': {
        promptVi: 'Cảm biến quang học hoạt động chủ yếu ở những dải nào của phổ điện từ?',
        tip: 'Đoạn 1, câu thứ hai – tìm từ "primarily" và cụm "portions of the electromagnetic spectrum". Vi sóng/radio thuộc về radar (cảm biến chủ động), không phải quang học.',
        cue: 'operating primarily in the visible and infrared portions of the electromagnetic spectrum',
      },
      'u07-p3-q2': {
        promptVi: 'Chỉ số NDVI thường được dùng để làm gì?',
        tip: 'Đoạn 2 – quét tên viết tắt "NDVI". Chữ "Vegetation" trong tên chỉ số đã gợi ý mục đích sử dụng; loại các phương án về nhà cửa, tỷ lệ, quỹ đạo.',
        cue: 'the Normalized Difference Vegetation Index (NDVI) is commonly used to evaluate vegetation health',
      },
      'u07-p3-q3': {
        promptVi: 'Đâu là một hạn chế của viễn thám quang học?',
        tip: 'Đoạn 5 – bắt đầu bằng "However, ... limitations". Các phương án còn lại mâu thuẫn với đoạn 1–2 (ảnh có màu, gắn được trên drone, hữu ích cho nông nghiệp).',
        cue: 'The technology is sensitive to atmospheric conditions; cloud cover can obstruct images',
      },
      'u07-p3-q4': {
        promptVi: 'Thảm thực vật dày đặc gây khó khăn cho việc giải đoán dữ liệu vì phản xạ từ lá cây có thể __________ lớp đất hoặc mặt nước bên dưới.',
        tip: 'Đoạn 5 – tìm cụm "dense vegetation" và "underlying soil or water bodies". Từ cần điền mang nghĩa tiêu cực (che lấp), vì đây là một hạn chế.',
        cue: 'dense vegetation can complicate the interpretation of data, as the reflections from leaves can mask the underlying soil or water bodies',
      },
      'u07-p3-q5': {
        promptVi: 'Các nhà quy hoạch thành phố sử dụng ảnh viễn thám quang học như thế nào?',
        tip: 'Đoạn 3 – quét cụm "City planners utilize". Trọng lực, quân địch hay chuyển địa chỉ thành tọa độ không thuộc bài này.',
        cue: 'City planners utilize these images to assess infrastructure development, evaluate green space distribution, and identify areas that require improvement',
      },
    },
  },

  // ───────────────────────── UNIT 8 – GNSS ─────────────────────────
  'lecture-u08-p1': {
    passageVi: [
      'Hệ thống vệ tinh dẫn đường toàn cầu (Global Navigation Satellite System – GNSS) là hệ thống cung cấp thông tin định vị (positioning), dẫn đường (navigation) và thời gian (timing) trên phạm vi toàn cầu thông qua một mạng lưới vệ tinh. Hệ thống này bao gồm các chòm vệ tinh (constellations) như GPS của Hoa Kỳ, GLONASS của Nga, Galileo của Liên minh châu Âu và BeiDou của Trung Quốc, cho phép dẫn đường chính xác trên khắp địa cầu. Mỗi chòm vệ tinh hoạt động độc lập nhưng có thể được sử dụng kết hợp, góp phần nâng cao độ chính xác (accuracy) và độ tin cậy (reliability) của việc định vị.',
      'GNSS hoạt động nhờ các vệ tinh liên tục phát tín hiệu xuống các máy thu (receivers) trên mặt đất. Các máy thu này – vốn phổ biến trong điện thoại thông minh, ô tô và máy bay – tính toán vị trí người dùng bằng cách đo độ trễ thời gian (time delay) của tín hiệu. Các trạm điều khiển mặt đất (ground control stations) giám sát trạng thái của từng vệ tinh, bảo đảm dữ liệu do GNSS cung cấp luôn chính xác và tin cậy. Công nghệ này đã trở nên thiết yếu cho các ứng dụng trong trắc địa (geodesy), dẫn đường và đồng bộ thời gian, hỗ trợ nhiều lĩnh vực như giao thông vận tải, nông nghiệp và dịch vụ khẩn cấp.',
    ],
    hints: {
      'u08-p1-q1': {
        promptVi: 'Chòm vệ tinh GNSS nào thuộc về Liên minh châu Âu?',
        tip: 'Đoạn 1, câu thứ hai – có danh sách "X from [quốc gia]". Ghép đúng từng hệ thống với nước sở hữu; tìm hệ đứng trước "from the European Union".',
        cue: 'GPS from the United States, GLONASS from Russia, Galileo from the European Union, and BeiDou from China',
      },
      'u08-p1-q2': {
        promptVi: 'Máy thu GNSS tính vị trí của người dùng bằng cách nào?',
        tip: 'Đoạn 2 – tìm cụm "calculate the user’s location by...". Trọng lực, đường đồng mức, ảnh hàng không là nội dung của các bài khác.',
        cue: 'These receivers, which calculate the user’s location by measuring the time delay of these signals, are commonly found in smartphones, cars, and aircraft',
      },
      'u08-p1-q3': {
        promptVi: 'Vai trò của các trạm điều khiển mặt đất là gì?',
        tip: 'Đoạn 2 – quét cụm "Ground control stations, which...". Cẩn thận: việc tính vị trí người dùng là nhiệm vụ của máy thu, không phải trạm mặt đất.',
        cue: 'Ground control stations, which monitor the status of each satellite, ensure that the data provided by GNSS remains accurate and reliable',
      },
      'u08-p1-q4': {
        promptVi: 'GNSS cung cấp thông tin định vị, dẫn đường và __________ trên phạm vi toàn cầu.',
        tip: 'Đoạn 1, câu đầu – tìm bộ ba "positioning, navigation, and ...". Từ này cũng xuất hiện lại ở cuối đoạn 2 ("geodesy, navigation, and ...").',
        cue: 'a system that provides global positioning, navigation, and timing information through a network of satellites',
      },
      'u08-p1-q5': {
        promptVi: 'Phát biểu nào đúng về các chòm vệ tinh GNSS?',
        tip: 'Đoạn 1, câu cuối – tìm cụm "operates independently". Loại các phương án có từ tuyệt đối như "always", "only", "all".',
        cue: 'Each of these constellations, which operates independently but can be used together, contributes to higher accuracy and reliability in positioning',
      },
    },
  },

  'lecture-u08-p2': {
    passageVi: [
      'Phần lớn chúng ta giờ đây đều biết rằng GNSS “ngay từ đầu đã là một ý tưởng hay” và chúng ta đã bước sâu vào giai đoạn thứ ba theo cách nói của Clarke. Các khái niệm cơ bản của định vị vệ tinh (satellite positioning) rất dễ hiểu. Thực tế, chúng đơn giản đến mức có thể minh họa bằng một ví dụ ngay trong lớp học.',
      'Trước khi buổi học bắt đầu, thầy giáo đã chuẩn bị màn minh họa sau. Thầy ghim ba hình vệ tinh bằng bìa cứng lên tường và trần lớp học. Mỗi “vệ tinh” được dập ghim một sợi dây. Thầy đánh dấu một vị trí trên sàn bằng một chấm có thể di chuyển, rồi kéo các sợi dây xuống và đánh dấu chỗ tất cả các sợi dây chạm tới chấm đó. Lúc này các sợi dây biểu thị khoảng cách từ chấm đến từng vệ tinh. Thầy ghi lại vị trí của chấm rồi gỡ nó khỏi sàn.',
      'Khi học sinh vào lớp, các em dùng các sợi dây để xác định vị trí. Để làm việc này, các em kéo các sợi dây xuống cho đến khi các đầu dây gặp nhau tại một điểm trên sàn. Các em đánh dấu điểm đó bằng một chấm di động và so sánh với vị trí đã được đánh dấu trước đó. Hai vị trí rất gần nhau. Màn minh họa đơn giản này cho thấy: nếu biết vị trí của ba vệ tinh và khoảng cách từ bạn đến chúng, bạn có thể xác định được vị trí của mình.',
    ],
    hints: {
      'u08-p2-q1': {
        promptVi: 'Trong màn minh họa ở lớp học, các sợi dây biểu thị điều gì?',
        tip: 'Đoạn 2 – tìm cụm "The strings now represented". Quỹ đạo, tín hiệu radio hay độ trễ thời gian đều không được nhắc tới trong ví dụ này.',
        cue: 'The strings now represented the distances from the dot to the individual satellites',
      },
      'u08-p2-q2': {
        promptVi: 'Thầy giáo đã dùng bao nhiêu vệ tinh bằng bìa cứng?',
        tip: 'Đoạn 2 – tìm cụm "cardboard figures of". Con số này cũng được nhắc lại ở câu kết đoạn 3.',
        cue: 'He tacked cardboard figures of three satellites to the walls and ceiling of the classroom',
      },
      'u08-p2-q3': {
        promptVi: 'Học sinh đã xác định vị trí bằng cách nào?',
        tip: 'Đoạn 3 – tìm cụm "To do this, the students...". Bài không nói học sinh dùng máy thu GPS hay đo góc.',
        cue: 'the students drew the strings down until the ends came together at one point on the floor',
      },
      'u08-p2-q4': {
        promptVi: 'Màn minh họa đơn giản đó cho thấy điều gì?',
        tip: 'Đoạn 3, câu cuối – tìm cụm "This simple demonstration showed". Loại phương án "một vệ tinh là đủ" vì mâu thuẫn với số vệ tinh trong ví dụ.',
        cue: 'if you know the location of three satellites and your distance from them, you can determine your position',
      },
      'u08-p2-q5': {
        promptVi: 'Theo bài đọc, các khái niệm cơ bản của định vị vệ tinh rất __________ hiểu.',
        tip: 'Đoạn 1 – tìm cụm "basic concepts of satellite positioning". Câu sau đó ("so straightforward") cũng xác nhận ý nghĩa của từ cần điền.',
        cue: 'The basic concepts of satellite positioning are very easy to understand',
      },
    },
  },

  'lecture-u08-p3': {
    passageVi: [
      'Có thể bạn đã quen thuộc với thuật ngữ “GPS” (Global Positioning System – Hệ thống định vị toàn cầu), nhưng có lẽ chưa từng nghe đến thuật ngữ “GNSS” (Global Navigation Satellite System – Hệ thống vệ tinh dẫn đường toàn cầu), dùng để chỉ tập hợp các hệ thống định vị vệ tinh hiện đang hoạt động hoặc đang được lên kế hoạch.',
      'GPS (Hoa Kỳ): GPS là hệ thống GNSS đầu tiên. Các vệ tinh GPS (tên chính thức là NAVSTAR) được phóng lần đầu vào cuối những năm 1970 và đầu những năm 1980 cho Bộ Quốc phòng Hoa Kỳ. Kể từ đó, nhiều thế hệ vệ tinh GPS (gọi là các “Block”) đã được phóng lên. Ban đầu GPS chỉ phục vụ mục đích quân sự, nhưng đến năm 1983 đã có quyết định mở rộng GPS cho mục đích dân sự.',
      'GLONASS (Nga): GLONASS được Liên Xô phát triển như một hệ thống thông tin liên lạc quân sự thử nghiệm trong những năm 1970. Khi Chiến tranh Lạnh kết thúc, Liên Xô nhận thấy GLONASS có các ứng dụng thương mại nhờ khả năng truyền bản tin thời tiết, thông tin liên lạc, dữ liệu dẫn đường và dữ liệu trinh sát. Vệ tinh GLONASS đầu tiên được phóng năm 1982 và hệ thống được tuyên bố hoạt động đầy đủ (fully operational) vào năm 1993. Sau một thời kỳ hiệu năng của GLONASS suy giảm, Nga cam kết đưa hệ thống trở lại mức tối thiểu cần thiết là 18 vệ tinh hoạt động. Từ năm 2011, chòm vệ tinh GLONASS đã được triển khai đầy đủ với 24 vệ tinh.',
      'Galileo (Liên minh châu Âu): Galileo – Hệ thống vệ tinh dẫn đường toàn cầu của châu Âu – cung cấp dịch vụ định vị toàn cầu có độ chính xác cao và được bảo đảm, dưới sự kiểm soát dân sự. Hoa Kỳ và Liên minh châu Âu đã hợp tác từ năm 2004 để bảo đảm GPS và Galileo tương thích (compatible) và có khả năng dùng chung (interoperable) ở cấp độ người dùng. Galileo bảo đảm tính sẵn sàng của dịch vụ trong mọi tình huống, trừ những trường hợp khắc nghiệt nhất, và sẽ thông báo cho người dùng trong vòng vài giây khi có bất kỳ vệ tinh nào gặp sự cố. Điều này khiến Galileo phù hợp với những ứng dụng mà an toàn là yếu tố then chốt, chẳng hạn giao thông hàng không và mặt đất. Vệ tinh Galileo thử nghiệm đầu tiên, thuộc Hệ thống thử nghiệm Galileo (Galileo System Test Bed – GSTB), được phóng vào tháng 12/2005 và vệ tinh thứ hai vào tháng 4/2008. Bốn vệ tinh kiểm định trên quỹ đạo (in-orbit validation) được phóng trong các năm 2011 và 2012 để kiểm định phân đoạn không gian (space segment) và phân đoạn mặt đất (ground segment) cơ bản của Galileo.',
      'BeiDou (Trung Quốc): Hệ thống GNSS của Trung Quốc có tên là Hệ thống vệ tinh dẫn đường BeiDou (BeiDou Navigation Satellite System – BDS). Giai đoạn 2 của hệ thống BeiDou (BDS-2) chính thức đi vào hoạt động vào tháng 12/2012, phủ sóng khu vực châu Á – Thái Bình Dương. Ban đầu, phân đoạn không gian khu vực của BeiDou gồm 5 vệ tinh quỹ đạo địa tĩnh (Geostationary Earth Orbit – GEO), 5 vệ tinh quỹ đạo địa đồng bộ nghiêng (Inclined Geosynchronous Orbit – IGSO) và 4 vệ tinh quỹ đạo trung bình (Medium Earth Orbit – MEO). Giai đoạn 3 của hệ thống BeiDou (BDS-3) hoạt động đầy đủ vào năm 2020, và hiện nay BeiDou cung cấp vùng phủ sóng (coverage) toàn cầu cùng vùng phủ khu vực được tăng cường. Tính đến năm 2021, phân đoạn không gian gồm một chòm 45 vệ tinh.',
      'NavIC (Ấn Độ): Hệ thống dẫn đường bằng chòm vệ tinh Ấn Độ (Navigation with Indian Constellation – NavIC) cung cấp dịch vụ cho Ấn Độ và khu vực lân cận. Chòm vệ tinh đầy đủ gồm 7 vệ tinh được lên kế hoạch triển khai trước năm 2015. QZSS (Nhật Bản): QZSS là hệ thống vệ tinh dẫn đường khu vực, cung cấp dịch vụ cho Nhật Bản và khu vực châu Á – châu Đại Dương. Hệ thống QZSS được lên kế hoạch triển khai trước năm 2018.',
    ],
    hints: {
      'u08-p3-q1': {
        promptVi: 'Hệ thống GNSS nào là hệ thống đầu tiên?',
        tip: 'Đoạn 2 – câu mở đầu ngay sau tiêu đề quốc gia. Tìm từ "first" đi kèm "GNSS system" (không nhầm với "first GLONASS satellite" hay "first experimental Galileo satellite").',
        cue: 'GPS (United States): GPS was the first GNSS system',
      },
      'u08-p3-q2': {
        promptVi: 'Quyết định mở rộng GPS cho mục đích dân sự được đưa ra vào năm nào?',
        tip: 'Đoạn 2, câu cuối – tìm cụm "civilian use". Bài có rất nhiều mốc năm (1982, 1993, 2004...) thuộc các hệ khác – chỉ lấy năm nằm trong đoạn GPS.',
        cue: 'Initially, GPS was available only for military use but in 1983, a decision was made to extend GPS to civilian use',
      },
      'u08-p3-q3': {
        promptVi: 'Từ năm 2011, chòm vệ tinh GLONASS có bao nhiêu vệ tinh?',
        tip: 'Đoạn 3 – tìm mốc "Since 2011". Bẫy: con số 18 chỉ là "mức tối thiểu cần thiết", còn 45 và 7 thuộc BeiDou và NavIC.',
        cue: 'Since 2011, GLONASS has a full deployment of 24 satellites in the constellation',
      },
      'u08-p3-q4': {
        promptVi: 'Vì sao Galileo phù hợp với những ứng dụng mà an toàn là yếu tố then chốt?',
        tip: 'Đoạn 4 – tìm cụm "safety is crucial" rồi đọc câu ngay trước đó (câu bắt đầu bằng "This makes it suitable" chỉ ngược về lý do). Lưu ý Galileo do dân sự kiểm soát, không phải quân sự.',
        cue: 'it will inform users, within seconds, of a failure of any satellite',
      },
      'u08-p3-q5': {
        promptVi: 'Phát biểu nào về BeiDou là đúng?',
        tip: 'Đoạn 5 – tìm "BDS-3". Loại các phương án gán BeiDou cho Nga, cho Ấn Độ, hoặc cho là hệ đầu tiên (đó là GPS).',
        cue: 'Phase 3 of the BeiDou system (BDS-3) became fully operational in 2020, and BeiDou now provides global coverage with enhanced regional coverage',
      },
    },
  },

  // ───────────────────────── UNIT 9 – GIS ─────────────────────────
  'lecture-u09-p1': {
    passageVi: [
      'Sự ra đời của lập bản đồ trên web (web mapping) có thể được xem là một xu hướng mới quan trọng. Trước đây, bản đồ học (cartography) bị hạn chế vì đòi hỏi phần cứng, phần mềm đắt tiền và phức tạp, cùng với các chuyên gia bản đồ và kỹ sư địa tin học (geoinformatics) có tay nghề. Với web mapping, các công nghệ lập bản đồ và dữ liệu địa lý (geodata) miễn phí về tiềm năng cho phép mọi người có kỹ năng đều có thể tạo ra bản đồ web.',
      'Lập bản đồ trên web là quá trình thiết kế, triển khai, tạo lập và phân phối bản đồ trên World Wide Web cùng các sản phẩm của nó. Trong khi web mapping chủ yếu giải quyết các vấn đề công nghệ, bản đồ học web (web cartography) còn bao gồm thêm các khía cạnh lý thuyết: việc sử dụng bản đồ web, đánh giá và tối ưu hóa các kỹ thuật và quy trình làm việc (workflows), tính dễ sử dụng (usability) của bản đồ web, các khía cạnh xã hội, v.v. Web GIS tương tự web mapping nhưng nhấn mạnh vào phân tích, xử lý dữ liệu địa lý đặc thù của dự án và các khía cạnh khám phá dữ liệu.',
      'Các thuật ngữ web GIS và web mapping thường được dùng như đồng nghĩa, dù chúng không hoàn toàn giống nhau. Thực tế, ranh giới giữa bản đồ web và web GIS khá mờ nhạt. Bản đồ web thường là phương tiện trình bày trong web GIS, và bản đồ web ngày càng có thêm khả năng phân tích. Một trường hợp đặc biệt của bản đồ web là bản đồ di động (mobile maps), được hiển thị trên các thiết bị tính toán di động như điện thoại di động, điện thoại thông minh, PDA, máy GPS và các thiết bị khác. Nếu bản đồ trên các thiết bị này được hiển thị bằng trình duyệt web di động hoặc tác nhân người dùng web, chúng có thể được coi là bản đồ web di động. Có nhiều loại bản đồ web như bản đồ phân tích, bản đồ động (animated), bản đồ cộng tác (collaborative), bản đồ tùy biến, bản đồ phân tán, siêu bản đồ (hyper maps), bản đồ tương tác (interactive maps), v.v. Trong số đó, các dự án bản đồ web cộng tác có vẻ phổ biến hơn cả, chẳng hạn Google Map Maker, OpenStreetMap, WikiMapia, v.v.',
      'Bản đồ web có nhiều ưu điểm: dễ dàng cung cấp thông tin cập nhật – khi bản đồ được tạo tự động từ cơ sở dữ liệu, chúng có thể hiển thị thông tin gần như theo thời gian thực (real time), ví dụ bản đồ thể hiện tình hình giao thông gần thời gian thực nhờ dữ liệu giao thông thu thập từ mạng cảm biến (sensor networks), hoặc bản đồ hiển thị vị trí các phương tiện; hạ tầng phần mềm và phần cứng sẵn có với chi phí thấp; dễ dàng phân phối các bản cập nhật sản phẩm; bản đồ web hoạt động trên nhiều trình duyệt và hệ điều hành; có khả năng kết hợp các nguồn dữ liệu phân tán (distributed data sources); bản đồ web cho phép cá nhân hóa; bản đồ web hỗ trợ lập bản đồ cộng tác; bản đồ web hỗ trợ liên kết siêu văn bản (hyperlinking) tới các thông tin khác trên web; và dễ dàng tích hợp đa phương tiện vào bản đồ web.',
    ],
    hints: {
      'u09-p1-q1': {
        promptVi: 'Vì sao trước đây bản đồ học bị hạn chế?',
        tip: 'Đoạn 1, câu thứ hai – tìm "Earlier" và "restricted as...". Từ "as" ở đây mang nghĩa "bởi vì", phần sau nó chính là lý do.',
        cue: 'Earlier, cartography was restricted as it required expensive and complex hardware and software, as well as skilled cartographers and geoinformatics engineers',
      },
      'u09-p1-q2': {
        promptVi: 'Lập bản đồ trên web (web mapping) là gì?',
        tip: 'Đoạn 2, câu đầu – câu định nghĩa "Web mapping is the process of...". Chú ý từ khóa "World Wide Web": loại các phương án về in bản đồ giấy hay phóng vệ tinh.',
        cue: 'Web mapping is the process of designing, implementing, generating and delivering maps on the World Wide Web and its products',
      },
      'u09-p1-q3': {
        promptVi: 'Web GIS khác với web mapping ở điểm nào?',
        tip: 'Đoạn 2, câu cuối – tìm cụm "Web GIS is similar to web mapping but...". Phần sau "but" nêu điểm khác biệt. Loại phương án "không có khác biệt gì" vì đoạn 3 nói chúng "don’t mean exactly the same".',
        cue: 'Web GIS is similar to web mapping but with an emphasis on analysis, processing of project specific geodata and exploratory aspects',
      },
      'u09-p1-q4': {
        promptVi: 'Loại dự án bản đồ web nào có vẻ phổ biến hơn cả?',
        tip: 'Đoạn 3, câu cuối – tìm cụm "appear to be more popular". Các phương án khác đều có trong danh sách các loại bản đồ web nhưng không được nói là phổ biến nhất.',
        cue: 'Out of which collaborative web map projects appear to be more popular, such as Google Map Maker, OpenStreetMap, WikiMapia, etc.',
      },
      'u09-p1-q5': {
        promptVi: 'Phương án nào sau đây KHÔNG được nhắc đến như một ưu điểm của bản đồ web?',
        tip: 'Đoạn 4 – liệt kê các ưu điểm, phân cách bằng dấu chấm phẩy. Đây là câu hỏi NOT: đối chiếu từng phương án với danh sách, phương án nào không có (và trái với bản chất "web") là đáp án.',
        cue: 'There are several advantages of web maps: easy delivery of up to date information',
      },
    },
  },

  'lecture-u09-p2': {
    passageVi: [
      'Hệ thống thông tin địa lý ba chiều (3D GIS) là một bước mở rộng tiên tiến của GIS truyền thống, bổ sung chiều không gian thứ ba – độ cao hoặc độ sâu – vào việc phân tích, trực quan hóa và giải đoán dữ liệu địa lý. Trong khi GIS 2D truyền thống làm việc với tọa độ mặt bằng (x, y) để thể hiện vị trí trên bề mặt Trái Đất, GIS 3D đưa thêm tọa độ độ cao (z) để mô hình hóa địa hình, công trình, cơ sở hạ tầng và các đối tượng khác có thành phần độ cao hoặc độ sâu. Điều này cho phép người dùng tạo ra các hình ảnh trực quan chân thực và chi tiết hơn về môi trường xây dựng (built environment) và môi trường tự nhiên, mang lại những hiểu biết không thể có được nếu chỉ dùng hai chiều. Ví dụ, GIS 3D cho phép các nhà quy hoạch đô thị mô hình hóa các tòa nhà với chiều cao thực, mô phỏng xem một dự án mới có thể ảnh hưởng thế nào tới tầm nhìn hay ánh nắng, hoặc hạ tầng của thành phố (như mạng lưới giao thông hay hệ thống tiện ích) giao cắt thế nào với môi trường xung quanh.',
      'Sức mạnh của GIS 3D đến từ khả năng tích hợp dữ liệu không gian từ nhiều nguồn khác nhau, bao gồm bản đồ địa hình, ảnh vệ tinh, LiDAR (Light Detection and Ranging) và đo ảnh. Chẳng hạn, LiDAR cung cấp dữ liệu đám mây điểm (point cloud) 3D có độ chính xác rất cao về bề mặt Trái Đất, kể cả nhà cửa, cây cối và các đối tượng khác, nên đặc biệt hữu ích cho các ứng dụng như mô hình hóa lũ lụt (flood modeling), quản lý môi trường và quy hoạch đô thị. Việc tích hợp những dữ liệu độ phân giải cao như vậy cho phép xây dựng các mô hình 3D có thể mô phỏng các quá trình trong thế giới thực – như dòng chảy trong lưu vực sông (river basin), sự phát tán ô nhiễm không khí trên một thành phố, hay tác động của các sự kiện địa chấn (seismic events) lên cơ sở hạ tầng. Điều này khiến GIS 3D trở thành công cụ vô giá cho các chuyên gia trong các lĩnh vực như kiến trúc, kỹ thuật, quy hoạch đô thị, khoa học môi trường và quản lý thiên tai.',
      'Ngoài khả năng trực quan hóa vượt trội, GIS 3D còn hỗ trợ những phép phân tích không gian phức tạp hơn. Ví dụ, người dùng có thể thực hiện phân tích tầm nhìn (viewshed analysis) để xác định những khu vực nào của cảnh quan có thể nhìn thấy từ một điểm cụ thể, đánh giá tác động của công trình xây dựng mới đối với môi trường xung quanh, hoặc tối ưu hóa vị trí đặt các hạ tầng như tua-bin gió hay tấm pin mặt trời dựa trên các yếu tố như địa hình và mức độ tiếp xúc ánh nắng. GIS 3D còn cho phép phân tích thể tích (volumetric analysis), có thể dùng để đo khối lượng đất đào, phân tích thể tích công trình, hoặc thậm chí theo dõi sự thay đổi độ cao mặt đất do các hiện tượng tự nhiên như xói mòn hay sạt lở đất.',
      'Một trong những khía cạnh thú vị nhất của GIS 3D là khả năng hỗ trợ các môi trường nhập vai (immersive environments) như thực tế ảo (VR) và thực tế tăng cường (augmented reality – AR). Bằng cách kết hợp mô hình 3D với công nghệ VR và AR, các chuyên gia GIS có thể tương tác với dữ liệu không gian theo cách trực quan và hấp dẫn hơn. Ví dụ, kiến trúc sư và nhà quy hoạch đô thị có thể “đi dạo” ảo qua một tòa nhà hay một khu dân cư trước khi nó được xây dựng, giúp đánh giá thiết kế và công năng dễ dàng hơn. Tương tự, trong các tình huống ứng phó khẩn cấp, GIS 3D có thể cung cấp cho lực lượng ứng cứu đầu tiên (first responders) thông tin theo thời gian thực, chính xác về không gian, về bố trí công trình, địa hình và các mối nguy hiểm, giúp nâng cao nhận thức tình huống và cải thiện việc ra quyết định.',
      'Khi công nghệ GIS 3D tiếp tục phát triển, các ứng dụng của nó mở rộng sang nhiều ngành khác nhau. Từ việc giúp chính phủ hoạch định và quản lý tăng trưởng đô thị đến hỗ trợ các nỗ lực bảo tồn môi trường, GIS 3D mang lại cái nhìn toàn diện và năng động hơn về thế giới. Việc tích hợp dữ liệu thời gian thực, phân tích nâng cao và công nghệ nhập vai hứa hẹn khai mở tiềm năng còn lớn hơn nữa, biến GIS 3D thành nền tảng (cornerstone) của phân tích không gian và ra quyết định hiện đại.',
    ],
    hints: {
      'u09-p2-q1': {
        promptVi: 'GIS 3D bổ sung thêm điều gì cho GIS truyền thống?',
        tip: 'Đoạn 1, câu đầu – tìm động từ "adds". Lưu ý cụm nằm giữa hai dấu gạch ngang giải thích chiều được bổ sung; chiều thời gian hay màu sắc không được nhắc tới.',
        cue: 'which adds a third spatial dimension – height or depth – to the analysis, visualization, and interpretation of geographic data',
      },
      'u09-p2-q2': {
        promptVi: 'GIS 3D đưa thêm loại tọa độ nào để mô hình hóa địa hình và công trình?',
        tip: 'Đoạn 1, câu thứ hai – đối chiếu "traditional 2D GIS works with..." và "3D GIS incorporates...". Tọa độ (x, y) là của GIS 2D, nên phương án có chữ "Only horizontal" là bẫy.',
        cue: '3D GIS incorporates vertical (z) coordinates to model terrain, buildings, infrastructure, and other features that have an elevation or depth component',
      },
      'u09-p2-q3': {
        promptVi: 'Phân tích tầm nhìn (viewshed analysis) dùng để xác định điều gì?',
        tip: 'Đoạn 3 – quét từ khóa "viewshed". Khối lượng đất đào là nội dung của phân tích thể tích (volumetric analysis), cùng đoạn nhưng khác khái niệm.',
        cue: 'users can conduct viewshed analysis to determine which areas of a landscape are visible from a specific point',
      },
      'u09-p2-q4': {
        promptVi: 'LiDAR cung cấp dữ liệu __________ 3D có độ chính xác rất cao về bề mặt Trái Đất.',
        tip: 'Đoạn 2 – quét "LiDAR, for example". Tìm cụm danh từ đứng giữa "3D" và "data".',
        cue: 'LiDAR, for example, provides highly accurate 3D point cloud data of the Earth’s surface',
      },
      'u09-p2-q5': {
        promptVi: 'GIS 3D có thể hỗ trợ trong các tình huống ứng phó khẩn cấp như thế nào?',
        tip: 'Đoạn 4, câu cuối – tìm cụm "emergency response scenarios" và "first responders". Loại các phương án quá mức như thay con người bằng robot hay dự báo chính xác thời điểm động đất.',
        cue: '3D GIS can provide first responders with real-time, spatially accurate information about building layouts, terrain, and hazards',
      },
    },
  },

  // ───────────────────────── UNIT 10 – TERRAIN MAPPING ─────────────────────────
  'lecture-u10-p1': {
    passageVi: [
      'Công tác thành lập bản đồ địa hình (terrain mapping) và phân tích địa hình đã phát triển đáng kể qua nhiều năm. Các kỹ thuật hiện đại để thành lập bản đồ địa hình, như sử dụng ảnh vệ tinh và LiDAR, chính xác hơn nhiều so với các phương pháp cũ như đo đạc mặt đất (ground surveys). Chẳng hạn, ảnh vệ tinh cho cái nhìn toàn diện hơn về địa hình so với ảnh hàng không truyền thống. Khi so sánh mô hình số độ cao (digital elevation models – DEM) với bản đồ đường đồng mức đơn giản, DEM thể hiện cảnh quan chi tiết hơn. Độ phân giải (resolution) của DEM thường mịn hơn so với bản đồ đường đồng mức, cho phép phân tích các đặc trưng địa hình tốt hơn.',
      'Về mặt hiệu quả, phân tích địa hình dựa trên GIS hiệu quả hơn nhiều so với phân tích thủ công (manual analysis). Các công cụ GIS có thể xử lý khối lượng dữ liệu khổng lồ một cách nhanh chóng, trong khi các phương pháp thủ công tốn nhiều công sức và thời gian. Ngoài ra, bản đồ địa hình được lập bằng công nghệ hiện đại rõ ràng và dễ giải đoán hơn so với bản đồ lập bằng kỹ thuật cũ. Nếu sử dụng các công nghệ thành lập bản đồ địa hình tiên tiến, kết quả nhiều khả năng sẽ chính xác và tin cậy hơn. Nhìn chung, những tiến bộ trong thành lập bản đồ và phân tích địa hình đã giúp đạt được các kết quả chính xác và sâu sắc hơn bao giờ hết.',
    ],
    hints: {
      'u10-p1-q1': {
        promptVi: 'Những kỹ thuật hiện đại nào để thành lập bản đồ địa hình được nhắc đến trong bài?',
        tip: 'Đoạn 1, câu thứ hai – tìm cụm "Modern techniques for terrain mapping, such as". Bẫy: đo đạc mặt đất (ground surveys) được nêu là phương pháp CŨ.',
        cue: 'Modern techniques for terrain mapping, such as using satellite imagery and LiDAR, are far more accurate than older methods like ground surveys',
      },
      'u10-p1-q2': {
        promptVi: 'So với bản đồ đường đồng mức đơn giản, DEM mang lại __________.',
        tip: 'Đoạn 1 – tìm cụm "When comparing ... DEMs offer". Bài đánh giá DEM tích cực hơn, nên loại các phương án mang nghĩa kém hơn hoặc "không có thông tin độ cao".',
        cue: 'When comparing digital elevation models (DEMs) with simple contour maps, DEMs offer a more detailed representation of the landscape',
      },
      'u10-p1-q3': {
        promptVi: 'Vì sao phân tích địa hình bằng GIS hiệu quả hơn phân tích thủ công?',
        tip: 'Đoạn 2, câu thứ hai – câu giải thích ngay sau câu "In terms of efficiency". Bài không nói GIS miễn phí hay không cần dữ liệu.',
        cue: 'GIS tools can process vast amounts of data quickly, whereas manual methods are labor-intensive and time-consuming',
      },
      'u10-p1-q4': {
        promptVi: 'Các phương pháp phân tích địa hình thủ công được mô tả là __________.',
        tip: 'Đoạn 2 – tìm phần sau từ "whereas" (đối lập với GIS). Hai tính từ cần tìm mang nghĩa tiêu cực, nên loại các phương án "nhanh, rẻ, rõ ràng, tự động".',
        cue: 'whereas manual methods are labor-intensive and time-consuming',
      },
      'u10-p1-q5': {
        promptVi: 'Theo bài đọc, phát biểu nào sau đây là đúng?',
        tip: 'Đoạn 1 – đối chiếu từng phương án với các phép so sánh trong bài (ảnh vệ tinh vs ảnh hàng không, DEM vs đường đồng mức, hiện đại vs cũ). Ba phương án sai đều đảo ngược chiều so sánh.',
        cue: 'satellite imagery provides a more comprehensive view of the terrain compared to traditional aerial photographs',
      },
    },
  },

  'lecture-u10-p2': {
    passageVi: [
      'Vẽ đường đồng mức (contouring) là phương pháp phổ biến để thành lập bản đồ địa hình. Đường đồng mức nối các điểm có cùng độ cao (equal elevation), khoảng cao đều (contour interval) là khoảng cách theo phương thẳng đứng giữa các đường đồng mức, và đường đồng mức cơ sở (base contour) là đường đồng mức bắt đầu vẽ. Giả sử một DEM có các giá trị độ cao từ 743 đến 1986 mét. Nếu đặt đường đồng mức cơ sở là 800 và khoảng cao đều là 100 thì quá trình vẽ sẽ tạo ra các đường đồng mức 800, 900, 1000, v.v.',
      'Cách sắp xếp và hình dạng của các đường đồng mức phản ánh địa hình. Ví dụ, đường đồng mức dày (sát nhau) ở vùng địa hình dốc và uốn cong về phía thượng nguồn khi cắt qua dòng suối. Khi đã được đào tạo và có kinh nghiệm đọc đường đồng mức, ta có thể hình dung được địa hình – thậm chí đánh giá được độ chính xác của địa hình được mô phỏng bằng dữ liệu số.',
      'Vẽ đường đồng mức tự động (automated contouring) gồm hai bước cơ bản: (1) phát hiện đường đồng mức cắt qua một ô raster (raster cell) hoặc một tam giác, và (2) vẽ đường đồng mức đi qua ô raster hoặc tam giác đó. TIN là ví dụ tốt để minh họa việc vẽ đường đồng mức tự động vì nó có giá trị độ cao tại tất cả các nút (nodes) sinh ra từ phép tam giác hóa (triangulation). Với một đường đồng mức cho trước, từng cạnh tam giác được kiểm tra để xác định đường đồng mức có đi qua cạnh đó hay không. Nếu có, phép nội suy tuyến tính (linear interpolation) – giả định độ dốc không đổi giữa hai nút đầu cuối của cạnh – sẽ xác định vị trí của đường đồng mức trên cạnh. Sau khi tính xong tất cả các vị trí, chúng được nối với nhau để tạo thành đường đồng mức. Đường đồng mức ban đầu gồm các đoạn thẳng, có thể được làm trơn bằng cách khớp một hàm toán học như hàm spline với các điểm tạo nên đường đó.',
    ],
    hints: {
      'u10-p2-q1': {
        promptVi: 'Đường đồng mức nối những điểm nào?',
        tip: 'Đoạn 1, câu thứ hai – tìm cụm "Contour lines connect". Đường đồng mức là khái niệm về độ cao, không phải nhiệt độ hay dân số.',
        cue: 'Contour lines connect points of equal elevation',
      },
      'u10-p2-q2': {
        promptVi: 'Khoảng cao đều (contour interval) biểu thị điều gì?',
        tip: 'Đoạn 1 – tìm "the contour interval represents". Cẩn thận: "đường đồng mức đầu tiên" là định nghĩa của base contour; chú ý từ "vertical".',
        cue: 'the contour interval represents the vertical distance between contour lines',
      },
      'u10-p2-q3': {
        promptVi: 'Nếu một DEM có giá trị độ cao từ 743 đến 1986 mét, đường đồng mức cơ sở là 800 và khoảng cao đều là 100, thì sẽ tạo ra những đường đồng mức nào?',
        tip: 'Đoạn 1, câu cuối – ví dụ số liệu. Quá trình vẽ bắt đầu từ đường đồng mức cơ sở (không phải giá trị nhỏ nhất 743) và tăng dần theo khoảng cao đều.',
        cue: 'If the base contour were set at 800 and the contour interval at 100, then contouring would create the contour lines of 800, 900, 1000, and so on',
      },
      'u10-p2-q4': {
        promptVi: 'Ở vùng địa hình dốc, các đường đồng mức __________.',
        tip: 'Đoạn 2 – tìm cụm "steep terrain". Hãy nghĩ: độ dốc lớn nghĩa là độ cao thay đổi nhanh trên khoảng cách ngắn – các đường sẽ dày hay thưa?',
        cue: 'contour lines are closely spaced in steep terrain and are curved in the upstream direction along a stream',
      },
      'u10-p2-q5': {
        promptVi: 'Đường đồng mức ban đầu gồm các đoạn thẳng có thể được làm trơn bằng cách nào?',
        tip: 'Đoạn 3, câu cuối – tìm từ "smoothed". Tăng khoảng cao đều hay xóa tam giác không làm trơn đường mà thay đổi dữ liệu.',
        cue: 'The initial contour line consists of straight-line segments, which can be smoothed by fitting a mathematical function such as splines to points that make up the line',
      },
    },
  },

  'lecture-u10-p3': {
    passageVi: [
      'Chúng ta thường có thể chọn raster độ cao (elevation rasters) hoặc TIN để thành lập bản đồ và phân tích địa hình. GIS cũng có thể chuyển đổi raster sang TIN hoặc TIN sang raster. Với những lựa chọn như vậy, ta có thể đặt câu hỏi nên dùng mô hình dữ liệu (data model) nào. Câu hỏi này không có câu trả lời đơn giản. Về bản chất, raster và TIN khác nhau ở tính linh hoạt của dữ liệu (data flexibility) và hiệu quả tính toán (computational efficiency).',
      'Một trong những ưu điểm chính của Mạng tam giác không đều (Triangulated Irregular Network – TIN) là tính linh hoạt về nguồn dữ liệu đầu vào. Ta có thể xây dựng TIN từ nhiều loại dữ liệu đầu vào, bao gồm mô hình số độ cao (DEM), đường đồng mức, dữ liệu GPS, dữ liệu LiDAR và dữ liệu đo đạc (survey data). Tính linh hoạt này cho phép bổ sung các điểm độ cao vào TIN đúng tại vị trí của chúng, và đưa vào các đường đứt gãy địa hình (breaklines) – như suối, đường giao thông, đường sống núi (ridgelines) và đường bờ biển (shorelines) – để xác định những chỗ gián đoạn của bề mặt (surface discontinuities).',
      'Ngược lại, DEM hay raster độ cao khó thể hiện chính xác một dòng suối ở vùng đồi núi cùng các đặc trưng địa hình liên quan nếu bề rộng dòng suối nhỏ hơn độ phân giải của raster. Hơn nữa, raster độ cao có kích thước ô cố định (fixed cell size), làm hạn chế khả năng thích ứng của nó. Khác với TIN, ta không thể thêm điểm mẫu (sample points) mới vào raster độ cao để nâng cao độ chính xác bề mặt. Giả sử các phương pháp sản xuất là tương đương, cách duy nhất để nâng cao độ chính xác của raster là tăng độ phân giải – chẳng hạn từ 30 mét lên 10 mét. Các nhà nghiên cứu, đặc biệt là những người tập trung vào các lưu vực (watersheds) nhỏ, đã ủng hộ việc sử dụng DEM có độ phân giải 10 mét và thậm chí mịn hơn. Tuy nhiên, việc tăng độ phân giải DEM này rất tốn kém, vì đòi hỏi phải biên tập lại (recompilation) dữ liệu độ cao.',
    ],
    hints: {
      'u10-p3-q1': {
        promptVi: 'Về bản chất, raster và TIN khác nhau ở những điểm nào?',
        tip: 'Đoạn 1, câu cuối – tìm từ "Essentially" và động từ "differ in". Các phương án về màu sắc, giá cả, ngôn ngữ không xuất hiện trong bài.',
        cue: 'Essentially, rasters and TINs differ in data flexibility and computational efficiency',
      },
      'u10-p3-q2': {
        promptVi: 'Một trong những ưu điểm chính của TIN là gì?',
        tip: 'Đoạn 2, câu đầu – tìm cụm "main advantages". Bẫy: "kích thước ô cố định" là đặc điểm (hạn chế) của raster ở đoạn 3.',
        cue: 'One of the main advantages of using a Triangulated Irregular Network (TIN) is its flexibility regarding input data sources',
      },
      'u10-p3-q3': {
        promptVi: 'Đối tượng nào sau đây KHÔNG được liệt kê là đường đứt gãy địa hình (breakline)?',
        tip: 'Đoạn 2, câu cuối – danh sách nằm giữa hai dấu gạch ngang sau "breaklines". Câu hỏi NOT: đánh dấu các mục có trong danh sách, mục còn lại là đáp án.',
        cue: 'to include breaklines – such as streams, roads, ridgelines, and shorelines – to define surface discontinuities',
      },
      'u10-p3-q4': {
        promptVi: 'Giả sử các phương pháp sản xuất là tương đương, cách duy nhất để nâng cao độ chính xác của raster là __________.',
        tip: 'Đoạn 3 – tìm cụm "the only way". Bẫy: thêm điểm mẫu hay thêm breakline là ưu điểm của TIN, bài nói rõ raster KHÔNG làm được.',
        cue: 'the only way to improve a raster’s accuracy is by increasing its resolution – such as enhancing it from 30 meters to 10 meters',
      },
      'u10-p3-q5': {
        promptVi: 'Vì sao việc tăng độ phân giải DEM lại tốn kém?',
        tip: 'Đoạn 3, câu cuối – tìm từ "costly" và liên từ "as" (vì) theo sau. Bài không nhắc đến việc phóng vệ tinh mới hay in thêm đường đồng mức.',
        cue: 'this increase in DEM resolution is costly, as it necessitates the recompilation of elevation data',
      },
    },
  },
};

export default aids;
