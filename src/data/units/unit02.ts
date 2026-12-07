import type { Unit } from '../../types';
import { mcq, vocab } from '../helpers';

const unit02: Unit = {
  id: 2,
  title: 'Coordinate Systems',
  titleVi: 'Hệ toạ độ',
  passages: [
    {
      id: 'u02-p1',
      unitId: 2,
      title: 'Coordinate Systems',
      paragraphs: [
        'Coordinate systems are essential frameworks that allow us to describe the position of points in space. They provide a way to represent the three-dimensional world on two-dimensional maps or digital displays. The two most commonly used coordinate systems are Cartesian and polar coordinates.',
        'Cartesian Coordinate System: The Cartesian coordinate system uses two or three perpendicular axes (x, y, and optionally z) to define a point’s location. In this system, the position of a point is given as an ordered pair (in 2D) or a triplet (in 3D), representing the distances from the axes. For example, a point P(3, 4) is located 3 units along the x-axis and 4 units along the y-axis.',
        'Polar Coordinate System: In contrast, the polar coordinate system defines a point’s position based on its distance from a reference point (the origin) and an angle measured from a reference direction. In polar coordinates, a point is represented as (r, θ), where r is the radial distance from the origin, and θ is the angle. This system is particularly useful in fields such as physics and engineering, where circular and rotational motion is analyzed.',
        'Applications of Coordinate Systems: Coordinate systems are widely used in various disciplines, including geography, computer graphics, and robotics. In geography, for example, GPS coordinates are used to pinpoint locations on the Earth’s surface. In computer graphics, coordinate systems help in rendering images and animations by defining the positions of objects in a virtual space. In robotics, understanding coordinate systems is crucial for navigation and movement. As technology advances, new coordinate systems, such as geographic coordinate systems based on latitude and longitude, are developed to better represent complex spatial relationships. Understanding these systems is fundamental for professionals in science, engineering, and many other fields.',
      ],
      summaryVi:
        'Hệ toạ độ là khung tham chiếu để mô tả vị trí điểm trong không gian. Hai hệ phổ biến: hệ Đề-các (Cartesian) dùng các trục vuông góc x, y, (z), vị trí là cặp/bộ ba số; hệ toạ độ cực (polar) xác định điểm bằng khoảng cách r tới gốc và góc θ, hữu ích trong vật lý, kỹ thuật (chuyển động tròn, quay). Ứng dụng: địa lý (toạ độ GPS), đồ hoạ máy tính, robot.',
      vocab: vocab([
        'Coordinate system = Hệ toạ độ',
        'Framework = Khung / Hệ khung tham chiếu',
        'Three-dimensional (3D) = Ba chiều',
        'Two-dimensional (2D) = Hai chiều',
        'Cartesian coordinates = Toạ độ Đề-các',
        'Polar coordinates = Toạ độ cực',
        'Perpendicular axes = Các trục vuông góc',
        'Ordered pair = Cặp số có thứ tự',
        'Triplet = Bộ ba',
        'Origin = Gốc toạ độ',
        'Reference direction = Hướng tham chiếu',
        'Radial distance = Khoảng cách xuyên tâm',
        'Rotational motion = Chuyển động quay',
        'Pinpoint = Xác định chính xác',
        'Rendering = Kết xuất (hình ảnh)',
        'Virtual space = Không gian ảo',
        'Latitude = Vĩ độ',
        'Longitude = Kinh độ',
        'Spatial relationship = Quan hệ không gian',
      ]),
      questions: [
        mcq(
          'u02-p1-q1',
          'What are the two most commonly used coordinate systems mentioned in the passage?',
          ['Cartesian and polar coordinates', 'Geographic and projected coordinates', 'UTM and State Plane', 'Local and global coordinates'],
          '"The two most commonly used coordinate systems are Cartesian and polar coordinates."',
        ),
        mcq(
          'u02-p1-q2',
          'How does the Cartesian coordinate system define a point’s location?',
          [
            'By using two or three perpendicular axes',
            'By using a distance and an angle',
            'By using latitude and longitude only',
            'By using the time delay of satellite signals',
          ],
          '"The Cartesian coordinate system uses two or three perpendicular axes (x, y, and optionally z)."',
        ),
        mcq(
          'u02-p1-q3',
          'In polar coordinates (r, θ), what does "r" represent?',
          ['The radial distance from the origin', 'The angle from the reference direction', 'The height above sea level', 'The number of axes'],
          '"...where r is the radial distance from the origin, and θ is the angle."',
        ),
        mcq(
          'u02-p1-q4',
          'The polar coordinate system is particularly useful in fields where __________ motion is analyzed.',
          ['circular and rotational', 'linear and straight', 'random and chaotic', 'vertical and horizontal'],
          '"...useful in fields such as physics and engineering, where circular and rotational motion is analyzed."',
        ),
        mcq(
          'u02-p1-q5',
          'Which statement is true about the point P(3, 4)?',
          [
            'It is located 3 units along the x-axis and 4 units along the y-axis.',
            'It is located 3 units along the y-axis and 4 units along the x-axis.',
            'Its radial distance is 3 and its angle is 4 degrees.',
            'It is a point in a three-dimensional system.',
          ],
          '"...a point P(3, 4) is located 3 units along the x-axis and 4 units along the y-axis."',
        ),
      ],
    },
    {
      id: 'u02-p2',
      unitId: 2,
      title: 'Geographic Coordinate System',
      paragraphs: [
        'A geographic coordinate system is a reference system for identifying locations on the curved surface of the earth. Locations on the earth’s surface are measured in angular units from the center of the earth relative to two planes: the plane defined by the equator and the plane defined by the prime meridian (which crosses Greenwich England).',
        'A location is therefore defined by two values: a latitudinal value and a longitudinal value. A latitude measures the angle from the equatorial plane to the location on the earth’s surface. A longitude measures the angle between the prime meridian plane and the north-south plane that intersects the location of interest. For example Colby College is located at around 45.56° North and 69.66° West.',
      ],
      summaryVi:
        'Hệ toạ độ địa lý là hệ tham chiếu xác định vị trí trên bề mặt cong của Trái Đất, đo bằng đơn vị góc từ tâm Trái Đất so với hai mặt phẳng: mặt phẳng xích đạo và mặt phẳng kinh tuyến gốc (qua Greenwich, Anh). Vĩ độ là góc tính từ mặt phẳng xích đạo; kinh độ là góc giữa mặt phẳng kinh tuyến gốc và mặt phẳng Bắc–Nam đi qua điểm cần xác định.',
      vocab: vocab([
        'Geographic coordinate system = Hệ toạ độ địa lý',
        'Reference system = Hệ quy chiếu / Hệ tham chiếu',
        'Curved surface = Bề mặt cong',
        'Angular unit = Đơn vị góc',
        'Equator = Xích đạo',
        'Equatorial plane = Mặt phẳng xích đạo',
        'Prime meridian = Kinh tuyến gốc',
        'Latitudinal value = Giá trị vĩ độ',
        'Longitudinal value = Giá trị kinh độ',
        'Intersect = Cắt / Giao nhau',
        'Location of interest = Vị trí cần xác định',
      ]),
      questions: [
        mcq(
          'u02-p2-q1',
          'What is a geographic coordinate system?',
          [
            'A reference system for identifying locations on the curved surface of the earth',
            'A flat grid used only for city maps',
            'A system for measuring the gravity of the earth',
            'A type of map projection onto a cylinder',
          ],
          'Câu đầu: "A geographic coordinate system is a reference system for identifying locations on the curved surface of the earth."',
        ),
        mcq(
          'u02-p2-q2',
          'Locations on the earth’s surface are measured in __________ units from the center of the earth.',
          ['angular', 'linear', 'metric', 'imperial'],
          '"Locations on the earth’s surface are measured in angular units from the center of the earth."',
        ),
        mcq(
          'u02-p2-q3',
          'Which city does the prime meridian cross?',
          ['Greenwich, England', 'Paris, France', 'Washington, USA', 'Hanoi, Vietnam'],
          '"...the prime meridian (which crosses Greenwich England)."',
        ),
        mcq(
          'u02-p2-q4',
          'What does latitude measure?',
          [
            'The angle from the equatorial plane to the location on the earth’s surface',
            'The angle between the prime meridian plane and the location',
            'The distance from the center of the earth',
            'The height of the location above sea level',
          ],
          '"A latitude measures the angle from the equatorial plane to the location on the earth’s surface."',
        ),
        mcq(
          'u02-p2-q5',
          'According to the passage, where is Colby College located?',
          ['About 45.56° North and 69.66° West', 'About 69.66° North and 45.56° West', 'About 45.56° South and 69.66° East', 'About 0° North and 0° East'],
          '"Colby College is located at around 45.56° North and 69.66° West."',
        ),
      ],
    },
  ],
};

export default unit02;
