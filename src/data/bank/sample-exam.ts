// Đề mẫu – trích từ file detienganh.docx
// Cấu trúc: Câu 1 và Câu 2, mỗi câu là 1 bài đọc + 5 câu hỏi trắc nghiệm.

import type { QuestionSet } from '../../types';
import { mcq } from '../helpers';

const sampleExam: QuestionSet[] = [
  {
    id: 'sample-01',
    source: 'sample',
    label: 'Đề mẫu – Câu 1',
    title: 'Introduction of Photogrammetry',
    unitId: 6,
    passage: [
      'Photogrammetry is a technique that allows the measurement of an object without touching it. Measurement can be performed in two and three dimensions (2D and 3D) exploiting both photograms (analogical images) acquired by traditional photogrammetric cameras and digital imagery. Although photogrammetry was born for architectural survey, it can be considered the first remote sensing technology based on the acquisition of objects’ geometric properties from photographic images. Nowadays it is widely used in topographic aerial survey and mapping, and for military purposes.',
      'The term Remote Sensing (RS) is often used instead of photogrammetry. RS is a young term, which was originally confined to working with aerial photographs and satellite images. Today, it is in synergy with photogrammetry, although it is still associated rather with image interpretation.',
      'Basic elements of traditional and digital photogrammetry are described below. The introduction gives an overview on experiences progressively matured since the beginning of the 1800s in photography, later in photogrammetry in the nineteenth century and, with the development of aeronautics, in aerial photogrammetry.',
      'The 3D coordinates of points on an object are determined by measurements made in two or more photographic images taken from different points of view: an appropriate processing of such images determines the artificial stereoscopic vision. The identification of common points on different images of the same object defines a line, or ray, of sight geometrically linking the image point to the corresponding object-point. The intersection in space of two or more of these rays determines the 3D position of the point (according to the forward intersection principle).',
    ],
    questions: [
      mcq('sample-01-q1', 'What is photogrammetry primarily used for today?', [
        'Topographic aerial survey and mapping',
        'Architectural design',
        'Remote sensing only',
        'Geological studies',
      ], '"Nowadays it is widely used in topographic aerial survey and mapping, and for military purposes."'),
      mcq('sample-01-q2', 'Remote Sensing (RS) was originally confined to working with which of the following?', [
        'Satellite images and aerial photographs',
        'Architectural blueprints',
        'Geological samples',
        'Marine exploration',
      ], '"RS... was originally confined to working with aerial photographs and satellite images."'),
      mcq('sample-01-q3', 'According to the text, what is the "forward intersection principle" used for in photogrammetry?', [
        'To determine the 3D position of a point',
        'To define the geometry of an object',
        'To enhance image resolution',
        'To adjust the color balance of images',
      ], '"The intersection in space of two or more of these rays determines the 3D position of the point (according to the forward intersection principle)."'),
      mcq('sample-01-q4', 'Photogrammetry is a technique that allows the measurement of an object without __________ it.', [
        'touching',
        'moving',
        'seeing',
        'altering',
      ], 'Câu đầu tiên của bài.'),
      mcq('sample-01-q5', 'Which statement is true about photogrammetry according to the passage?', [
        'It was initially used for architectural survey.',
        'It is the only remote sensing technology.',
        'It can only be used for 2D measurements.',
        'It was born for satellite navigation.',
      ], '"Although photogrammetry was born for architectural survey..."'),
    ],
  },
  {
    id: 'sample-02',
    source: 'sample',
    label: 'Đề mẫu – Câu 2',
    title: 'Generalization',
    unitId: 5,
    passage: [
      'Generalization is considered a necessary part of cartographic representation (Slocum et al. 2008). The use of map symbols to represent spatial features is a type of generalization; for example, the same point symbol may represent cities of different area extents. Data classification is another kind of generalization; for example, a class may consist of a group of cities of different population sizes.',
      'Change of scale is often the reason for generalization (Foerster, Stoter, and Kraak 2010). Many feature layers in the United States were digitized at a scale of 1:24,000. When mapped at a scale of 1:250,000, the same features occupy a greatly reduced amount of map space compared with the source map. As a result, map symbols become congested and may even overlap one another. The problem becomes more acute for maps that show a large variety of spatial features. How does a cartographer take care of the problem? Spatial features in close proximity may be grouped, merged, or collapsed into one single feature with a refined outline; a railroad and a highway that run parallel along a river may have to have their geometries altered to add more space between them; and the symbolization of an intersecting feature such as a bridge, an overpass, or an underpass may have to be interrupted or adjusted.',
      'The vector data model emphasizes the geometric accuracy of geospatial data in GIS, but various generalization principles may have to be applied to their geometries to intelligibly represent spatial features on a map. Preserving the integrity of geometries while accommodating the mapping needs has been a constant challenge to map makers. To help deal with the challenge, Esri introduced representations as a new symbology option. Representations offer editing tools that can modify the appearance of spatial features without altering their geometry in the database. Therefore, a river can be masked out so that a bridge can be shown over it, and a railroad can be shifted slightly to make room for a highway that runs parallel to it.',
    ],
    questions: [
      mcq('sample-02-q1', 'What is generalization in cartography?', [
        'The use of symbols and classification to represent spatial features',
        'The precise measurement of spatial features',
        'The digital mapping of geospatial data',
        'The process of increasing map detail',
      ], 'Đoạn 1: dùng ký hiệu bản đồ và phân loại dữ liệu đều là các dạng tổng quát hoá.'),
      mcq('sample-02-q2', 'Which of the following is an example of generalization mentioned in the passage?', [
        'Using the same point symbol for cities of different sizes',
        'Measuring the exact area of a city',
        'Changing the map’s scale',
        'Creating a 3D model of a city',
      ], '"...the same point symbol may represent cities of different area extents."'),
      mcq('sample-02-q3', 'Why does the change of scale often lead to the need for generalization?', [
        'It reduces the map space available for features',
        'It increases the level of detail on the map',
        'It requires more complex symbols',
        'It makes maps easier to read',
      ], '"...the same features occupy a greatly reduced amount of map space compared with the source map."'),
      mcq('sample-02-q4', 'How can cartographers deal with the problem of map symbol congestion?', [
        'By grouping, merging, or collapsing spatial features',
        'By adding more symbols',
        'By increasing the scale of the map',
        'By changing the colors of the symbols',
      ], '"Spatial features in close proximity may be grouped, merged, or collapsed into one single feature."'),
      mcq('sample-02-q5', 'Fill in the blank: "The vector data model emphasizes the geometric accuracy of geospatial data in GIS, but various generalization principles may have to be applied to their geometries to _______ spatial features on a map."', [
        'intelligibly represent',
        'accurately measure',
        'scientifically analyze',
        'digitally record',
      ], 'Câu đầu đoạn 3.'),
    ],
  },
];

export default sampleExam;
