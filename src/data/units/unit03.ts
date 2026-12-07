import type { Unit } from '../../types';
import { mcq, vocab } from '../helpers';

const unit03: Unit = {
  id: 3,
  title: 'Spatial Data Models',
  titleVi: 'Mô hình dữ liệu không gian',
  passages: [
    {
      id: 'u03-p1',
      unitId: 3,
      title: 'Spatial Databases',
      paragraphs: [
        'Spatial databases are specialized systems designed to store, retrieve, and manage data related to objects in space, such as geographical features, maps, and spatial relationships. Unlike traditional databases that handle only textual or numerical data, spatial databases can accommodate complex data types like points, lines, and polygons, making them essential for applications in fields such as geography, urban planning, environmental science, and transportation.',
        'One of the key components of a spatial database is its ability to perform spatial queries. Spatial queries allow users to ask questions about the relationships between spatial entities. For example, one might query the database to find all parks within a certain distance from a school or to identify areas of high population density. These queries often utilize specialized spatial indexing methods, such as R-trees and quadtrees, to enhance performance and reduce the time required to retrieve results.',
        'The use of spatial databases is prevalent in Geographic Information Systems (GIS), which are tools used for visualizing and analyzing spatial data. GIS applications enable users to create detailed maps and perform complex analyses, such as route optimization for transportation networks or environmental impact assessments for land development projects. By integrating spatial databases with GIS, organizations can make data-driven decisions that consider geographical context.',
        'In addition to basic spatial functions, modern spatial databases also support advanced analytics, including spatial joins, proximity analysis, and geocoding. Spatial joins allow users to combine data from multiple sources based on their spatial relationships. Proximity analysis can help identify features that are near one another, while geocoding translates addresses into geographic coordinates, facilitating mapping and analysis.',
        'As the importance of spatial data continues to grow, so does the need for efficient management of these databases. Challenges such as data quality, spatial data integration, and scalability must be addressed to ensure effective use. Innovations in database technology, such as NoSQL databases and cloud computing, are helping to overcome these challenges, providing more flexible and scalable solutions for managing large volumes of spatial data.',
      ],
      summaryVi:
        'Cơ sở dữ liệu không gian là hệ thống chuyên dụng để lưu trữ, truy xuất, quản lý dữ liệu về đối tượng trong không gian. Khác CSDL truyền thống, nó chứa được kiểu dữ liệu phức tạp như điểm, đường, vùng. Thành phần then chốt: truy vấn không gian (dùng chỉ mục R-tree, quadtree để tăng tốc). CSDL không gian được tích hợp với GIS; hỗ trợ phân tích nâng cao như kết nối không gian (spatial join), phân tích lân cận, mã hoá địa lý (geocoding). Thách thức: chất lượng dữ liệu, tích hợp, khả năng mở rộng – được giải quyết nhờ NoSQL và điện toán đám mây.',
      vocab: vocab([
        'Spatial database = Cơ sở dữ liệu không gian',
        'Retrieve = Truy xuất',
        'Accommodate = Chứa / Đáp ứng',
        'Polygon = Vùng / Đa giác',
        'Spatial query = Truy vấn không gian',
        'Spatial entity = Thực thể không gian',
        'Population density = Mật độ dân số',
        'Spatial indexing = Chỉ mục không gian',
        'Prevalent = Phổ biến',
        'Route optimization = Tối ưu hoá tuyến đường',
        'Environmental impact assessment = Đánh giá tác động môi trường',
        'Data-driven decision = Quyết định dựa trên dữ liệu',
        'Spatial join = Kết nối không gian',
        'Proximity analysis = Phân tích lân cận / khoảng cách gần',
        'Geocoding = Mã hoá địa lý (chuyển địa chỉ thành toạ độ)',
        'Scalability = Khả năng mở rộng',
        'Cloud computing = Điện toán đám mây',
      ]),
      questions: [
        mcq(
          'u03-p1-q1',
          'How are spatial databases different from traditional databases?',
          [
            'They can accommodate complex data types like points, lines, and polygons',
            'They can only handle textual data',
            'They do not support any queries',
            'They are used only for financial data',
          ],
          '"Unlike traditional databases that handle only textual or numerical data, spatial databases can accommodate complex data types like points, lines, and polygons."',
        ),
        mcq(
          'u03-p1-q2',
          'Which spatial indexing methods are mentioned in the passage?',
          ['R-trees and quadtrees', 'B-trees and hash tables', 'Kriging and IDW', 'TIN and DEM'],
          '"...specialized spatial indexing methods, such as R-trees and quadtrees."',
        ),
        mcq(
          'u03-p1-q3',
          'What does geocoding do?',
          [
            'It translates addresses into geographic coordinates',
            'It combines data from multiple sources',
            'It identifies features that are near one another',
            'It compresses large spatial databases',
          ],
          '"...geocoding translates addresses into geographic coordinates."',
        ),
        mcq(
          'u03-p1-q4',
          'Spatial joins allow users to combine data from multiple sources based on their __________.',
          ['spatial relationships', 'file names', 'colors', 'creation dates'],
          '"Spatial joins allow users to combine data from multiple sources based on their spatial relationships."',
        ),
        mcq(
          'u03-p1-q5',
          'Which innovations are helping to overcome challenges in managing spatial databases?',
          ['NoSQL databases and cloud computing', 'Paper maps and compasses', 'Analog cameras', 'Manual data entry'],
          '"Innovations in database technology, such as NoSQL databases and cloud computing, are helping to overcome these challenges."',
        ),
      ],
    },
    {
      id: 'u03-p2',
      unitId: 3,
      title: 'Spatial Data Analysis',
      paragraphs: [
        'Spatial data analysis is a critical process used to interpret and understand spatial information, revealing insights about the geographic relationships among various features. This analysis is vital in diverse fields such as urban planning, environmental studies, public health, and transportation. By applying various statistical and computational techniques, spatial data analysis enables researchers and decision-makers to draw meaningful conclusions from spatial data.',
        'One key aspect of spatial data analysis is exploratory spatial data analysis (ESDA), which involves visualizing and summarizing spatial data to uncover patterns and trends. Tools like geographic information systems (GIS) play an essential role in ESDA by allowing analysts to create maps and visual representations of data. Through visualization, analysts can identify clusters, outliers, and spatial distributions that might not be apparent in raw data.',
        'Another important technique in spatial data analysis is spatial interpolation. This method estimates unknown values at specific locations based on known data points. Common interpolation techniques include kriging and inverse distance weighting (IDW). These methods are particularly useful in environmental science, where researchers need to predict values such as temperature or pollution levels at unsampled locations.',
        'Hotspot analysis is another valuable tool in spatial data analysis. It helps identify areas with statistically significant concentrations of a particular phenomenon, such as crime or disease outbreaks. By mapping these hotspots, policymakers can target interventions and allocate resources more effectively. Overall, spatial data analysis combines various techniques to provide comprehensive insights into spatial phenomena. By leveraging these methods, analysts can address complex questions about spatial relationships and contribute to informed decision-making.',
      ],
      summaryVi:
        'Phân tích dữ liệu không gian là quá trình diễn giải thông tin không gian để phát hiện mối quan hệ địa lý giữa các đối tượng, dùng trong quy hoạch, môi trường, y tế, giao thông. Các kỹ thuật chính: (1) ESDA – phân tích khám phá, trực quan hoá để tìm cụm, ngoại lai, phân bố; (2) nội suy không gian – ước tính giá trị chưa biết từ điểm đã biết (kriging, IDW); (3) phân tích điểm nóng (hotspot) – tìm vùng tập trung có ý nghĩa thống kê như tội phạm, dịch bệnh.',
      vocab: vocab([
        'Spatial data analysis = Phân tích dữ liệu không gian',
        'Interpret = Diễn giải / Giải đoán',
        'Insight = Hiểu biết sâu sắc',
        'Exploratory spatial data analysis (ESDA) = Phân tích khám phá dữ liệu không gian',
        'Pattern = Mẫu hình / Quy luật',
        'Trend = Xu hướng',
        'Cluster = Cụm',
        'Outlier = Giá trị ngoại lai',
        'Raw data = Dữ liệu thô',
        'Spatial interpolation = Nội suy không gian',
        'Kriging = Phương pháp nội suy Kriging',
        'Inverse distance weighting (IDW) = Nội suy trọng số nghịch đảo khoảng cách',
        'Unsampled location = Vị trí chưa lấy mẫu',
        'Hotspot analysis = Phân tích điểm nóng',
        'Statistically significant = Có ý nghĩa thống kê',
        'Disease outbreak = Sự bùng phát dịch bệnh',
        'Allocate resources = Phân bổ nguồn lực',
      ]),
      questions: [
        mcq(
          'u03-p2-q1',
          'What does exploratory spatial data analysis (ESDA) involve?',
          [
            'Visualizing and summarizing spatial data to uncover patterns and trends',
            'Estimating unknown values at unsampled locations',
            'Translating addresses into coordinates',
            'Measuring the shape of the Earth',
          ],
          '"ESDA... involves visualizing and summarizing spatial data to uncover patterns and trends."',
        ),
        mcq(
          'u03-p2-q2',
          'Which of the following are common spatial interpolation techniques?',
          ['Kriging and inverse distance weighting (IDW)', 'R-trees and quadtrees', 'NDVI and SAR', 'Spatial joins and geocoding'],
          '"Common interpolation techniques include kriging and inverse distance weighting (IDW)."',
        ),
        mcq(
          'u03-p2-q3',
          'Spatial interpolation estimates unknown values at specific locations based on __________.',
          ['known data points', 'random guesses', 'satellite orbits', 'map projections'],
          '"This method estimates unknown values at specific locations based on known data points."',
        ),
        mcq(
          'u03-p2-q4',
          'What is hotspot analysis used for?',
          [
            'Identifying areas with statistically significant concentrations of a phenomenon',
            'Measuring temperature at every location',
            'Creating 3D models of buildings',
            'Correcting geometric errors in images',
          ],
          '"It helps identify areas with statistically significant concentrations of a particular phenomenon, such as crime or disease outbreaks."',
        ),
        mcq(
          'u03-p2-q5',
          'Through visualization in ESDA, analysts can identify all of the following EXCEPT __________.',
          ['satellite orbits', 'clusters', 'outliers', 'spatial distributions'],
          '"...analysts can identify clusters, outliers, and spatial distributions" – không nhắc tới quỹ đạo vệ tinh.',
        ),
      ],
    },
  ],
};

export default unit03;
