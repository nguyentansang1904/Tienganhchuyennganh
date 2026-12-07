// Ngân hàng đề V2 – DỊCH SANG TIẾNG VIỆT (V2_Tracdia_DichsangViet*.docx)
// "Translate into Vietnamese. 2 points for each correct answer."
// Bản dịch tham khảo dựa trên đáp án gốc, đã hiệu đính cho sát nghĩa hơn
// (sửa lỗi lặp từ, thuật ngữ: gravimetry = trọng lực học, marketing = phát hành...).

import type { QuestionSet } from '../../types';
import { tr } from '../helpers';

const translation: QuestionSet[] = [
  {
    id: 'trans-01',
    source: 'translate',
    label: 'Đề 01',
    title: 'Geoinformatics & Geodesy',
    questions: [
      tr('trans-01-q1', 'Geoinformatics can be defined as the science and technology that deals with the geoinformation, its acquisition, creation, storage, processing, presentation and dissemination.', 'Địa tin học có thể được định nghĩa là khoa học và công nghệ liên quan đến thông tin địa lý, việc thu nhận, tạo lập, lưu trữ, xử lý, biểu diễn và phổ biến thông tin đó.'),
      tr('trans-01-q2', 'The important role of information derives from our necessity to manage more and more numerous and complex data in every field.', 'Vai trò quan trọng của thông tin xuất phát từ nhu cầu của chúng ta phải quản lý khối dữ liệu ngày càng nhiều và phức tạp trong mọi lĩnh vực.'),
      tr('trans-01-q3', 'You will come across various aspects of the application of computer science to geoinformatics while studying about geoinformatics data acquisition, processing, product generation, data visualisation, dissemination.', 'Bạn sẽ bắt gặp nhiều khía cạnh khác nhau của việc ứng dụng khoa học máy tính vào địa tin học khi nghiên cứu về thu nhận dữ liệu, xử lý, tạo sản phẩm, trực quan hoá và phổ biến dữ liệu địa tin học.'),
      tr('trans-01-q4', 'Geodesy is defined as the science concerned with the study of shape and area of the Earth.', 'Trắc địa được định nghĩa là khoa học nghiên cứu về hình dạng và diện tích của Trái Đất.'),
      tr('trans-01-q5', 'Gravimetry deals with the determination of Earth’s gravity and its anomalies.', 'Trọng lực học nghiên cứu việc xác định trọng lực của Trái Đất và các dị thường của nó.'),
    ],
  },
  {
    id: 'trans-02',
    source: 'translate',
    label: 'Đề 02',
    title: 'Astronomy, Cartography & Remote Sensing',
    questions: [
      tr('trans-02-q1', 'Positioning astronomy determines the position of the points on the globe through the observation of stars and artificial satellites.', 'Thiên văn định vị xác định vị trí của các điểm trên địa cầu thông qua việc quan sát các ngôi sao và vệ tinh nhân tạo.'),
      tr('trans-02-q2', 'Cartography is generally considered to be the science and art of designing, constructing and producing maps.', 'Bản đồ học thường được coi là khoa học và nghệ thuật thiết kế, xây dựng và sản xuất bản đồ.'),
      tr('trans-02-q3', 'Map is a drawing of the whole or part of the surface of the Earth on a plane surface to a particular scale.', 'Bản đồ là hình vẽ toàn bộ hoặc một phần bề mặt Trái Đất trên mặt phẳng theo một tỷ lệ nhất định.'),
      tr('trans-02-q4', 'During World War I, aerial photography played an important role in gathering information about the position and movements of enemy troops.', 'Trong Chiến tranh thế giới thứ nhất, ảnh hàng không đóng vai trò quan trọng trong việc thu thập thông tin về vị trí và sự di chuyển của quân địch.'),
      tr('trans-02-q5', 'Most remote sensing devices record information about an object by measuring an object’s transmission of electromagnetic energy from reflecting and radiating surfaces.', 'Hầu hết các thiết bị viễn thám ghi lại thông tin về một vật thể bằng cách đo năng lượng điện từ mà vật thể truyền đi từ các bề mặt phản xạ và bức xạ.'),
    ],
  },
  {
    id: 'trans-03',
    source: 'translate',
    label: 'Đề 03',
    title: 'Remote Sensing & GIS',
    questions: [
      tr('trans-03-q1', 'Remote sensing provides synoptic view of the earth surface by virtue of recording interactions of Earth surface features with electromagnetic radiation.', 'Viễn thám cung cấp cái nhìn khái quát về bề mặt Trái Đất nhờ ghi lại sự tương tác giữa các đối tượng trên bề mặt Trái Đất với bức xạ điện từ.'),
      tr('trans-03-q2', 'Geographic Information System (GIS) integrates hardware, software, and data for capturing, managing, analysing, and displaying all forms of geographically referenced information.', 'Hệ thống thông tin địa lý (GIS) tích hợp phần cứng, phần mềm và dữ liệu để thu thập, quản lý, phân tích và hiển thị mọi dạng thông tin có tham chiếu địa lý.'),
      tr('trans-03-q3', 'Geoinformatics assists in planning strategies and is especially useful in cases where disastrous events demand quick decision making.', 'Địa tin học hỗ trợ hoạch định chiến lược và đặc biệt hữu ích trong những trường hợp thảm hoạ đòi hỏi phải ra quyết định nhanh chóng.'),
      tr('trans-03-q4', 'Remote sensing has been used for various applications and has contributed significantly towards planning and development.', 'Viễn thám đã được sử dụng cho nhiều ứng dụng khác nhau và đóng góp đáng kể vào công tác quy hoạch và phát triển.'),
      tr('trans-03-q5', 'The basis of an information system is the sharing and processing of information and ideas.', 'Nền tảng của một hệ thống thông tin là việc chia sẻ và xử lý thông tin và ý tưởng.'),
    ],
  },
  {
    id: 'trans-04',
    source: 'translate',
    label: 'Đề 04',
    title: 'Components of Geoinformatics',
    questions: [
      tr('trans-04-q1', 'Components of geoinformatics include Computer science, Geodesy, Cartography, Photogrammetry, Remote Sensing, Global Positioning System and Geographical Information System.', 'Các thành phần của địa tin học bao gồm khoa học máy tính, trắc địa, bản đồ học, đo ảnh, viễn thám, hệ thống định vị toàn cầu và hệ thống thông tin địa lý.'),
      tr('trans-04-q2', 'The knowledge of computer science is a pre-requisite to represent and process applicable information through the development of hardware and software.', 'Kiến thức về khoa học máy tính là điều kiện tiên quyết để biểu diễn và xử lý thông tin ứng dụng thông qua việc phát triển phần cứng và phần mềm.'),
      tr('trans-04-q3', 'Geodesy defines the shape and dimensions of the Earth through its two branches: gravimetry and positioning astronomy.', 'Trắc địa xác định hình dạng và kích thước của Trái Đất thông qua hai nhánh của nó: trọng lực học và thiên văn định vị.'),
      tr('trans-04-q4', 'It includes almost every operation from original field work to final printing and marketing of maps.', 'Nó bao gồm hầu hết mọi công đoạn, từ công tác thực địa ban đầu đến khâu in ấn và phát hành bản đồ cuối cùng.'),
      tr('trans-04-q5', 'Photogrammetry is concerned with making measurements about position and shape of objects with the help of photographs.', 'Đo ảnh liên quan đến việc đo đạc vị trí và hình dạng của các vật thể với sự trợ giúp của ảnh chụp.'),
    ],
  },
  {
    id: 'trans-05',
    source: 'translate',
    label: 'Đề 05',
    title: 'Applications of Geoinformatics',
    questions: [
      tr('trans-05-q1', 'Photogrammetry is useful in various fields including topographic mapping, architecture, engineering, manufacturing, quality control, police investigation, and geology.', 'Đo ảnh hữu ích trong nhiều lĩnh vực khác nhau bao gồm lập bản đồ địa hình, kiến trúc, kỹ thuật, sản xuất, kiểm soát chất lượng, điều tra của cảnh sát và địa chất.'),
      tr('trans-05-q2', 'Remote sensing is usually done with the help of mechanical device known as remote sensor.', 'Viễn thám thường được thực hiện với sự trợ giúp của thiết bị cơ học gọi là bộ cảm biến từ xa.'),
      tr('trans-05-q3', 'The simplest form of remote sensing uses photographic cameras to record information from visible or near infrared wavelengths of the electromagnetic spectrum.', 'Dạng đơn giản nhất của viễn thám sử dụng máy ảnh để ghi lại thông tin từ các bước sóng khả kiến hoặc cận hồng ngoại của phổ điện từ.'),
      tr('trans-05-q4', 'With equipment ranging from hand-held receivers to rack-mounted electronics, the signals of GPS can be used by anyone, anytime, anywhere in the world.', 'Với các thiết bị từ máy thu cầm tay đến thiết bị điện tử gắn trên giá, tín hiệu GPS có thể được sử dụng bởi bất kỳ ai, bất cứ lúc nào, ở bất cứ đâu trên thế giới.'),
      tr('trans-05-q5', 'Using geoinformatics, we can study about Earth’s surface features, such as human settlement, road network, water body, forest, wildlife and demography.', 'Sử dụng địa tin học, chúng ta có thể nghiên cứu các đối tượng trên bề mặt Trái Đất như khu dân cư, mạng lưới đường bộ, mặt nước, rừng, động vật hoang dã và dân số.'),
    ],
  },
  {
    id: 'trans-06',
    source: 'translate',
    label: 'Đề 06',
    title: 'Geospatial Data & Datum',
    questions: [
      tr('trans-06-q1', 'Geospatial data describe both the locations and characteristics of spatial features.', 'Dữ liệu không gian địa lý mô tả cả vị trí và đặc điểm của các đối tượng không gian.'),
      tr('trans-06-q2', 'A basic principle in GIS is that map layers representing different geospatial data must align spatially.', 'Một nguyên tắc cơ bản trong GIS là các lớp bản đồ biểu thị những dữ liệu không gian địa lý khác nhau phải khớp nhau về mặt không gian.'),
      tr('trans-06-q3', 'Map-based exploration includes data classification, data aggregation, and map comparison.', 'Khám phá dựa trên bản đồ bao gồm phân loại dữ liệu, tổng hợp dữ liệu và so sánh bản đồ.'),
      tr('trans-06-q4', 'A datum is a mathematical model of the Earth, which serves as the reference or base for calculating the geographic coordinates in the case of a horizontal datum and for calculating elevations in the case of a vertical datum.', 'Datum là một mô hình toán học của Trái Đất, đóng vai trò là tham chiếu hoặc cơ sở để tính toạ độ địa lý trong trường hợp datum ngang và để tính độ cao trong trường hợp datum đứng.'),
      tr('trans-06-q5', 'Photogrammetry is useful in various fields including topographic mapping, architecture, engineering, manufacturing, quality control, police investigation, and geology.', 'Đo ảnh hữu ích trong nhiều lĩnh vực khác nhau bao gồm lập bản đồ địa hình, kiến trúc, kỹ thuật, sản xuất, kiểm soát chất lượng, điều tra của cảnh sát và địa chất.'),
    ],
  },
  {
    id: 'trans-07',
    source: 'translate',
    label: 'Đề 07',
    title: 'Remote Sensing & Visual Interpretation',
    questions: [
      tr('trans-07-q1', 'Remote sensing is the acquisition of physical data relating to an object or feature in a manner which does not involve direct contact.', 'Viễn thám là công nghệ thu nhận dữ liệu vật lý về một vật thể hoặc đối tượng theo cách không cần tiếp xúc trực tiếp.'),
      tr('trans-07-q2', 'Remote sensing has been used for various applications and has contributed significantly towards planning and development.', 'Viễn thám đã được sử dụng cho nhiều ứng dụng khác nhau và đóng góp đáng kể vào công tác quy hoạch và phát triển.'),
      tr('trans-07-q3', 'An image is a particularly efficient form of information storage and one that is very accessible to visual interpretation.', 'Hình ảnh là một hình thức lưu trữ thông tin đặc biệt hiệu quả và rất dễ tiếp cận đối với giải đoán bằng mắt.'),
      tr('trans-07-q4', 'The human visual system has an extraordinary pattern recognition capability that is in many ways superior to any existing machine processing techniques.', 'Hệ thống thị giác của con người có khả năng nhận dạng mẫu phi thường, về nhiều mặt vượt trội hơn bất kỳ kỹ thuật xử lý bằng máy nào hiện có.'),
      tr('trans-07-q5', 'Nonetheless, even under the best conditions the eye is rarely capable of extracting all the information from an image.', 'Tuy nhiên, ngay cả trong những điều kiện tốt nhất, mắt người hiếm khi có khả năng trích xuất tất cả thông tin từ một hình ảnh.'),
    ],
  },
  {
    id: 'trans-08',
    source: 'translate',
    label: 'Đề 08',
    title: 'Digital Image Processing (1)',
    questions: [
      tr('trans-08-q1', 'Radiometric degradations, geometric distortions and noise introduced during recording, transmission and display of images or simply poor contrast in the final image may severely limit interpretation.', 'Sự suy giảm bức xạ, biến dạng hình học và nhiễu phát sinh trong quá trình ghi, truyền và hiển thị ảnh, hoặc đơn giản là độ tương phản kém của ảnh cuối cùng, có thể hạn chế nghiêm trọng việc giải đoán.'),
      tr('trans-08-q2', 'Digital image processing can be used to remove many flaws and enhance important characteristics, thus aiding in extracting information.', 'Xử lý ảnh số có thể được sử dụng để loại bỏ nhiều khiếm khuyết và tăng cường các đặc điểm quan trọng, nhờ đó hỗ trợ việc trích xuất thông tin.'),
      tr('trans-08-q3', 'Since the eye is limited in spatial, temporal and spectral sensitivity as well as sensitivity to brightness, it is often impossible to make all the information in image data visually explicit simultaneously.', 'Vì mắt người bị hạn chế về độ nhạy không gian, thời gian, phổ cũng như độ nhạy với độ sáng, nên thường không thể làm cho toàn bộ thông tin trong dữ liệu ảnh hiển thị rõ ràng cùng một lúc.'),
      tr('trans-08-q4', 'Machine processing is not limited to correction and enhancement procedures. Certain forms of pattern recognition and analysis are also possible.', 'Xử lý bằng máy không chỉ giới hạn ở các quy trình hiệu chỉnh và tăng cường chất lượng ảnh. Một số hình thức nhận dạng và phân tích mẫu cũng có thể thực hiện được.'),
      tr('trans-08-q5', 'Photointerpretation is a subjective pattern recognition process in which success often depends on a wide variety of learned biases.', 'Giải đoán ảnh là một quá trình nhận dạng mẫu mang tính chủ quan, trong đó sự thành công thường phụ thuộc vào nhiều kinh nghiệm đã tích luỹ.'),
    ],
  },
  {
    id: 'trans-09',
    source: 'translate',
    label: 'Đề 09',
    title: 'Digital Image Processing (2)',
    questions: [
      tr('trans-09-q1', 'These biases, while essential for the expert photointerpreter, can also hinder analysis.', 'Những kinh nghiệm này, tuy cần thiết đối với chuyên gia giải đoán ảnh, cũng có thể cản trở việc phân tích.'),
      tr('trans-09-q2', 'Use of machine analysis will avoid these subjective biases (generally substituting a different set of biases) allowing effective analysis of features which would not be accessible to visual analysis.', 'Sử dụng phân tích bằng máy sẽ tránh được những sai lệch chủ quan này (thường thay thế bằng một tập sai lệch khác), cho phép phân tích hiệu quả các đối tượng mà phân tích bằng mắt không thể tiếp cận được.'),
      tr('trans-09-q3', 'Computer processing can also be used to perform routinely the intricate computations needed to explore complex spatial and spectral patterns not obvious to the eye.', 'Xử lý bằng máy tính cũng có thể được dùng để thực hiện thường xuyên các phép tính phức tạp cần thiết nhằm khám phá các mẫu không gian và mẫu phổ phức tạp mà mắt người không nhận thấy rõ.'),
      tr('trans-09-q4', 'The object of computer processing of image data is the extraction of useful information about the scene.', 'Mục tiêu của việc xử lý dữ liệu ảnh bằng máy tính là trích xuất thông tin hữu ích về cảnh ảnh.'),
      tr('trans-09-q5', 'Digital image processing techniques can be divided into two major groups: those whose purpose is to improve image quality for analysis by a human interpreter and those whose purpose is the extraction of information from the image by machine.', 'Các kỹ thuật xử lý ảnh số có thể được chia thành hai nhóm chính: nhóm nhằm cải thiện chất lượng ảnh để người giải đoán phân tích và nhóm nhằm trích xuất thông tin từ ảnh bằng máy.'),
    ],
  },
  {
    id: 'trans-10',
    source: 'translate',
    label: 'Đề 10',
    title: 'Digital Image Processing (3)',
    questions: [
      tr('trans-10-q1', 'The first group includes registration, overlaying, mosaicking, subjective enhancement of image features or any other manipulation of an image in order to prepare it for human interpretation.', 'Nhóm thứ nhất bao gồm đăng ký ảnh, chồng ảnh, ghép ảnh, tăng cường chủ quan các đặc trưng ảnh hoặc bất kỳ thao tác nào khác trên ảnh nhằm chuẩn bị cho việc giải đoán bằng mắt.'),
      tr('trans-10-q2', 'The second group is concerned with the extraction of information from the images.', 'Nhóm thứ hai liên quan đến việc trích xuất thông tin từ ảnh.'),
      tr('trans-10-q3', 'Both branches may include some form of preprocessing, i.e., quantitative restoration of images to correct for degradations and noise.', 'Cả hai nhánh đều có thể bao gồm một số dạng tiền xử lý, tức là khôi phục ảnh về mặt định lượng để hiệu chỉnh sự suy giảm chất lượng và nhiễu.'),
      tr('trans-10-q4', 'Information gained by visual analysis of an enhanced image is often used to aid machine analysis and vice versa.', 'Thông tin thu được từ việc phân tích bằng mắt một ảnh đã được tăng cường thường được dùng để hỗ trợ phân tích bằng máy và ngược lại.'),
      tr('trans-10-q5', 'The first step is the formation and recording of an image. There are many devices operating on a wide range of physical principles that are capable of forming an image.', 'Bước đầu tiên là tạo và ghi lại ảnh. Có nhiều thiết bị hoạt động dựa trên nhiều nguyên lý vật lý khác nhau có khả năng tạo ảnh.'),
    ],
  },
];

export default translation;
