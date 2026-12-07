// VẤN ĐÁP – Nhóm câu 1–10 (câu hỏi tổng quan theo từng Unit, file TA DHQS.docx)
// Khung trả lời gợi ý: (1) Định nghĩa → (2) Các thành phần/loại chính → (3) Ứng dụng dân sự → (4) Ứng dụng quân sự.

import type { OralQuestion } from '../../types';

const oralOverview: OralQuestion[] = [
  {
    id: 'oral-01',
    no: 1,
    unitId: 1,
    question: 'Can you describe the main components of Geoinformatics and explain its applications in both civilian and military fields?',
    keywords: ['Geoinformatics', 'Remote sensing', 'GIS', 'GNSS', 'Photogrammetry', 'Cartography', 'Civilian', 'Military'],
    outlineVi: [
      'Định nghĩa: địa tin học = khoa học Trái Đất + tin học; thu thập, lưu trữ, phân tích, biểu diễn, phổ biến thông tin về Trái Đất.',
      'Thành phần: khoa học máy tính, trắc địa, bản đồ học, đo ảnh, viễn thám, GNSS/GPS, GIS.',
      'Dân sự: quy hoạch đô thị, quản lý tài nguyên, nông nghiệp, môi trường, ứng phó thiên tai.',
      'Quân sự: phân tích địa hình, trinh sát, dẫn đường, chỉ thị mục tiêu, lập kế hoạch tác chiến.',
    ],
    answer: [
      'Geoinformatics is the science and technology that combines Earth sciences and informatics. It deals with the collection, storage, analysis, representation and dissemination of information about the Earth.',
      'Its main components are computer science, geodesy, cartography, photogrammetry, remote sensing, GNSS (such as GPS) and Geographic Information Systems (GIS). Remote sensing and photogrammetry acquire data, GNSS provides accurate positions, GIS stores and analyses the data, and cartography presents the results as maps.',
      'In the civilian field, geoinformatics is used for urban planning, natural resource management, agriculture, environmental monitoring and disaster response. In the military field, it supports terrain analysis, reconnaissance, navigation, target acquisition and operational planning. In short, it helps both civilian and military decision-makers make faster and more accurate decisions.',
    ],
  },
  {
    id: 'oral-02',
    no: 2,
    unitId: 2,
    question: 'What are the main types of coordinate systems, and how are they applied in civilian mapping and military navigation?',
    keywords: ['Cartesian', 'Polar', 'Geographic coordinate system', 'Projected coordinate system', 'Latitude', 'Longitude', 'UTM', 'MGRS'],
    outlineVi: [
      'Định nghĩa: hệ toạ độ là khung tham chiếu để mô tả vị trí điểm trong không gian.',
      'Các loại: Đề-các (x, y, z), toạ độ cực (r, θ), hệ toạ độ địa lý (kinh độ, vĩ độ), hệ toạ độ phẳng/chiếu (UTM).',
      'Dân sự: lập bản đồ, địa chính, xây dựng, GPS trên điện thoại.',
      'Quân sự: dẫn đường, báo cáo vị trí, chỉ thị mục tiêu pháo binh bằng lưới UTM/MGRS.',
    ],
    answer: [
      'A coordinate system is a reference framework used to describe the position of points in space.',
      'The main types are the Cartesian coordinate system, which uses perpendicular x, y and z axes; the polar coordinate system, which uses a distance r and an angle θ; the geographic coordinate system, which uses latitude and longitude measured in angular units; and projected coordinate systems such as UTM, which show locations as x and y values (easting and northing) on a flat grid.',
      'In civilian mapping, coordinate systems are used to produce topographic and cadastral maps, to plan construction projects and to locate places with GPS. In military navigation, soldiers use grid coordinates such as UTM or MGRS to report their positions, navigate across terrain and direct artillery fire to targets accurately.',
    ],
  },
  {
    id: 'oral-03',
    no: 3,
    unitId: 3,
    question: 'Can you explain the main types of spatial data models and their applications in civilian GIS projects and military operations?',
    keywords: ['Vector', 'Raster', 'TIN', 'Point', 'Line', 'Polygon', 'Cell', 'Pixel'],
    outlineVi: [
      'Định nghĩa: mô hình dữ liệu không gian là cách thể hiện đối tượng thực tế trong máy tính.',
      'Vector: điểm, đường, vùng – chính xác về vị trí, ranh giới. Raster: lưới ô/pixel – phù hợp hiện tượng liên tục. TIN: mạng tam giác không đều cho bề mặt địa hình.',
      'Dân sự: vector cho đường giao thông, ranh giới thửa đất; raster cho ảnh vệ tinh, DEM, lớp phủ.',
      'Quân sự: vector cho vị trí đơn vị, tuyến đường hành quân; raster/TIN cho phân tích tầm nhìn, độ dốc, khả năng cơ động.',
    ],
    answer: [
      'A spatial data model is the way real-world features are represented in a computer. There are two main models, vector and raster, and the TIN model is often used for surfaces.',
      'The vector model represents features as points, lines and polygons with precise coordinates, so it is good for discrete features such as wells, roads and boundaries. The raster model divides space into a grid of cells or pixels, and each cell stores a value; it is suitable for continuous phenomena such as elevation, temperature or satellite images. A TIN (Triangulated Irregular Network) represents terrain with connected triangles.',
      'In civilian GIS projects, vector data is used for road networks, land parcels and utilities, while raster data is used for land cover mapping and DEMs. In military operations, vector data shows unit positions and routes, and raster or TIN data is used for slope, line-of-sight and mobility analysis.',
    ],
  },
  {
    id: 'oral-04',
    no: 4,
    unitId: 4,
    question: 'What are the key components of Geodesy, and how is geodetic knowledge applied in civilian surveying and military positioning?',
    keywords: ['Shape and size of the Earth', 'Gravity field', 'Geoid', 'Ellipsoid', 'Datum', 'GNSS', 'Gravimetry', 'Positioning astronomy'],
    outlineVi: [
      'Định nghĩa: trắc địa nghiên cứu hình dạng, kích thước, hướng trong không gian và trường trọng lực của Trái Đất.',
      'Thành phần: định vị (toạ độ, datum, ellipsoid), trọng lực học (gravimetry, geoid), thiên văn định vị, GNSS, nghiên cứu chuyển động vỏ Trái Đất.',
      'Dân sự: lưới khống chế đo đạc, địa chính, xây dựng cầu đường, giám sát mực nước biển, động đất.',
      'Quân sự: định vị chính xác, dẫn đường tên lửa, pháo binh, thống nhất datum giữa các đơn vị.',
    ],
    answer: [
      'Geodesy is the science that determines the size and shape of the Earth, its orientation in space and its gravity field. It locates positions on the Earth very precisely.',
      'Its key components include positioning, which uses datums, reference ellipsoids and coordinates such as latitude, longitude and height; gravimetry, which measures the Earth’s gravity and creates geoid models; positioning astronomy; and modern satellite techniques such as GNSS. Geodesy also studies crustal movements, sea level change and land deformation.',
      'In civilian surveying, geodetic control networks are the basis for cadastral surveys, mapping and the construction of roads, bridges and pipelines. In the military, geodetic knowledge provides accurate positions for navigation, artillery and missile guidance, and ensures that all units use the same datum so that their maps and coordinates match.',
    ],
  },
  {
    id: 'oral-05',
    no: 5,
    unitId: 5,
    question: 'Can you describe the main elements of Cartography and how maps are used in civilian planning and military strategy?',
    keywords: ['Map', 'Scale', 'Projection', 'Symbol', 'Legend', 'Generalization', 'Title', 'North arrow'],
    outlineVi: [
      'Định nghĩa: bản đồ học là khoa học và nghệ thuật thiết kế, thành lập và sử dụng bản đồ; bản đồ là sự thể hiện phẳng, thu nhỏ, gần đúng, bằng ký hiệu.',
      'Yếu tố chính: tỷ lệ, phép chiếu, hệ toạ độ/lưới, ký hiệu, chú giải, tên bản đồ, mũi tên chỉ hướng Bắc, tổng quát hoá.',
      'Dân sự: quy hoạch sử dụng đất, giao thông, du lịch, quản lý thiên tai.',
      'Quân sự: bản đồ địa hình quân sự, bản đồ tác chiến, nghiên cứu địa hình, lập kế hoạch chiến lược.',
    ],
    answer: [
      'Cartography is the science and art of designing, constructing and producing maps. A map is a flat, reduced, approximate and symbolic representation of the Earth’s surface.',
      'The main elements of a map are the scale, which shows the ratio between map distance and ground distance; the map projection and coordinate grid; symbols and a legend, which explain what the features mean; the title and a north arrow; and generalization, which simplifies features so that the map remains clear at a given scale.',
      'In civilian planning, maps are used for land use planning, transportation, tourism and disaster management. In military strategy, topographic and operational maps help commanders study the terrain, plan movements, choose positions for offense and defense, and coordinate units in the field.',
    ],
  },
  {
    id: 'oral-06',
    no: 6,
    unitId: 6,
    question: 'What are the main types of Photogrammetry, and how is it used in civilian mapping and military reconnaissance?',
    keywords: ['Aerial photogrammetry', 'Terrestrial (close-range) photogrammetry', 'Satellite photogrammetry', 'Stereo', 'Overlapping images', 'DEM', 'Orthophoto'],
    outlineVi: [
      'Định nghĩa: đo ảnh là khoa học, công nghệ thu nhận phép đo tin cậy về vị trí, hình dạng vật thể từ ảnh chụp mà không cần tiếp xúc.',
      'Các loại: đo ảnh hàng không (máy bay, UAV), đo ảnh mặt đất/tầm gần, đo ảnh vệ tinh; theo công nghệ: tương tự, giải tích, số.',
      'Dân sự: bản đồ địa hình, DEM, bình đồ ảnh trực giao, mô hình 3D công trình, khảo cổ.',
      'Quân sự: trinh sát ảnh hàng không, xác định vị trí, di chuyển của quân địch (từ Thế chiến I), cập nhật bản đồ tác chiến.',
    ],
    answer: [
      'Photogrammetry is the science and technology of obtaining reliable measurements of the position and shape of objects from photographs, without touching them.',
      'According to the platform, the main types are aerial photogrammetry, which uses cameras on aircraft or drones; terrestrial or close-range photogrammetry, which uses cameras on the ground; and satellite photogrammetry. According to the technology, there are analog, analytical and digital photogrammetry. All of them use overlapping stereo images taken from different points of view to calculate 3D coordinates.',
      'In civilian mapping, photogrammetry is used to produce topographic maps, DEMs, orthophotos and 3D models for construction, architecture and archaeology. In military reconnaissance, aerial photographs have been used since World War I to gather information about the position and movements of enemy troops and to update operational maps quickly.',
    ],
  },
  {
    id: 'oral-07',
    no: 7,
    unitId: 7,
    question: 'Can you explain the main types of Remote Sensing and its applications in civilian environmental monitoring and military intelligence?',
    keywords: ['Passive', 'Active', 'Optical', 'Thermal', 'Microwave / Radar', 'LiDAR', 'Electromagnetic radiation', 'Sensor'],
    outlineVi: [
      'Định nghĩa: viễn thám thu thập thông tin về vật thể từ xa, không tiếp xúc, dựa trên bức xạ điện từ.',
      'Theo nguồn năng lượng: bị động (dùng ánh sáng Mặt Trời, ví dụ Landsat) và chủ động (tự phát năng lượng: radar SAR, LiDAR).',
      'Theo dải phổ: quang học (khả kiến, hồng ngoại), nhiệt, vi sóng/radar.',
      'Dân sự: giám sát rừng, nông nghiệp, lũ lụt, biến đổi khí hậu. Quân sự: tình báo ảnh, phát hiện mục tiêu, giám sát cả ngày lẫn đêm, xuyên mây.',
    ],
    answer: [
      'Remote sensing is the collection of information about objects on the Earth’s surface from a distance, without physical contact, by using sensors on satellites, aircraft or drones that record electromagnetic radiation.',
      'Based on the energy source, there are two main types: passive remote sensing, which records natural radiation reflected or emitted from the Earth, mainly sunlight, for example Landsat; and active remote sensing, which sends its own energy and measures the returned signal, for example radar (SAR) and LiDAR. Based on the wavelength, remote sensing can be optical, thermal or microwave.',
      'In civilian environmental monitoring, it is used to track deforestation, monitor crops, map floods and study climate change. In military intelligence, satellite and aerial images help to detect targets, monitor enemy activities and assess terrain. Active sensors such as radar are especially valuable because they work at night and through clouds.',
    ],
  },
  {
    id: 'oral-08',
    no: 8,
    unitId: 8,
    question: 'What are the main components of GNSS, and how is it used in civilian navigation and military operations?',
    keywords: ['Space segment', 'Control segment', 'User segment', 'GPS', 'GLONASS', 'Galileo', 'BeiDou', 'Time delay'],
    outlineVi: [
      'Định nghĩa: GNSS cung cấp thông tin định vị, dẫn đường, thời gian toàn cầu bằng mạng vệ tinh (GPS, GLONASS, Galileo, BeiDou).',
      'Ba phân đoạn: không gian (vệ tinh phát tín hiệu), điều khiển (trạm mặt đất giám sát), người dùng (máy thu tính vị trí từ độ trễ thời gian, cần ≥ 4 vệ tinh).',
      'Dân sự: dẫn đường ô tô, máy bay, tàu biển, nông nghiệp chính xác, đo đạc, cứu hộ (LBS).',
      'Quân sự: định vị đơn vị, dẫn đường vũ khí chính xác, đồng bộ thời gian liên lạc, trinh sát; GPS ban đầu chỉ dùng cho quân sự.',
    ],
    answer: [
      'GNSS, the Global Navigation Satellite System, is a system that provides positioning, navigation and timing information all over the world. It includes GPS from the United States, GLONASS from Russia, Galileo from the European Union and BeiDou from China.',
      'GNSS has three main components. The space segment consists of the satellites that continuously transmit signals. The control segment consists of ground control stations that monitor the satellites and keep their data accurate. The user segment consists of receivers, which calculate the user’s position by measuring the time delay of signals from at least four satellites.',
      'In civilian navigation, GNSS is used in cars, aircraft, ships and smartphones, and also in surveying, precision agriculture and emergency services. In military operations, it is used to locate troops, navigate vehicles, guide precision weapons and synchronize communications. In fact, GPS was first developed for the U.S. Department of Defense.',
    ],
  },
  {
    id: 'oral-09',
    no: 9,
    unitId: 9,
    question: 'Can you describe the main components of GIS and its applications in civilian decision-making and military planning?',
    keywords: ['Hardware', 'Software', 'Data', 'People', 'Methods / Procedures', 'Spatial analysis', 'Web GIS', '3D GIS'],
    outlineVi: [
      'Định nghĩa: GIS tích hợp phần cứng, phần mềm và dữ liệu để thu thập, quản lý, phân tích, hiển thị thông tin có tham chiếu địa lý.',
      'Thành phần: phần cứng, phần mềm, dữ liệu (quan trọng nhất), con người, quy trình/phương pháp.',
      'Dân sự: quy hoạch đô thị, quản lý tài nguyên, đánh giá thiên tai, giao thông, y tế, Web GIS.',
      'Quân sự: phân tích địa hình, tầm nhìn, chọn tuyến hành quân, hậu cần, bản đồ tác chiến số, GIS 3D mô phỏng chiến trường.',
    ],
    answer: [
      'A Geographic Information System (GIS) integrates hardware, software and data for capturing, managing, analysing and displaying all forms of geographically referenced information.',
      'GIS has five main components: hardware, such as computers and servers; software, such as ArcGIS or QGIS; data, which is the most important component and often comes from remote sensing and GPS; people, who operate the system; and methods or procedures for data management and analysis.',
      'Thanks to spatial analysis tools such as overlay, buffer and network analysis, GIS turns data into useful information. In civilian decision-making, GIS is used for urban planning, natural resource management, natural hazard assessment, transportation and public services, and Web GIS shares maps with the public. In military planning, GIS supports terrain and line-of-sight analysis, route selection, logistics and digital operational maps, while 3D GIS can simulate the battlefield.',
    ],
  },
  {
    id: 'oral-10',
    no: 10,
    unitId: 10,
    question: 'What are the main types of terrain data and analysis methods, and how are they applied in civilian infrastructure planning and military operations?',
    keywords: ['DEM', 'DSM', 'TIN', 'Contour', 'Slope', 'Aspect', 'Viewshed', 'Watershed'],
    outlineVi: [
      'Dữ liệu địa hình: đường đồng mức, DEM (raster độ cao mặt đất), DSM (bề mặt gồm nhà, cây), TIN, điểm độ cao, dữ liệu LiDAR.',
      'Phương pháp phân tích: độ dốc, hướng dốc, tầm nhìn (viewshed/line of sight), lưu vực, dòng chảy, bóng địa hình, mặt cắt.',
      'Dân sự: thiết kế đường, đập, khu đô thị; mô hình lũ; chọn vị trí trạm phát sóng, tua-bin gió.',
      'Quân sự: chọn điểm cao, trạm quan sát, đánh giá khả năng cơ động, che khuất, phục kích, bố trí pháo binh.',
    ],
    answer: [
      'Terrain data describes the elevation and shape of the land surface. The main types are contour lines, Digital Elevation Models (DEMs), Digital Surface Models (DSMs), Triangulated Irregular Networks (TINs) and LiDAR point clouds.',
      'Common terrain analysis methods include slope and aspect analysis, viewshed or line-of-sight analysis, watershed and flow analysis, hillshading and profile analysis. These methods are now carried out quickly in GIS instead of by slow manual methods.',
      'In civilian infrastructure planning, terrain analysis is used to design roads, dams and urban areas, to model floods and to choose sites for towers or wind turbines. In military operations, it helps commanders find high ground and observation posts, evaluate mobility and concealment, plan ambushes and position artillery.',
    ],
  },
];

export default oralOverview;
