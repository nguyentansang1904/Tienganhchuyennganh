// Bản dịch chuyên ngành + gợi ý trả lời – Ngân hàng V2, bài đọc dài.
import type { SetAid } from '../../types';

const aids: Record<string, SetAid> = {
  'long-01': {
    passageVi: [
      'Hệ thống định vị toàn cầu (Global Positioning System – GPS) là một chòm vệ tinh (constellation of satellites) gồm khoảng 24 vệ tinh bay quanh Trái Đất với chu kỳ 12 giờ, ở độ cao khoảng 20.200 km. Các vệ tinh này phát tín hiệu, từ đó có thể xác định thông tin thời gian, vị trí và vận tốc một cách chính xác. Thông tin thu được sau đó có thể kết hợp với các hệ thống khác như thiết bị liên lạc, máy tính và phần mềm để thực hiện nhiều chức năng khác nhau. Với các thiết bị đa dạng, từ máy thu (receiver) cầm tay đến các khối điện tử lắp trên giá, bất kỳ ai cũng có thể sử dụng tín hiệu GPS vào bất cứ lúc nào, ở bất cứ nơi đâu trên thế giới.',
      'Công nghệ GPS gồm ba phân đoạn: phân đoạn không gian (space segment), phân đoạn điều khiển (control segment) và phân đoạn người sử dụng (user segment), cho phép con người biết chính xác mình đang ở đâu trên bề mặt Trái Đất. Trước khi có GPS, vị trí được xác định bằng quy trình phức tạp gồm các phép đo tương đối và tuyệt đối về hướng và khoảng cách.',
      'Các ứng dụng thực tế của GPS được chia thành những nhóm lớn sau: Định vị (Location) – xác định một vị trí cơ bản; Dẫn đường (Navigation) – di chuyển từ vị trí này đến vị trí khác; Theo dõi (Tracking) – giám sát sự di chuyển của người, động vật và hàng hóa; Lập bản đồ (Mapping) – thành lập bản đồ thế giới.',
      'Một trong những ứng dụng GPS đang phát triển mạnh là dịch vụ dựa trên vị trí (Location Based Services – LBS). LBS là các dịch vụ thông tin địa lý (geoinformation services) có khả năng cung cấp thông tin gắn với vị trí dựa trên vị trí hiện tại của người dùng. LBS chủ yếu được dùng trong các dịch vụ khẩn cấp. Tuy nhiên, chúng còn được dùng để cung cấp thông tin về các tiện ích công cộng gần đó (như trạm xăng, điểm dừng xe buýt, máy ATM…), cho các dịch vụ bản đồ và dẫn đường (chẳng hạn trên phương tiện giao thông), và thậm chí để tìm vị trí bạn bè qua điện thoại di động. GAGAN (GPS Aided Geo Augmented Navigation, hay GPS and Geo Augmented Navigation system) là dự án triển khai một hệ thống tăng cường dựa trên vệ tinh (Satellite Based Augmentation System – SBAS) cấp khu vực do Chính phủ Ấn Độ lên kế hoạch. Dự án do Cơ quan Quản lý Cảng hàng không Ấn Độ thực hiện với sự hỗ trợ về công nghệ và không gian của Tổ chức Nghiên cứu Vũ trụ Ấn Độ (ISRO). Mục tiêu của dự án là cung cấp hệ thống dẫn đường cho mọi giai đoạn bay trong vùng trời Ấn Độ và khu vực lân cận.',
    ],
    hints: {
      'long-01-q1': {
        promptVi: 'GPS là gì?',
        tip: 'Xem câu đầu Đoạn 1, tìm cụm “constellation of about …”. Các phương án chỉ khác nhau ở con số – so khớp đúng số vệ tinh.',
        cue: 'Global Positioning System (GPS) is a constellation of about 24 satellites',
      },
      'long-01-q2': {
        promptVi: 'Công nghệ GPS KHÔNG bao gồm phân đoạn nào?',
        tip: 'Đoạn 2 liệt kê các phân đoạn (segments) của GPS. Câu hỏi có “NOT”: loại các phân đoạn có xuất hiện trong bài, phương án còn lại là đáp án.',
        cue: 'GPS technology consisting of space, control and user segments',
      },
      'long-01-q3': {
        promptVi: 'Ứng dụng của GPS là gì?',
        tip: 'Đoạn 3 liệt kê 4 nhóm ứng dụng: Location, Navigation, Tracking, Mapping. Chọn phương án trùng với một trong các nhóm này.',
        cue: 'Navigation: getting from one location to another',
      },
      'long-01-q4': {
        promptVi: 'Điều nào KHÔNG đúng về LBS?',
        tip: 'Đọc Đoạn 4, chú ý từ “primarily” (chủ yếu) và “However, these are also used…”. Bẫy “only” (chỉ) – đối chiếu xem LBS có được dùng cho mục đích khác không.',
        cue: 'LBS are primarily used in emergency services. However, these are also used to provide information on nearby public resources',
      },
      'long-01-q5': {
        promptVi: 'GAGAN là gì?',
        tip: 'Tìm từ khóa “GAGAN” ở cuối Đoạn 4. Các phương án chỉ khác nhau ở tên chính phủ – xác định quốc gia nào triển khai.',
        cue: 'is a planned implementation of a regional Satellite Based Augmentation System (SBAS) by the Indian government',
      },
    },
  },
  'long-02': {
    passageVi: [
      'Hệ tọa độ địa lý (geographic coordinate system) là hệ quy chiếu dùng để xác định vị trí các đối tượng không gian trên bề mặt Trái Đất. Hệ tọa độ địa lý được xác định bởi kinh độ (longitude) và vĩ độ (latitude). Cả kinh độ và vĩ độ đều là đại lượng góc: kinh độ đo góc về phía đông hoặc phía tây tính từ kinh tuyến gốc (prime meridian), còn vĩ độ đo góc về phía bắc hoặc phía nam tính từ mặt phẳng xích đạo.',
      'Kinh tuyến (meridian) là những đường có cùng kinh độ. Kinh tuyến gốc đi qua Greenwich (Anh) và có giá trị 0°. Lấy kinh tuyến gốc làm chuẩn, ta có thể đo kinh độ của một điểm trên bề mặt Trái Đất từ 0° đến 180° về phía đông hoặc phía tây kinh tuyến gốc. Vì vậy, kinh tuyến được dùng để xác định vị trí theo hướng Đông – Tây. Vĩ tuyến (parallel) là những đường có cùng vĩ độ. Lấy xích đạo làm vĩ độ 0°, ta có thể đo vĩ độ của một điểm từ 0° đến 90° về phía bắc hoặc phía nam xích đạo. Vì vậy, vĩ tuyến được dùng để xác định vị trí theo hướng Bắc – Nam. Một điểm có tọa độ (120° W, 60° N) nghĩa là điểm đó nằm cách kinh tuyến gốc 120° về phía tây và cách xích đạo 60° về phía bắc.',
      'Kinh tuyến gốc và xích đạo là các đường cơ sở của hệ tọa độ địa lý. Do đó, cách ký hiệu tọa độ địa lý tương tự như tọa độ phẳng: giá trị kinh độ tương ứng với giá trị x, còn giá trị vĩ độ tương ứng với giá trị y. Và cũng như với tọa độ x, y, trong GIS người ta quy ước nhập giá trị kinh độ và vĩ độ kèm dấu dương hoặc âm. Kinh độ mang giá trị dương ở bán cầu Đông và âm ở bán cầu Tây. Vĩ độ mang giá trị dương nếu ở phía bắc xích đạo và âm nếu ở phía nam xích đạo.',
      'Các đại lượng góc kinh độ và vĩ độ có thể được biểu diễn bằng độ-phút-giây (degrees-minutes-seconds – DMS), độ thập phân (decimal degrees – DD) hoặc radian (rad). Vì 1 độ bằng 60 phút và 1 phút bằng 60 giây, ta có thể chuyển đổi qua lại giữa DMS và DD. Ví dụ, vĩ độ 45°52\'30" tương đương 45,875° (45 + 52/60 + 30/3600). Radian thường được dùng trong các chương trình máy tính. Một radian bằng 57,2958°, và một độ bằng 0,01745 rad.',
    ],
    hints: {
      'long-02-q1': {
        promptVi: 'Hệ tọa độ địa lý là gì?',
        tip: 'Xem câu đầu Đoạn 1. Các phương án chỉ khác nhau ở thiên thể – chú ý cụm “on the … surface”.',
        cue: 'The geographic coordinate system is the reference system for locating spatial features on the Earth’s surface.',
      },
      'long-02-q2': {
        promptVi: 'Kinh tuyến là gì?',
        tip: 'Đoạn 2, tìm “Meridians are …”. Đừng nhầm với “Parallels are …” (vĩ tuyến) ở cùng đoạn.',
        cue: 'Meridians are lines of equal longitude.',
      },
      'long-02-q3': {
        promptVi: 'Kinh tuyến gốc đi qua đâu?',
        tip: 'Đoạn 2, tìm cụm “prime meridian passes through”.',
        cue: 'The prime meridian passes through Greenwich, England, and has the reading of 0°.',
      },
      'long-02-q4': {
        promptVi: 'Cho một vị trí có tọa độ (120° W, 60° N). Hãy giải thích ý nghĩa của tọa độ này.',
        tip: 'Câu cuối Đoạn 2 giải thích chính tọa độ này. Nhớ: kinh độ (W/E) đo từ kinh tuyến gốc, vĩ độ (N/S) đo từ xích đạo – loại các phương án đảo hướng hoặc đảo mốc.',
        cue: 'A point location denoted by (120° W, 60° N) means that it is 120° west of the prime meridian and 60° north of the equator.',
      },
      'long-02-q5': {
        promptVi: 'Các đại lượng góc kinh độ và vĩ độ có thể được biểu diễn bằng những đơn vị nào?',
        tip: 'Câu đầu Đoạn 4 liệt kê các cách biểu diễn. Cảnh giác các phương án có “Only” – đếm xem bài nêu bao nhiêu đơn vị.',
        cue: 'may be expressed in degrees-minutes-seconds (DMS), decimal degrees (DD), or radians (rad)',
      },
    },
  },
  'long-03': {
    passageVi: [
      'Hệ thống thông tin địa lý (Geographic Information System – GIS) tích hợp phần cứng, phần mềm và dữ liệu để thu thập, quản lý, phân tích và hiển thị mọi dạng thông tin có tham chiếu địa lý. GIS được định nghĩa dựa trên các khía cạnh khác nhau của nó, tức là công cụ, tổ chức và cơ sở dữ liệu không gian (spatial database).',
      'GIS cho phép chúng ta xem, hiểu, đặt câu hỏi, diễn giải và trực quan hóa dữ liệu theo nhiều cách, qua đó làm bộc lộ các mối quan hệ, quy luật và xu hướng dưới dạng bản đồ, quả địa cầu, báo cáo và biểu đồ. GIS giúp bạn trả lời câu hỏi và giải quyết vấn đề bằng cách nhìn nhận dữ liệu theo cách dễ hiểu nhanh và dễ chia sẻ. Các thành phần của GIS gồm: hệ thống máy tính, phần mềm, dữ liệu không gian (spatial data), quy trình quản lý và phân tích dữ liệu, và con người vận hành GIS. Dữ liệu là thành phần chủ yếu của GIS. Nhờ những tiến bộ gần đây của công nghệ viễn thám (remote sensing) và GPS, khối lượng lớn dữ liệu có độ phân giải (resolution) cao đã sẵn có rộng rãi với chi phí hợp lý. Dữ liệu viễn thám và dữ liệu GPS được dùng làm đầu vào cho GIS. Các thành phần phần cứng và phần mềm máy tính cần thiết cho việc nhập, lưu trữ, xử lý, phân tích dữ liệu và tạo ra sản phẩm đầu ra. GIS sẽ vô dụng nếu con người và các tổ chức nơi họ làm việc không được định hướng đúng đắn về GIS.',
      'Cuối cùng, thông tin tạo ra trong GIS được truyền đạt qua mạng. Theo truyền thống, GIS được dùng như một công cụ tạo ra các sản phẩm hỗ trợ quá trình ra quyết định trong quy hoạch đô thị, quản lý tài nguyên thiên nhiên, đánh giá và quản lý thiên tai, quản lý môi trường và nhiều lĩnh vực khác. Gần đây, GIS còn được dùng cho lập kế hoạch ứng phó khẩn cấp, phân tích hậu cần và giao thông vận tải, phân tích tội phạm, quy hoạch kinh doanh và dịch vụ, dịch vụ chính phủ và công cộng, phân tích trình tự gen trên DNA, v.v. Internet cũng được khai thác để phổ biến thông tin địa lý tới công chúng, từ đó hình thành một dạng GIS chuyên biệt mới thường được gọi là Web GIS.',
    ],
    hints: {
      'long-03-q1': {
        promptVi: 'GIS tích hợp những gì?',
        tip: 'Câu đầu Đoạn 1, tìm động từ “integrates”. Chọn phương án liệt kê ĐỦ các yếu tố được nêu.',
        cue: 'Geographic Information System (GIS) integrates hardware, software, and data',
      },
      'long-03-q2': {
        promptVi: 'Đâu KHÔNG phải là thành phần của GIS?',
        tip: 'Đoạn 2, tìm “The components of GIS include”. Câu hỏi có “NOT”: loại các thành phần có trong danh sách.',
        cue: 'The components of GIS include: the computer systems, the software, spatial data, data management and analysis procedures, and the people to operate the GIS.',
      },
      'long-03-q3': {
        promptVi: 'Thành phần chủ yếu của GIS là gì?',
        tip: 'Đoạn 2, quét cụm “major component”.',
        cue: 'Data forms the major component of GIS.',
      },
      'long-03-q4': {
        promptVi: 'Thông tin tạo ra trong GIS được truyền đạt bằng cách nào?',
        tip: 'Câu đầu Đoạn 3, tìm từ “communicated through”.',
        cue: 'the information generated in GIS is communicated through network',
      },
      'long-03-q5': {
        promptVi: 'Điều nào KHÔNG đúng về GIS?',
        tip: 'Ba phương án được chép gần nguyên văn từ Đoạn 1–3; Đoạn 3 liệt kê rất nhiều ứng dụng của GIS. Tìm phương án mâu thuẫn với bài.',
        cue: 'GIS has been traditionally used as a tool for generating outputs helping in decision making process',
      },
    },
  },
  'long-05': {
    passageVi: [
      'Viễn thám (remote sensing) là việc thu thập dữ liệu về một đối tượng từ xa. Các nhà khoa học dùng kỹ thuật viễn thám để giám sát hoặc đo đạc các hiện tượng trong thạch quyển, sinh quyển, thủy quyển và khí quyển của Trái Đất. Con người và nhiều loài động vật khác thực hiện việc này nhờ mắt, khứu giác hoặc thính giác. Viễn thám thường được thực hiện với sự trợ giúp của một thiết bị cơ học gọi là bộ cảm biến viễn thám (remote sensor). Thiết bị này đã cải thiện đáng kể khả năng thu nhận và ghi lại thông tin về đối tượng mà không cần tiếp xúc vật lý với chúng. Thông thường, các bộ cảm biến được đặt cách xa đối tượng quan tâm nhờ trực thăng, máy bay và vệ tinh. Phần lớn các thiết bị viễn thám ghi nhận thông tin về đối tượng bằng cách đo năng lượng điện từ truyền đi từ các bề mặt phản xạ và bức xạ của đối tượng.',
      'Các bộ cảm biến viễn thám ghi lại lượng bức xạ khác nhau được phản xạ hoặc phát xạ từ các đối tượng khác nhau trên bề mặt Trái Đất và tái tạo chúng dưới dạng ảnh. Viễn thám cung cấp cái nhìn tổng quan (synoptic view) về bề mặt Trái Đất nhờ ghi lại sự tương tác giữa các đối tượng bề mặt Trái Đất với bức xạ điện từ. Những tương tác này được lưu trong ảnh viễn thám dưới dạng thông tin số. Khi dữ liệu viễn thám được tạo ra nhờ năng lượng Mặt Trời thì gọi là viễn thám bị động (passive remote sensing). Ở loại còn lại, tức viễn thám chủ động (active remote sensing), các bộ cảm biến như radar tự phát bức xạ và thu tín hiệu phản hồi trở lại từ các đối tượng trên bề mặt Trái Đất. Dựa trên các yếu tố như vùng phổ điện từ được sử dụng và số lượng kênh phổ (band), bộ cảm biến thường được chia thành hai loại: quang học và siêu cao tần (vi ba):',
      '• Bộ cảm biến quang học (optical sensors): hoạt động trong vùng phổ điện từ từ 0,3 đến 15 μm. • Bộ cảm biến siêu cao tần (microwave sensors): hoạt động trong vùng sóng siêu cao tần (vi ba) của phổ điện từ (electromagnetic spectrum – EMS). Viễn thám quang học được chia tiếp thành viễn thám toàn sắc (panchromatic), viễn thám đa phổ (multispectral), viễn thám siêu phổ (superspectral), viễn thám cao phổ (hyperspectral) và viễn thám nhiệt (thermal).',
    ],
    hints: {
      'long-05-q1': {
        promptVi: 'Viễn thám là gì?',
        tip: 'Câu đầu Đoạn 1. Chú ý cụm chỉ khoảng cách “from a distance” để loại các phương án “everywhere” hay “very short distance”.',
        cue: 'Remote sensing is the collection of data about an object from a distance.',
      },
      'long-05-q2': {
        promptVi: 'Các nhà khoa học dùng kỹ thuật viễn thám để làm gì?',
        tip: 'Đoạn 1, câu thứ hai, tìm “Scientists use the technique of remote sensing to …”. Các phương án sai mô tả chức năng của bản đồ, GIS hoặc LBS.',
        cue: 'Scientists use the technique of remote sensing to monitor or measure phenomena found in the Earth’s lithosphere, biosphere, hydrosphere, and atmosphere.',
      },
      'long-05-q3': {
        promptVi: 'Điều nào KHÔNG đúng về bộ cảm biến viễn thám?',
        tip: 'Đoạn 1 nói về vị trí đặt sensor (quét “positioned”). Câu hỏi có “NOT”: tìm phương án trái nghĩa với bài (near ↔ away from).',
        cue: 'these sensors are positioned away from the object of interest by using helicopters, planes, and satellites',
      },
      'long-05-q4': {
        promptVi: 'Bộ cảm biến quang học hoạt động trong vùng phổ nào?',
        tip: 'Đoạn 3, mục “Optical sensors”. Các phương án chỉ khác ở con số – so khớp cả hai đầu khoảng bước sóng.',
        cue: 'Optical sensors: These operate in the region between 0.3 and 15 μm of the electromagnetic spectrum.',
      },
      'long-05-q5': {
        promptVi: 'Bộ cảm biến siêu cao tần hoạt động trong vùng phổ nào?',
        tip: 'Đoạn 3, mục “Microwave sensors”, tìm “operate in the … region”.',
        cue: 'Microwave sensors: These operate in the microwave region of the electromagnetic spectrum (EMS).',
      },
    },
  },
  'long-06': {
    passageVi: [
      'Trong bản đồ Web (Web mapping), máy chủ cung cấp bản đồ và hình ảnh thông qua trình duyệt (ví dụ trình duyệt bản đồ), và máy khách truy cập chúng để hiển thị dữ liệu, truy vấn dữ liệu và thành lập bản đồ. Năm 1996, MapQuest cung cấp dịch vụ bản đồ trực tuyến đầu tiên, bao gồm đối sánh địa chỉ (address matching) và lập kế hoạch hành trình với kết quả là bản đồ. Các dịch vụ bản đồ khác nhanh chóng được thiết lập bởi Cục Khảo sát Địa chất Hoa Kỳ (USGS) năm 1997 và Cục Điều tra Dân số Hoa Kỳ năm 2001. Sau đó, năm 2004, NOAA giới thiệu World Wind – một chương trình miễn phí, mã nguồn mở cho phép người dùng chồng xếp ảnh vệ tinh, ảnh hàng không, bản đồ địa hình và dữ liệu GIS lên mô hình 3 chiều của Trái Đất.',
      'Mặc dù bản đồ Web đã trở nên phổ biến vào đầu những năm 2000, phải đến năm 2005, khi Google ra mắt Google Maps và Google Earth, bản đồ Web mới thực sự được đông đảo công chúng ưa chuộng. Google Maps cho phép người dùng tìm kiếm một địa chỉ hoặc một doanh nghiệp và nhận chỉ dẫn đường đi tới đó. Google Earth hiển thị bản đồ 3 chiều của bề mặt Trái Đất khi người dùng phóng to từ không gian xuống tận mức đường phố (Butler 2006). Từ năm 2005, Google liên tục bổ sung các tính năng mới như chế độ xem phố (street views), nhà 3D và Google Trips cho Google Maps và Google Earth. Google cũng đã mua lại Skybox Imaging (đổi tên thành Terra Bella năm 2016) để có nguồn ảnh cập nhật của riêng mình. Thành công của Google Maps đã kéo theo các dịch vụ tương tự từ những công ty khác, gồm Bing Maps (trước đây là Microsoft Virtual Earth), Yahoo! Maps, Apple Maps và HERE (do Audi, BMW và Daimler đồng sở hữu).',
      'Sự phổ biến của bản đồ Web đã phá bỏ các rào cản đối với việc công chúng sử dụng dữ liệu và công nghệ không gian địa lý (geospatial), từ đó dẫn tới những bước phát triển khác như bản đồ kết hợp (mashup mapping), bản đồ Web cộng tác, thông tin địa lý tình nguyện (volunteered geographic information) và khai thác dữ liệu địa – xã hội (geosocial data).',
    ],
    hints: {
      'long-06-q1': {
        promptVi: 'Trong bản đồ Web, máy chủ cung cấp bản đồ và hình ảnh bằng cách nào?',
        tip: 'Câu đầu Đoạn 1, tìm cụm “provides maps and images through …”.',
        cue: 'the server provides maps and images through a browser',
      },
      'long-06-q2': {
        promptVi: 'Cục Điều tra Dân số Hoa Kỳ thiết lập các dịch vụ bản đồ khác vào năm nào?',
        tip: 'Đoạn 1 có nhiều mốc năm (1996, 1997, 2001, 2004). Tìm năm đi kèm “U.S. Census Bureau”, đừng nhầm với USGS.',
        cue: 'Other mapping services were quickly set up by the USGS in 1997 and the U.S. Census Bureau in 2001.',
      },
      'long-06-q3': {
        promptVi: 'Điều nào KHÔNG đúng về World Wind?',
        tip: 'Cuối Đoạn 1, tìm “World Wind”. Chú ý hai tính từ mô tả chương trình – phương án nào trái nghĩa với chúng là đáp án.',
        cue: 'NOAA introduced World Wind, a free, open-source program that allows users to overlay satellite imagery',
      },
      'long-06-q4': {
        promptVi: 'Bản đồ Web trở nên phổ biến với công chúng vào năm nào?',
        tip: 'Đoạn 2, câu đầu, cấu trúc “it was not until …, that …” (mãi đến … mới …). Phân biệt với “early 2000s”.',
        cue: 'it was not until 2005, when Google introduced Google Maps and Google Earth, that Web mapping became popular with the general public',
      },
      'long-06-q5': {
        promptVi: 'Dịch vụ bản đồ nào KHÔNG được nhắc đến trong bài?',
        tip: 'Câu cuối Đoạn 2 liệt kê các dịch vụ tương tự Google Maps. Đánh dấu từng tên có trong bài; tên không xuất hiện là đáp án.',
        cue: 'including Bing Maps (formerly Microsoft Virtual Earth), Yahoo! Maps, Apple Maps, and HERE',
      },
    },
  },
  'long-07': {
    passageVi: [
      'Khi bàn về các hệ quy chiếu, cần phân biệt ba khái niệm: hệ tọa độ (coordinate system), hệ quy chiếu (reference system) và khung quy chiếu (reference frame). Hệ tọa độ là thành phần toán học trung tâm của mọi hệ quy chiếu trắc địa. Việc chọn một hệ tọa độ ba chiều đòi hỏi phải xác định gốc tọa độ (ba yếu tố), hướng của các trục (ba yếu tố) và tỷ lệ. Trên thực tế, để thuận tiện người ta thường chọn các vectơ cơ sở trực chuẩn và cùng một tỷ lệ trên cả ba trục.',
      'Hệ quy chiếu bao gồm hệ tọa độ đã được chọn và thêm một tập hợp các hằng số, mô hình và tham số cần thiết để đạt được một mức độ tổng quát hóa hay lý tưởng hóa nhất định. Tập hợp bổ sung này có thể cần thiết, chẳng hạn, để xử lý chuyển động của các mảng kiến tạo, thủy triều và phản ứng của Trái Đất đối với thủy triều; nó cũng có thể xác định các hằng số của elipxoit quy chiếu (reference ellipsoid) hoặc các tham số của trường trọng lực quy chiếu. Vì định vị và dẫn đường ngày nay là các hoạt động mang tính toàn cầu, việc sử dụng cùng một bộ định nghĩa ở mọi nơi là rất quan trọng. Do đó, cần có các quy ước được quốc tế thừa nhận. Tổ chức Dịch vụ Quay Trái Đất Quốc tế (IERS) – dịch vụ chung của Hiệp hội Trắc địa Quốc tế (IAG) và Liên đoàn Thiên văn Quốc tế (IAU) – soạn thảo định nghĩa của các hệ quy chiếu quy ước (conventional reference systems) và cách triển khai chúng (McCarthy, 1996). Hệ quy chiếu thiên cầu quốc tế quy ước (ICRS) được IAG và IAU thông qua, còn hệ quy chiếu Trái Đất quy ước (CTRS) được IAG thông qua.',
      'Cuối cùng, khung quy chiếu chứa mọi yếu tố cần thiết để hiện thực hóa (materialization) một hệ quy chiếu trong thế giới thực. Đối với khung cố định trong không gian hay khung thiên cầu, về bản chất đó là một danh mục (catalogue) các thiên thể đã được chọn như sao hoặc chuẩn tinh (quasar); đối với khung Trái Đất, đó là danh mục tọa độ của các điểm trên mặt đất (trạm, đài quan sát) cùng với vận tốc của chúng. Các danh mục được chọn sao cho nhất quán với các quy ước của hệ quy chiếu tương ứng. Như đã nói, hợp lý khi đưa ra một phân cấp gồm ba mức hệ quy chiếu: hệ cố định trong không gian, hệ gắn với Trái Đất và hệ địa phương hay hệ chân trời.',
    ],
    hints: {
      'long-07-q1': {
        promptVi: 'Định nghĩa của hệ tọa độ là gì?',
        tip: 'Đoạn 1, tìm câu bắt đầu bằng “Coordinate systems are …”. Mẫu trả lời: “Coordinate systems are the central … of any geodetic reference system.”',
        cue: 'Coordinate systems are the central mathematical element of any geodetic reference system.',
      },
      'long-07-q2': {
        promptVi: 'Khi chọn một hệ tọa độ ba chiều cần những gì?',
        tip: 'Đoạn 1, quét cụm “in three dimensions requires”. Liệt kê đủ 3 yếu tố. Mẫu trả lời: “The definition of its origin …, the orientation of … and the …”',
        cue: 'The choice of a coordinate system in three dimensions requires the definition of its origin (three elements), the orientation of the axes (three elements), and the scale.',
      },
      'long-07-q3': {
        promptVi: 'Từ “that” trong đoạn thứ hai thay thế cho cụm nào?',
        tip: 'Đoạn 2, câu đầu: “that” là đại từ quan hệ, đứng ngay sau danh từ mà nó thay thế (chú ý động từ số nhiều “are required”). Mẫu trả lời: “A set of …”',
        cue: 'a set of constants, models and parameters, that are required in order to achieve a certain degree of generality or idealisation',
      },
      'long-07-q4': {
        promptVi: 'Vì sao cần có các quy ước được quốc tế thừa nhận?',
        tip: 'Đoạn 2, tìm “Since …” ngay trước câu “Thus, internationally adopted conventions are necessary.” Mẫu trả lời: “Because positioning and navigation are …, so the same set of definitions …”',
        cue: 'Since positioning and navigation are global activities, nowadays, it is important that the same set of definitions is used everywhere.',
      },
      'long-07-q5': {
        promptVi: 'Các danh mục được chọn như thế nào?',
        tip: 'Đoạn 3, quét cụm “The catalogues are chosen”. Mẫu trả lời: “The catalogues are chosen to be consistent with …”',
        cue: 'The catalogues are chosen to be consistent with the conventions of the corresponding reference system.',
      },
    },
  },
  'long-08': {
    passageVi: [
      'Chúng (các hệ quy chiếu cố định trong không gian) là một dạng xấp xỉ của hệ quán tính. Mục đích của chúng gồm hai mặt. Các thiên thể như sao hoặc chuẩn tinh (quasar) có vị trí cố định trên thiên cầu. Sau khi hiệu chỉnh chuyển động riêng (proper motion), hướng tới chúng có thể được biểu diễn bằng hai tọa độ (cố định) (phần động học của một CRS).',
      'Định nghĩa hệ tọa độ: Gốc tọa độ được chọn là khối tâm (barycentre) của hệ Mặt Trời hoặc tâm khối lượng của Trái Đất. Trong phần tiếp theo, ta chỉ xét định nghĩa địa tâm. Lựa chọn này kéo theo việc bộ ba trục tọa độ có gia tốc. Gia tốc của nó chủ yếu do lực hấp dẫn của Mặt Trời và Mặt Trăng tác động lên Trái Đất. Hệ này không thực sự là hệ quán tính. Các vectơ cơ sở được ký hiệu là eᵢ, i = 1,2,3 (“i” là viết tắt của inertial – quán tính), trong đó e₁ và e₂ xác định mặt phẳng {x, y}, còn e₃ xác định trục z. Mặt phẳng {x, y} của một CRS có thể được chọn trùng với mặt phẳng hoàng đạo (ecliptic), tức mặt phẳng quỹ đạo (orbit) của Trái Đất quanh Mặt Trời, hoặc trùng với mặt phẳng xích đạo của Trái Đất. Ở đây ta dùng định nghĩa thứ hai. Trục x, tức vectơ cơ sở e₁, hướng về điểm xuân phân (vernal equinox). Đó là giao tuyến giữa mặt phẳng hoàng đạo và mặt phẳng xích đạo.',
      'Trục z, tức vectơ cơ sở e₃, hướng theo phương của trục quay trung bình của Trái Đất. Trục y hoàn thiện hệ tọa độ thuận (tay phải). Trong hệ eᵢ, hướng tới bất kỳ thiên thể/sự kiện nào được biểu diễn bằng hai góc: xích kinh α (right ascension – góc nằm trong mặt phẳng xích đạo, tính từ e₁) và xích vĩ δ (declination – góc cao tính từ mặt phẳng xích đạo).',
      'Trước đây, việc hiện thực hóa một CRS chỉ được thực hiện bằng các phương pháp thiên văn. Những năm gần đây, kỹ thuật giao thoa cạnh đáy rất dài (very long baseline interferometry – VLBI) và vệ tinh HIPPARCOS của ESA đã cung cấp một bộ thông tin danh mục hoàn toàn mới, chưa từng có về số lượng thiên thể, độ chính xác (accuracy) vị trí và tính nhất quán nội tại.',
    ],
    hints: {
      'long-08-q1': {
        promptVi: 'Mô tả ngắn gọn về hệ quy chiếu thiên cầu là gì?',
        tip: 'Câu đầu tiên của Đoạn 1 (“They” = CRS). Mẫu trả lời: “An approximation of …”',
        cue: 'They are an approximation of an inertial system.',
      },
      'long-08-q2': {
        promptVi: 'Có bao nhiêu cách chọn mặt phẳng {x, y} của một CRS?',
        tip: 'Đoạn 2, tìm “The {x, y}-plane of a CRS could either be chosen …”. Cấu trúc “either … or …” cho biết số lựa chọn. Mẫu trả lời: “Two: the plane of … or the …”',
        cue: 'could either be chosen to coincide with the plane of the ecliptic, i.e. the orbit plane of the earth about the sun, or with the equator plane of the earth',
      },
      'long-08-q3': {
        promptVi: 'Gốc tọa độ của CRS nằm ở đâu?',
        tip: 'Câu đầu Đoạn 2, tìm “As origin either …”. Nêu cả hai khả năng. Mẫu trả lời: “At the barycentre of … or the mass centre of …”',
        cue: 'As origin either the barycentre of the solar system is chosen or the mass centre of the earth.',
      },
      'long-08-q4': {
        promptVi: 'Mục đích chính của VLBI là gì?',
        tip: 'Đoạn 4, tìm “VLBI” và động từ “provided”; liên hệ với câu trước về “realization of a CRS”. Mẫu trả lời: “It provides a new set of … for the realization of a CRS.”',
        cue: 'In recent years very long baseline interferometry (VLBI) and the ESA satellite HIPPARCOS provided a completely new set of catalogue information',
      },
      'long-08-q5': {
        promptVi: 'Vectơ cơ sở thứ ba hướng về đâu?',
        tip: 'Vectơ cơ sở thứ ba là e₃ (trục z). Xem câu đầu Đoạn 3, tìm “points into the direction of”. Mẫu trả lời: “The direction of the mean …”',
        cue: 'The z-axis, base vector e₃, points into the direction of the mean rotation axis of the earth.',
      },
    },
  },
  'long-09': {
    passageVi: [
      'Chúng (các hệ quy chiếu gắn với Trái Đất) dùng để mô tả vị trí của các điểm trên bề mặt Trái Đất hoặc, trong trường hợp dẫn đường, mô tả chuyển động của phương tiện trên hoặc gần bề mặt Trái Đất. Mặt khác, điều đó cũng có nghĩa là một hệ như vậy có thể cung cấp một khung cho việc giám sát địa vật lý toàn cầu và do đó đóng vai trò nổi bật trong các nghiên cứu về hệ thống Trái Đất.',
      'Định nghĩa hệ tọa độ: Gốc của hệ tọa độ là địa tâm (geocentre). Địa tâm ở đây được định nghĩa là tâm khối lượng của Trái Đất, bao gồm cả đại dương và khí quyển. Các vectơ cơ sở được ký hiệu là eₑ, e = 1,2,3 (“e” là viết tắt của earth-fixed – gắn với Trái Đất). Tương tự, các vectơ cơ sở e₁ và e₂ xác định mặt phẳng {x, y}, e₃ xác định trục z. Mặt phẳng {x, y} trùng với một mặt phẳng xích đạo quy ước của Trái Đất. Theo định nghĩa, vectơ cơ sở e₁ nằm trong mặt phẳng kinh tuyến Greenwich. Vectơ cơ sở e₃ ứng với vị trí trung bình của trục quay Trái Đất trong giai đoạn 1900–1905. Cực Trái Đất này được gọi là cực Trái Đất quy ước (conventional terrestrial pole – CTP) hay cực quy chiếu IERS (IRP). Cuối cùng, e₂ hoàn thiện hệ tọa độ thuận. Sự biến đổi theo thời gian của hệ sẽ không làm thay đổi hướng của nó so với vỏ Trái Đất, tức là hệ sẽ không có chuyển động quay toàn cầu dư so với vỏ Trái Đất (McCarthy, 1996). Đi kèm bộ ba trục tọa độ là một elipxoit (ellipsoid) Trái Đất trung bình có bán trục lớn a = 6 378 137,0 m và độ dẹt f = 1/298,257 222 101. Elipxoit này cho phép dễ dàng chuyển đổi tọa độ Descartes (vuông góc không gian) sang tọa độ địa lý.',
      'Việc hiện thực hóa Hệ quy chiếu Trái Đất quốc tế (ITRS) được gọi là Khung quy chiếu Trái Đất quốc tế (ITRF). Khung này gồm một tập hợp tọa độ Descartes và vận tốc của các trạm trên phạm vi toàn cầu đã được thừa nhận. Gần như hằng năm, một ITRF mới lại được xây dựng dựa trên các số liệu quan trắc mới nhất và được ký hiệu là ITRF.yy, trong đó các chữ số (yy) sau ký hiệu ITRF chỉ năm cuối cùng có số liệu được dùng để hiện thực hóa khung. Hiện nay phiên bản năm 2000, tức ITRF.00, đang được chuẩn bị.',
    ],
    hints: {
      'long-09-q1': {
        promptVi: 'Mục đích chính của TRS là gì?',
        tip: 'Câu đầu Đoạn 1 (“They” = TRS), tìm động từ “serve”. Mẫu trả lời: “It describes the position of points on … (or the motion of a vehicle …).”',
        cue: 'They serve the description of the position of points on the earth’s surface',
      },
      'long-09-q2': {
        promptVi: 'Vì sao TRS đóng vai trò quan trọng trong các nghiên cứu về hệ thống Trái Đất?',
        tip: 'Đoạn 1, câu thứ hai: tìm “earth system studies” rồi đọc ngược lên phần nguyên nhân trước “consequently”. Mẫu trả lời: “Because it can provide a framework for …”',
        cue: 'such a system can provide a framework for global geophysical monitoring and consequently play a prominent role in earth system studies',
      },
      'long-09-q3': {
        promptVi: 'Cực Trái Đất quy ước là gì?',
        tip: 'Đoạn 2, câu về e₃ ngay trước câu “This terrestrial pole is denoted conventional terrestrial pole (CTP)”. Mẫu trả lời: “The mean position of … during 1900 to 1905.”',
        cue: 'The base vector e₃ corresponds to the mean position during 1900 to 1905 of the rotation axis of the earth.',
      },
      'long-09-q4': {
        promptVi: 'ITRF được xây dựng với tần suất như thế nào?',
        tip: 'Đoạn 3, quét “a new ITRF is produced”. Mẫu trả lời: “Almost …”',
        cue: 'Almost annually a new ITRF is produced, based upon newest observations',
      },
      'long-09-q5': {
        promptVi: 'Vectơ cơ sở e₃ hướng về đâu?',
        tip: 'Đoạn 2: câu về e₃ và câu tiếp theo đặt tên cho cực đó. Mẫu trả lời: “The conventional … (CTP).”',
        cue: 'This terrestrial pole is denoted conventional terrestrial pole (CTP) or IERS reference pole (IRP).',
      },
    },
  },
  'long-10': {
    passageVi: [
      'Hệ tọa độ phẳng (projected coordinate system – hệ tọa độ chiếu) được định nghĩa trên một mặt phẳng hai chiều. Khác với hệ tọa độ địa lý, hệ tọa độ phẳng có chiều dài, góc và diện tích không đổi trên toàn bộ hai chiều. Hệ tọa độ phẳng luôn dựa trên một hệ tọa độ địa lý, mà hệ này lại dựa trên một mặt cầu hoặc phỏng cầu (spheroid).',
      'Trong hệ tọa độ phẳng, vị trí được xác định bằng tọa độ x, y trên một lưới ô vuông, với gốc tọa độ ở tâm lưới. Mỗi vị trí có hai giá trị quy chiếu nó về vị trí trung tâm đó: một giá trị chỉ vị trí theo phương ngang, giá trị kia chỉ vị trí theo phương đứng. Hai giá trị này gọi là tọa độ x và tọa độ y. Theo cách ký hiệu này, tọa độ tại gốc là x = 0 và y = 0.',
      'Trên mạng lưới các đường ngang và đường dọc cách đều nhau, đường ngang ở chính giữa gọi là trục x, còn đường dọc ở chính giữa gọi là trục y. Đơn vị đo nhất quán và cách đều trên toàn bộ phạm vi của x và y. Các đường ngang phía trên gốc và các đường dọc bên phải gốc có giá trị dương; các đường phía dưới hoặc bên trái gốc có giá trị âm. Bốn góc phần tư biểu thị bốn tổ hợp dấu dương – âm có thể có của tọa độ x và y.',
      'Không thể trải phẳng một mặt phỏng cầu lên mặt phẳng, cũng như không thể ép phẳng một miếng vỏ cam – nó sẽ bị rách. Việc biểu diễn bề mặt Trái Đất trên hai chiều gây ra biến dạng về hình dạng, diện tích, khoảng cách hoặc phương hướng của dữ liệu. Phép chiếu bản đồ (map projection) sử dụng các công thức toán học để liên hệ tọa độ cầu trên quả địa cầu với tọa độ phẳng. Các phép chiếu khác nhau gây ra các loại biến dạng khác nhau. Một số phép chiếu được thiết kế để giảm thiểu biến dạng của một hoặc hai đặc tính của dữ liệu. Một phép chiếu có thể bảo toàn diện tích của đối tượng nhưng lại làm thay đổi hình dạng của nó.',
    ],
    hints: {
      'long-10-q1': {
        promptVi: 'Hệ tọa độ phẳng được định nghĩa trên bề mặt nào?',
        tip: 'Câu đầu Đoạn 1, tìm “is defined on”. Mẫu trả lời: “On a flat, … surface.”',
        cue: 'A projected coordinate system is defined on a flat, two-dimensional surface.',
      },
      'long-10-q2': {
        promptVi: 'Một vị trí được mô tả như thế nào trong hệ tọa độ phẳng?',
        tip: 'Đoạn 2, tìm “locations are identified by” và “two values”. Mẫu trả lời: “By two values: the x-coordinate and … on a grid.”',
        cue: 'In a projected coordinate system, locations are identified by x,y coordinates on a grid, with the origin at the center of the grid.',
      },
      'long-10-q3': {
        promptVi: 'Phép chiếu bản đồ là gì?',
        tip: 'Đoạn 4, tìm “A map projection uses …”. Mẫu trả lời: “The use of mathematical formulas to relate … to flat, planar coordinates.”',
        cue: 'A map projection uses mathematical formulas to relate spherical coordinates on the globe to flat, planar coordinates.',
      },
      'long-10-q4': {
        promptVi: 'Phép chiếu bản đồ gây ra những loại biến dạng nào?',
        tip: 'Đoạn 4, quét từ “distortion in”. Liệt kê đủ 4 loại. Mẫu trả lời: “Distortion in shape, …, … or …”',
        cue: 'Representing the earth’s surface in two dimensions causes distortion in the shape, area, distance, or direction of the data.',
      },
      'long-10-q5': {
        promptVi: 'Sự khác biệt chính giữa hệ tọa độ phẳng và hệ tọa độ địa lý là gì?',
        tip: 'Đoạn 1, tìm cụm so sánh “Unlike a geographic coordinate system”. Mẫu trả lời: “A projected coordinate system has constant …, … and … across the two dimensions.”',
        cue: 'Unlike a geographic coordinate system, a projected coordinate system has constant lengths, angles, and areas across the two dimensions.',
      },
    },
  },
};

export default aids;
