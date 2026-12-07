import type { Unit } from '../../types';
import { mcq, vocab } from '../helpers';

const unit04: Unit = {
  id: 4,
  title: 'Geodesy',
  titleVi: 'Trắc địa',
  passages: [
    {
      id: 'u04-p1',
      unitId: 4,
      title: 'Introduction to Geodesy',
      paragraphs: [
        'Geodesy is the scientific study of Earth’s shape, orientation in space, and gravitational field. It involves precise measurements and calculations to determine exact positions on Earth’s surface. Geodesists use geodetic coordinates, such as latitude, longitude, and height, to define locations. This field also studies Earth’s crustal movements, which help scientists understand tectonic activities and natural hazards.',
        'One of geodesy’s primary tools is the Global Navigation Satellite System (GNSS), which includes systems like GPS. GNSS provides accurate location data by analyzing satellite signals, enabling precise mapping, navigation, and surveying. Geodesy also utilizes gravimeters to measure gravity variations, which indicate changes in Earth’s mass distribution. Moreover, satellites equipped with radar or laser technology monitor changes in sea level and glacier movements.',
        'Through geodesy, researchers contribute to scientific understanding of climate change, land deformation, and seismic risks. They create models of Earth’s shape, known as geoid models, that are essential for engineering, space exploration, and various scientific applications. Ultimately, geodesy plays a crucial role in improving our understanding of Earth and ensuring the safety of our infrastructure.',
      ],
      summaryVi:
        'Trắc địa là khoa học nghiên cứu hình dạng, hướng trong không gian và trường trọng lực của Trái Đất, dùng phép đo chính xác để xác định vị trí (vĩ độ, kinh độ, độ cao). Trắc địa còn nghiên cứu chuyển động vỏ Trái Đất. Công cụ chính: GNSS (như GPS), trọng lực kế (đo biến thiên trọng lực), vệ tinh radar/laser (theo dõi mực nước biển, băng hà). Trắc địa tạo mô hình geoid, góp phần hiểu biến đổi khí hậu, biến dạng đất, rủi ro địa chấn.',
      vocab: vocab([
        'Geodesy = Trắc địa',
        'Geodesist = Nhà trắc địa',
        'Orientation = Sự định hướng',
        'Gravitational field = Trường trọng lực',
        'Geodetic coordinates = Toạ độ trắc địa',
        'Height = Độ cao',
        'Crustal movement = Chuyển động vỏ Trái Đất',
        'Tectonic activity = Hoạt động kiến tạo',
        'Natural hazard = Thiên tai / Hiểm hoạ tự nhiên',
        'Surveying = Đo đạc / Khảo sát',
        'Gravimeter = Trọng lực kế',
        'Mass distribution = Sự phân bố khối lượng',
        'Glacier = Sông băng',
        'Land deformation = Biến dạng đất',
        'Seismic risk = Rủi ro địa chấn',
        'Geoid model = Mô hình geoid',
        'Infrastructure = Cơ sở hạ tầng',
      ]),
      questions: [
        mcq(
          'u04-p1-q1',
          'What is geodesy?',
          [
            'The scientific study of Earth’s shape, orientation in space, and gravitational field',
            'The art of creating maps',
            'The study of living organisms on Earth',
            'The study of weather and climate only',
          ],
          'Câu đầu: "Geodesy is the scientific study of Earth’s shape, orientation in space, and gravitational field."',
        ),
        mcq(
          'u04-p1-q2',
          'What do geodesists use to define locations?',
          ['Latitude, longitude, and height', 'Street names and numbers', 'Colors and symbols', 'Pixels and bands'],
          '"Geodesists use geodetic coordinates, such as latitude, longitude, and height, to define locations."',
        ),
        mcq(
          'u04-p1-q3',
          'What instrument does geodesy use to measure gravity variations?',
          ['Gravimeters', 'Thermometers', 'Barometers', 'Compasses'],
          '"Geodesy also utilizes gravimeters to measure gravity variations."',
        ),
        mcq(
          'u04-p1-q4',
          'Models of Earth’s shape created by geodesists are known as __________ models.',
          ['geoid', 'raster', 'vector', 'TIN'],
          '"They create models of Earth’s shape, known as geoid models."',
        ),
        mcq(
          'u04-p1-q5',
          'According to the passage, satellites equipped with radar or laser technology monitor __________.',
          ['changes in sea level and glacier movements', 'traffic in cities', 'population growth', 'the speed of tornadoes'],
          '"...satellites equipped with radar or laser technology monitor changes in sea level and glacier movements."',
        ),
      ],
    },
    {
      id: 'u04-p2',
      unitId: 4,
      title: 'Geodesy – Definitions and History',
      paragraphs: [
        'According to the Geodetic Glossary (NGS 2009), geodesy can be defined as “The science concerned with determining the size and shape of the Earth” or “The science that locates positions on the Earth and determines the Earth’s gravity field.” It might be hard to see anything too interesting or exciting in these definitions.',
        'After all, generally speaking, the Earth is round, a fact known at least since the time of the ancient Greeks. The earliest known definitive work on this was done by Aristarchus of Samos (ca. 310-230 B.C.E.), an astronomer who worked out a geometric method to determine ratios of the distance between the Sun and the Earth with the distance between the Moon and the Earth, a method that required knowing that all three bodies were round.',
      ],
      summaryVi:
        'Theo Từ điển Trắc địa (NGS 2009), trắc địa là "khoa học xác định kích thước và hình dạng Trái Đất" hoặc "khoa học định vị các điểm trên Trái Đất và xác định trường trọng lực". Việc Trái Đất tròn đã được biết từ thời Hy Lạp cổ đại; công trình sớm nhất thuộc về nhà thiên văn Aristarchus xứ Samos (khoảng 310–230 TCN) với phương pháp hình học tính tỉ lệ khoảng cách Mặt Trời–Trái Đất và Mặt Trăng–Trái Đất.',
      vocab: vocab([
        'Glossary = Bảng thuật ngữ / Từ điển thuật ngữ',
        'Be concerned with = Liên quan đến',
        'Determine = Xác định',
        'Gravity field = Trường trọng lực',
        'Ancient Greeks = Người Hy Lạp cổ đại',
        'Definitive = Mang tính quyết định / Xác định rõ',
        'Astronomer = Nhà thiên văn học',
        'Geometric method = Phương pháp hình học',
        'Ratio = Tỉ lệ / Tỉ số',
      ]),
      questions: [
        mcq(
          'u04-p2-q1',
          'According to the Geodetic Glossary (NGS 2009), geodesy is the science concerned with determining __________.',
          ['the size and shape of the Earth', 'the age of rocks', 'the weather of the Earth', 'the population of countries'],
          '"The science concerned with determining the size and shape of the Earth."',
        ),
        mcq(
          'u04-p2-q2',
          'Since when has the fact that the Earth is round been known?',
          ['At least since the time of the ancient Greeks', 'Since the 19th century', 'Since the invention of GPS', 'Since World War I'],
          '"...the Earth is round, a fact known at least since the time of the ancient Greeks."',
        ),
        mcq(
          'u04-p2-q3',
          'Who did the earliest known definitive work on the Earth being round?',
          ['Aristarchus of Samos', 'Gerardus Mercator', 'Isaac Newton', 'Galileo Galilei'],
          '"The earliest known definitive work on this was done by Aristarchus of Samos."',
        ),
        mcq(
          'u04-p2-q4',
          'What did Aristarchus’s geometric method determine?',
          [
            'Ratios of the Sun–Earth distance to the Moon–Earth distance',
            'The exact radius of the Earth',
            'The gravity field of the Moon',
            'The position of the prime meridian',
          ],
          '"...a geometric method to determine ratios of the distance between the Sun and the Earth with the distance between the Moon and the Earth."',
        ),
        mcq(
          'u04-p2-q5',
          'Which of the following is one of the definitions of geodesy given in the passage?',
          [
            'The science that locates positions on the Earth and determines the Earth’s gravity field',
            'The science of designing and producing maps',
            'The science of taking photographs from aircraft',
            'The science of studying the stars and planets',
          ],
          'Định nghĩa thứ hai: "The science that locates positions on the Earth and determines the Earth’s gravity field."',
        ),
      ],
    },
  ],
};

export default unit04;
