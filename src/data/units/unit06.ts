import type { Unit } from '../../types';
import { mcq, vocab } from '../helpers';

const unit06: Unit = {
  id: 6,
  title: 'Photogrammetry',
  titleVi: 'Đo ảnh (Trắc địa ảnh)',
  passages: [
    {
      id: 'u06-p1',
      unitId: 6,
      title: 'Photogrammetry',
      paragraphs: [
        'Photogrammetry is the science and technology of obtaining reliable measurements and accurate representations of physical objects and the environment from photographs. This technique has evolved significantly with advancements in digital photography, aerial imaging, and computer processing. Traditionally, photogrammetry has been used in fields such as topographic mapping, architecture, engineering, and archaeology. However, with recent developments, it has expanded into new applications like 3D modeling, virtual reality, and environmental monitoring.',
        'Photogrammetry involves taking overlapping images from different perspectives to capture the geometry of a subject. By analyzing these images, specialized software can reconstruct the 3D shape of the subject. This technique has become essential in Geographic Information Systems (GIS) and is also widely used in industries such as construction, forestry, and agriculture. The data obtained through photogrammetry can be used to create Digital Elevation Models (DEMs), contour maps, and 3D models of landscapes and structures.',
      ],
      summaryVi:
        'Đo ảnh là khoa học và công nghệ thu nhận phép đo tin cậy và thể hiện chính xác các vật thể, môi trường từ ảnh chụp. Truyền thống dùng trong lập bản đồ địa hình, kiến trúc, kỹ thuật, khảo cổ; nay mở rộng sang mô hình 3D, thực tế ảo, giám sát môi trường. Kỹ thuật: chụp các ảnh chồng phủ từ nhiều góc nhìn, phần mềm tái tạo hình dạng 3D. Sản phẩm: DEM, bản đồ đường đồng mức, mô hình 3D.',
      vocab: vocab([
        'Reliable measurement = Phép đo tin cậy',
        'Accurate representation = Sự thể hiện chính xác',
        'Physical object = Vật thể vật lý',
        'Digital photography = Nhiếp ảnh kỹ thuật số',
        'Aerial imaging = Chụp ảnh hàng không',
        'Topographic mapping = Lập bản đồ địa hình',
        'Archaeology = Khảo cổ học',
        '3D modeling = Mô hình hoá 3 chiều',
        'Virtual reality = Thực tế ảo',
        'Overlapping images = Các ảnh chồng phủ',
        'Perspective = Góc nhìn / Phối cảnh',
        'Reconstruct = Tái tạo / Dựng lại',
        'Forestry = Lâm nghiệp',
        'Digital Elevation Model (DEM) = Mô hình số độ cao',
        'Contour map = Bản đồ đường đồng mức',
      ]),
      questions: [
        mcq(
          'u06-p1-q1',
          'What is photogrammetry according to the passage?',
          [
            'The science and technology of obtaining reliable measurements of physical objects from photographs',
            'The science of measuring Earth’s gravity',
            'A method of navigating ships across oceans',
            'A type of database for storing maps',
          ],
          'Câu đầu đoạn 1.',
        ),
        mcq(
          'u06-p1-q2',
          'Which of the following is a NEW application of photogrammetry mentioned in the passage?',
          ['Virtual reality', 'Topographic mapping', 'Architecture', 'Archaeology'],
          'Ứng dụng mới: 3D modeling, virtual reality, environmental monitoring. Các lựa chọn còn lại là ứng dụng truyền thống.',
        ),
        mcq(
          'u06-p1-q3',
          'How does photogrammetry capture the geometry of a subject?',
          [
            'By taking overlapping images from different perspectives',
            'By touching the subject with sensors',
            'By measuring time delay of satellite signals',
            'By using a single photograph from one angle',
          ],
          '"Photogrammetry involves taking overlapping images from different perspectives to capture the geometry of a subject."',
        ),
        mcq(
          'u06-p1-q4',
          'By analyzing overlapping images, specialized software can reconstruct the __________ of the subject.',
          ['3D shape', 'color balance', 'chemical composition', 'temperature'],
          '"...specialized software can reconstruct the 3D shape of the subject."',
        ),
        mcq(
          'u06-p1-q5',
          'Which products can be created from photogrammetric data?',
          ['DEMs, contour maps, and 3D models', 'Weather forecasts', 'Satellite orbits', 'Population censuses'],
          '"...can be used to create Digital Elevation Models (DEMs), contour maps, and 3D models of landscapes and structures."',
        ),
      ],
    },
    {
      id: 'u06-p2',
      unitId: 6,
      title: 'Introduction to Photogrammetry',
      paragraphs: [
        'Photogrammetry is the technology developed for determining the geometric properties of objects from their photographic images. Photogrammetry is concerned with making measurements about position and shape of objects with the help of photographs. The American Society for Photogrammetry and Remote Sensing (ASPRS) has defined photogrammetry as “…the art, science, and technology of obtaining reliable information about physical objects and the environment through processes of recording, measuring and interpreting photographic images and patterns of recorded radiant electromagnetic energy and other phenomena”.',
        'Although both maps and aerial photographs present a ‘bird’s eye-view’ of the Earth, aerial photographs are not maps. Maps are orthogonal representations of the Earth’s surface, meaning that they are directionally and geometrically accurate (at least within the limitations imposed by projecting a 3-dimensional object into 2-dimensions). Aerial photographs, on the other hand, display a high degree of radial distortion. In other words, the topography is distorted, and until corrections are made for the distortion, measurements made from a photograph are not accurate. Nevertheless, aerial photographs are a powerful tool for studying the Earth’s environment.',
        'In the late 1800s, cameras were positioned above the Earth’s surface in balloons or kites and aeroplanes to take oblique aerial photographs of the landscape. During World War I, aerial photography played an important role in gathering information about the position and movements of enemy troops. After the war, civilian use of aerial photography from airplanes began with the systematic vertical imaging of large areas of Canada, the United States, and Europe. Many of these images were used to construct topographic and other types of reference maps of the natural and human-made features found on the Earth’s surface.',
        'Photogrammetry is useful in various fields including topographic mapping, architecture, engineering, manufacturing, quality control, police investigation, and geology. Archeologists use photogrammetry to produce plans of large or complex sites. Meteorologists use it to determine the actual wind speed of a tornado in places where objective weather data cannot be obtained. In movie production, photogrammetry is used to combine live action with computer generated imagery.',
      ],
      summaryVi:
        'Đo ảnh là công nghệ xác định tính chất hình học (vị trí, hình dạng) của vật thể từ ảnh. ASPRS định nghĩa đây là nghệ thuật, khoa học và công nghệ thu nhận thông tin tin cậy qua ghi, đo và giải đoán ảnh. Ảnh hàng không không phải bản đồ: bản đồ là hình chiếu trực giao, chính xác về hướng và hình học; ảnh hàng không có biến dạng xuyên tâm lớn. Cuối thế kỷ 19 máy ảnh được đặt trên khí cầu, diều, máy bay; trong Thế chiến I ảnh hàng không dùng để thu thập thông tin về quân địch. Ứng dụng: bản đồ địa hình, kiến trúc, điều tra, khảo cổ, khí tượng, điện ảnh.',
      vocab: vocab([
        'Geometric properties = Tính chất hình học',
        'Photographic image = Ảnh chụp',
        'Radiant electromagnetic energy = Năng lượng bức xạ điện từ',
        'Bird’s eye-view = Góc nhìn từ trên cao',
        'Aerial photograph = Ảnh hàng không',
        'Orthogonal representation = Sự thể hiện trực giao',
        'Radial distortion = Biến dạng xuyên tâm',
        'Topography = Địa hình',
        'Oblique photograph = Ảnh chụp xiên',
        'Vertical imaging = Chụp ảnh thẳng đứng',
        'Enemy troops = Quân địch',
        'Reference map = Bản đồ tham chiếu',
        'Human-made features = Các đối tượng nhân tạo',
        'Quality control = Kiểm soát chất lượng',
        'Police investigation = Điều tra của cảnh sát',
        'Meteorologist = Nhà khí tượng học',
        'Computer generated imagery (CGI) = Hình ảnh do máy tính tạo ra',
      ]),
      questions: [
        mcq(
          'u06-p2-q1',
          'Which organization defined photogrammetry as "the art, science, and technology of obtaining reliable information about physical objects..."?',
          [
            'The American Society for Photogrammetry and Remote Sensing (ASPRS)',
            'The European Space Agency (ESA)',
            'The National Geodetic Survey (NGS)',
            'The Indian Space Research Organisation (ISRO)',
          ],
          '"The American Society for Photogrammetry and Remote Sensing (ASPRS) has defined photogrammetry as..."',
        ),
        mcq(
          'u06-p2-q2',
          'Why are aerial photographs NOT maps?',
          [
            'They display a high degree of radial distortion',
            'They do not show the Earth from above',
            'They are always in black and white',
            'They are too small to use',
          ],
          '"Aerial photographs, on the other hand, display a high degree of radial distortion."',
        ),
        mcq(
          'u06-p2-q3',
          'During World War I, aerial photography played an important role in __________.',
          [
            'gathering information about the position and movements of enemy troops',
            'making movies',
            'measuring tornado wind speed',
            'navigating ships',
          ],
          '"During World War I, aerial photography played an important role in gathering information about the position and movements of enemy troops."',
        ),
        mcq(
          'u06-p2-q4',
          'In the late 1800s, where were cameras positioned to take oblique aerial photographs?',
          ['In balloons, kites and aeroplanes', 'On satellites', 'On drones', 'On tall buildings only'],
          '"...cameras were positioned above the Earth’s surface in balloons or kites and aeroplanes."',
        ),
        mcq(
          'u06-p2-q5',
          'How do meteorologists use photogrammetry?',
          [
            'To determine the actual wind speed of a tornado',
            'To produce plans of archaeological sites',
            'To combine live action with computer generated imagery',
            'To investigate crimes',
          ],
          '"Meteorologists use it to determine the actual wind speed of a tornado..."',
        ),
      ],
    },
  ],
};

export default unit06;
