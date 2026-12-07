import type { Unit } from '../../types';
import { mcq, vocab } from '../helpers';

const unit05: Unit = {
  id: 5,
  title: 'Cartography',
  titleVi: 'Bản đồ học',
  passages: [
    {
      id: 'u05-p1',
      unitId: 5,
      title: 'The History of Cartographic Development',
      paragraphs: [
        'Cartography was the art and science of creating maps, an essential field that helped humans understand geography and navigate the world. Early cartographers used various tools, including compasses, sextants, and astrolabes, to gather geographic information. They relied on astronomical observations to determine positions and developed basic projection techniques to represent Earth’s curved surface on flat maps.',
        'In the 16th century, Gerardus Mercator revolutionized cartography by introducing the Mercator projection, which allowed sailors to navigate more accurately across oceans. Cartographers also depicted natural features such as mountains, rivers, and forests, as well as political boundaries and human settlements. The accuracy of maps improved with each advancement in measurement techniques and technology.',
        'Cartography played a crucial role in exploration and trade by providing explorers and merchants with detailed navigation maps. These maps supported the exchange of goods and cultural knowledge between distant regions. Over time, cartography evolved with the development of aerial photography and satellite imagery, which enabled the creation of highly detailed and accurate maps.',
      ],
      summaryVi:
        'Bản đồ học là nghệ thuật và khoa học thành lập bản đồ. Các nhà bản đồ thời kỳ đầu dùng la bàn, kính lục phân, thước trắc tinh và quan sát thiên văn để xác định vị trí, phát triển phép chiếu đơn giản. Thế kỷ 16, Gerardus Mercator tạo ra phép chiếu Mercator giúp thuỷ thủ đi biển chính xác hơn. Bản đồ hỗ trợ thám hiểm, thương mại; về sau phát triển nhờ ảnh hàng không và ảnh vệ tinh.',
      vocab: vocab([
        'Cartography = Bản đồ học',
        'Cartographer = Nhà bản đồ học',
        'Navigate = Định hướng / Dẫn đường',
        'Compass = La bàn',
        'Sextant = Kính lục phân',
        'Astrolabe = Thước trắc tinh (dụng cụ thiên văn)',
        'Astronomical observation = Quan sát thiên văn',
        'Projection technique = Kỹ thuật chiếu (bản đồ)',
        'Revolutionize = Cách mạng hoá',
        'Mercator projection = Phép chiếu Mercator',
        'Depict = Mô tả / Thể hiện',
        'Political boundary = Ranh giới hành chính / chính trị',
        'Human settlement = Khu dân cư',
        'Merchant = Thương nhân',
        'Aerial photography = Chụp ảnh hàng không',
        'Satellite imagery = Ảnh vệ tinh',
      ]),
      questions: [
        mcq(
          'u05-p1-q1',
          'Which tools did early cartographers use to gather geographic information?',
          ['Compasses, sextants, and astrolabes', 'GPS receivers and drones', 'LiDAR and radar', 'Computers and satellites'],
          '"Early cartographers used various tools, including compasses, sextants, and astrolabes."',
        ),
        mcq(
          'u05-p1-q2',
          'Who revolutionized cartography in the 16th century?',
          ['Gerardus Mercator', 'Aristarchus of Samos', 'Rouse', 'Dubuisson'],
          '"In the 16th century, Gerardus Mercator revolutionized cartography by introducing the Mercator projection."',
        ),
        mcq(
          'u05-p1-q3',
          'What did the Mercator projection allow sailors to do?',
          ['Navigate more accurately across oceans', 'Measure the depth of the ocean', 'Take aerial photographs', 'Predict the weather'],
          '"...the Mercator projection, which allowed sailors to navigate more accurately across oceans."',
        ),
        mcq(
          'u05-p1-q4',
          'Early cartographers relied on __________ observations to determine positions.',
          ['astronomical', 'satellite', 'radar', 'aerial'],
          '"They relied on astronomical observations to determine positions."',
        ),
        mcq(
          'u05-p1-q5',
          'Which statement is true according to the passage?',
          [
            'Aerial photography and satellite imagery enabled more detailed and accurate maps.',
            'Cartography had no role in trade.',
            'Map accuracy has stayed the same over time.',
            'Early maps did not show any natural features.',
          ],
          '"...cartography evolved with the development of aerial photography and satellite imagery, which enabled the creation of highly detailed and accurate maps."',
        ),
      ],
    },
    {
      id: 'u05-p2',
      unitId: 5,
      title: 'The Role of Cartography',
      paragraphs: [
        'Cartography is of fundamental importance for all geographic data characterized by a spatial attribute, i.e. datum coordinates, as it provides a possible description of the shape and size of the Earth and its natural and artificial details. The role of cartography is to map geographic facts and phenomena (e.g. places) which are identifiable by their position and which can be georeferenced, archived and referred onto maps.',
        'A cartographic map is a flat, approximate, reduced and symbolic representation of the Earth’s surface or of its parts. This is achieved according to systems, or representations, that turn ellipsoidal figures into plane figures and that, through appropriate signs, can reproduce information about the shape and measure of the ground elements, as well as the relative representation of real or abstract phenomena which can be located in space.',
      ],
      summaryVi:
        'Bản đồ học có vai trò nền tảng với mọi dữ liệu địa lý có thuộc tính không gian (toạ độ theo datum), vì nó mô tả hình dạng, kích thước Trái Đất cùng các chi tiết tự nhiên và nhân tạo. Vai trò của bản đồ học là thể hiện các sự kiện, hiện tượng địa lý có thể xác định vị trí, tham chiếu địa lý và lưu trữ lên bản đồ. Bản đồ là sự thể hiện phẳng, gần đúng, thu nhỏ và mang tính ký hiệu của bề mặt Trái Đất, chuyển hình ellipsoid thành hình phẳng.',
      vocab: vocab([
        'Fundamental importance = Tầm quan trọng cơ bản / nền tảng',
        'Spatial attribute = Thuộc tính không gian',
        'Datum = Hệ quy chiếu / Mốc trắc địa (datum)',
        'Artificial details = Các chi tiết nhân tạo',
        'Identifiable = Có thể nhận biết',
        'Georeference = Tham chiếu địa lý / Nắn chỉnh toạ độ',
        'Archive = Lưu trữ',
        'Approximate = Gần đúng',
        'Reduced = Thu nhỏ',
        'Symbolic representation = Sự thể hiện bằng ký hiệu',
        'Ellipsoidal figure = Hình ellipsoid',
        'Plane figure = Hình phẳng',
        'Abstract phenomena = Hiện tượng trừu tượng',
      ]),
      questions: [
        mcq(
          'u05-p2-q1',
          'According to the passage, what is a cartographic map?',
          [
            'A flat, approximate, reduced and symbolic representation of the Earth’s surface',
            'A three-dimensional exact copy of the Earth',
            'A photograph taken from a satellite',
            'A list of geographic coordinates',
          ],
          '"A cartographic map is a flat, approximate, reduced and symbolic representation of the Earth’s surface or of its parts."',
        ),
        mcq(
          'u05-p2-q2',
          'What is the role of cartography?',
          [
            'To map geographic facts and phenomena which are identifiable by their position',
            'To measure the gravity field of the Earth',
            'To launch navigation satellites',
            'To design computer hardware',
          ],
          '"The role of cartography is to map geographic facts and phenomena (e.g. places) which are identifiable by their position."',
        ),
        mcq(
          'u05-p2-q3',
          'Map representation systems turn __________ figures into plane figures.',
          ['ellipsoidal', 'triangular', 'rectangular', 'circular'],
          '"...systems, or representations, that turn ellipsoidal figures into plane figures."',
        ),
        mcq(
          'u05-p2-q4',
          'Why is cartography of fundamental importance for geographic data with a spatial attribute?',
          [
            'It provides a description of the shape and size of the Earth and its natural and artificial details',
            'It replaces the need for coordinates',
            'It stores data in the cloud',
            'It removes all distortions from photographs',
          ],
          '"...as it provides a possible description of the shape and size of the Earth and its natural and artificial details."',
        ),
        mcq(
          'u05-p2-q5',
          'Which word is NOT used in the passage to describe a cartographic map?',
          ['Three-dimensional', 'Flat', 'Reduced', 'Symbolic'],
          'Bản đồ được mô tả là flat, approximate, reduced, symbolic – không phải three-dimensional.',
        ),
      ],
    },
  ],
};

export default unit05;
