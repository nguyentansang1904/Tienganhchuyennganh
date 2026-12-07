// Ngân hàng đề V2 – BÀI ĐỌC NGẮN (V2_Tracdia_Baidocngan*.docx)
// "Read the text and answer the questions. 2 points for each correct answer."

import type { QuestionSet } from '../../types';
import { short } from '../helpers';

const shortReading: QuestionSet[] = [
  {
    id: 'short-01',
    source: 'short',
    label: 'Đề 01',
    title: 'Geoinformatics and Geomatics',
    unitId: 1,
    passage: [
      'The term geoinformatics consists of two words, geo (Earth) and informatics (the study of information processing). Hence, geoinformatics can be understood as the union of Earth sciences and Informatics. We can say that Geoinformatics broadly deals with the use of information technology for collection, analysis, storage, retrieval, representation and dissemination of information about the Earth.',
      'The term ‘geoinformatics’ is believed to have come in existence just few decades back as a result of the integration of three disciplines, namely photogrammetry, remote sensing and geographic information systems.',
      'There is another term i.e. ‘geomatics’, which was first used in Canada at Laval University in the early 1980s to describe the above mentioned disciplines realising the concept that increasing potential of computing which was revolutionising surveys and representation sciences. According to the Department of Geomatics Engineering, University of Calgary, “Geomatics Engineering is a modern discipline, which integrates acquisition, modelling, analysis, and management of spatially referenced data, i.e. data identified according to their locations”.',
    ],
    questions: [
      short('short-01-q1', 'How many words does the term ‘geoinformatics’ consist of?', 'Two'),
      short('short-01-q2', 'What does Geoinformatics broadly deal with?', 'The use of information technology for collection, analysis, storage, retrieval, representation and dissemination of information about the Earth.'),
      short('short-01-q3', 'As a result of the integration of which disciplines is the term ‘geoinformatics’ believed to have come into existence?', 'Photogrammetry, remote sensing and geographic information systems.'),
      short('short-01-q4', 'When was the term “geomatics” first used in Canada?', 'In the early 1980s.'),
      short('short-01-q5', 'What is Geomatics Engineering according to the Department of Geomatics Engineering, University of Calgary?', 'Geomatics Engineering is a modern discipline, which integrates acquisition, modelling, analysis, and management of spatially referenced data.'),
    ],
  },
  {
    id: 'short-02',
    source: 'short',
    label: 'Đề 02',
    title: 'Geomatics vs Geoinformatics',
    unitId: 1,
    passage: [
      'Geomatics Industry Association of Canada (GIAC) defines geomatics “as a technology and service sector focusing on the acquisition, storage, analysis, dissemination and management of geographically referenced information for improved decision-making”.',
      'The word Geomatics is derived from the French word Géomatique, which was coined by Dubuisson, a French Photogrammetrist. The term Geomatics is more commonly used in North America whereas Geoinformatics seems to be more popular in Europe such as in Netherlands where there is a Geoinformatics Department at the famous ITC (International Institute for Aerospace Survey and Earth Sciences).',
      'Michalak (2000) considers the term ‘geomatics’ to be interchangeable with ‘geoinformatics’. However, some people are of the opinion that though both geomatics and geoinformatics include and rely heavily upon the theory and practical implications of geodesy, there is a difference in the meanings that the terms geomatics and geoinformatics convey.',
      'According to Jachimski (2001), ‘geoinformatics’ is “...the science of the gathering, processing and dissemination of information which is spatially defined within the Earth’s system”.',
    ],
    questions: [
      short('short-02-q1', 'What is the word Geomatics derived from?', 'The French word Géomatique.'),
      short('short-02-q2', 'Where is the term Geomatics more commonly used?', 'North America.'),
      short('short-02-q3', 'Where does the term Geoinformatics seem to be more popular?', 'Europe.'),
      short('short-02-q4', 'Which term does Michalak consider to be interchangeable with ‘geoinformatics’?', 'Geomatics.'),
      short('short-02-q5', 'Who defined ‘geoinformatics’ as “...the science of the gathering, processing and dissemination of information which is spatially defined within the Earth’s system”?', 'Jachimski.'),
    ],
  },
  {
    id: 'short-04',
    source: 'short',
    label: 'Đề 04',
    title: 'Datum Accuracy',
    unitId: 2,
    passage: [
      'A spatial reference system requires a datum. Datum accuracy is therefore an important topic in mapping. NAD27 was based on surveys of approximately 26,000 stations, with latitude and longitude coordinates collected at each station. To improve the accuracy of NAD27, NAD83 used a total of 250,000 stations by combining those stations from NAD27 and additional positions measured from Doppler satellite data. The subsequent updates of NAD83 have relied on GPS technology to identify locations on the Earth’s surface and incorporate them into NAD83.',
      'Each new datum represents an improved accuracy in locating points on the geographic coordinate system. This improved accuracy is important in marking land parcel boundaries, constructing roads and pipelines, and many other tasks. For many GIS users, however, datum shift is probably more important than datum accuracy. This is because a GIS project tends to involve layers from different sources, which may be based on different datums. Unless a datum or geographic transformation is made, these layers will not register correctly.',
    ],
    questions: [
      short('short-04-q1', 'What does a spatial reference system require?', 'A datum.'),
      short('short-04-q2', 'What is the purpose of NAD83?', 'To improve the accuracy of NAD27.'),
      short('short-04-q3', 'How many stations did NAD83 use to improve the accuracy of NAD27?', '250,000 stations.'),
      short('short-04-q4', 'What have the subsequent updates of NAD83 relied on to identify locations on the Earth’s surface?', 'GPS technology.'),
      short('short-04-q5', 'Why is datum shift probably more important than datum accuracy?', 'Because a GIS project tends to involve layers from different sources, which may be based on different datums.'),
    ],
  },
  {
    id: 'short-05',
    source: 'short',
    label: 'Đề 05',
    title: 'Map Scale',
    unitId: 5,
    passage: [
      'Map scale is the ratio of the map distance to the corresponding ground distance. This definition applies to different measurement units. A 1:24,000 scale map can mean that a map distance of 1 centimeter represents 24,000 centimeters (240 meters) on the ground. A 1:24,000 scale map can also mean that a map distance of 1 inch represents 24,000 inches (2000 feet) on the ground. Regardless of its measurement unit, 1:24,000 is a larger map scale than 1:100,000 and the same spatial feature (e.g., a town) appears larger on a 1:24,000 scale map than on a 1:100,000 scale map. Some cartographers consider maps with a scale of 1:24,000 or larger to be large-scale maps.',
      'Map scale should not be confused with spatial scale, a term commonly used in natural resource management. Spatial scale refers to the size of area or extent. Unlike map scale, spatial scale is not rigidly defined. A large spatial scale simply means that it covers a larger area than a small spatial scale. A large spatial scale to an ecologist is, therefore, a small map scale to a cartographer.',
    ],
    questions: [
      short('short-05-q1', 'What is the ratio of the map distance to the corresponding ground distance?', 'Map scale.'),
      short('short-05-q2', 'How many centimeters does a map distance of 1 centimeter represent on a 1:24,000 scale map?', '24,000 centimeters.'),
      short('short-05-q3', 'How does the same spatial feature appear on a 1:24,000 scale map in comparison with a 1:100,000 scale map?', 'Larger.'),
      short('short-05-q4', 'What does spatial scale refer to?', 'The size of area or extent.'),
      short('short-05-q5', 'How is spatial scale different from map scale?', 'Spatial scale is not rigidly defined.'),
    ],
  },
  {
    id: 'short-06',
    source: 'short',
    label: 'Đề 06',
    title: 'Elements of the Raster Data Model',
    unitId: 3,
    passage: [
      'A raster is also called a grid or an image in GIS. Raster is adopted in this chapter. A raster represents a continuous surface, but for data storage and analysis, a raster is divided into rows, columns, and cells. Cells are also called pixels with images. The origin of rows and columns is typically at the upper-left corner of the raster. Rows function as y-coordinates and columns as x-coordinates. Each cell in the raster is explicitly defined by its row and column position.',
      'Raster data represent points with single cells, lines with sequences of neighboring cells, and polygons with collections of contiguous cells. Although the raster data model lacks the vector model’s precision in representing the location and boundary of spatial features, it has the distinct advantage of having fixed cell locations (Tomlin 1990). In computing algorithms, a raster can be treated as a matrix with rows and columns, and its cell values can be stored in a two-dimensional array and handled as an arrayed variable in code. Raster data are therefore much easier to manipulate, aggregate, and analyze than vector data.',
    ],
    questions: [
      short('short-06-q1', 'What is a raster also called?', 'A grid or an image.'),
      short('short-06-q2', 'What are cells also called?', 'Pixels.'),
      short('short-06-q3', 'Where is the origin of rows and columns typically?', 'At the upper-left corner of the raster.'),
      short('short-06-q4', 'What do raster data represent points with?', 'Single cells.'),
      short('short-06-q5', 'In computing algorithms, what can a raster be treated as?', 'A matrix (with rows and columns).'),
    ],
  },
  {
    id: 'short-07',
    source: 'short',
    label: 'Đề 07',
    title: 'Projection Types',
    unitId: 2,
    passage: [
      'Because maps are flat, some of the simplest projections are made onto geometric shapes that can be flattened without stretching their surfaces. These are called developable surfaces. Some common examples are cones, cylinders, and planes. A map projection systematically projects locations from the surface of a spheroid to representative positions on a flat surface using mathematical algorithms.',
      'The first step in projecting from one surface to another is creating one or more points of contact. Each contact is called a point (or line) of tangency. A planar projection is tangential to the globe at one point.',
      'Tangential cones and cylinders touch the globe along a line. If the projection surface intersects the globe instead of merely touching its surface, the resulting projection is a secant rather than a tangent case. Whether the contact is tangent or secant, the contact points or lines are significant because they define locations of zero distortion. Lines of true scale are often referred to as standard lines. In general, distortion increases with the distance from the point of contact.',
      'Many common map projections are classified according to the projection surface used: conic, cylindrical, or planar.',
    ],
    questions: [
      short('short-07-q1', 'What type of surface is a map?', 'Flat.'),
      short('short-07-q2', 'What is the name of geometric shapes that can be flattened without stretching their surfaces?', 'Developable surfaces.'),
      short('short-07-q3', 'What tool does a map projection use to project a spheroid to a flat surface?', 'Mathematical algorithms.'),
      short('short-07-q4', 'What is the type of map projection that touches a spheroid?', 'Tangent.'),
      short('short-07-q5', 'What is the type of map projection that intersects a spheroid?', 'Secant.'),
    ],
  },
  {
    id: 'short-08',
    source: 'short',
    label: 'Đề 08',
    title: 'Conic Projections',
    unitId: 2,
    passage: [
      'The most simple conic projection is tangent to the globe along a line of latitude. This line is called the standard parallel. The meridians are projected onto the conical surface, meeting at the apex, or point, of the cone.',
      'Parallel lines of latitude are projected onto the cone as rings. The cone is then cut along any meridian to produce the final conic projection, which has straight converging lines for meridians and concentric circular arcs for parallels. The meridian opposite the cut line becomes the central meridian.',
      'In general, the further you get from the standard parallel, the more distortion increases. Thus, cutting off the top of the cone produces a more accurate projection. You can accomplish this by not using the polar region of the projected data. Conic projections are used for mid-latitude zones that have an east–west orientation.',
      'Somewhat more complex conic projections contact the global surface at two locations. These projections are called secant projections and are defined by two standard parallels. It is also possible to define a secant projection by one standard parallel and a scale factor. The distortion pattern for secant projections is different between the standard parallels than beyond them. Generally, a secant projection has less overall distortion than a tangent projection. On still more complex conic projections, the axis of the cone does not line up with the polar axis of the globe. These types of projections are called oblique.',
      'The representation of geographic features depends on the spacing of the parallels. When equally spaced, the projection is equidistant north–south but neither conformal nor equal area. An example of this type of projection is the Equidistant Conic projection. For small areas, the overall distortion is minimal. On the Lambert Conic Conformal projection, the central parallels are spaced more closely than the parallels near the border, and small geographic shapes are maintained for both small-scale and large-scale maps.',
    ],
    questions: [
      short('short-08-q1', 'What does the conic projection map the spheroid onto?', 'A conic (conical) surface.'),
      short('short-08-q2', 'How are the latitude lines drawn on the map?', 'As rings.'),
      short('short-08-q3', 'Where do the meridian lines meet?', 'At the apex, or point, of the cone.'),
      short('short-08-q4', 'What is the name of the meridian opposite the cut?', 'The central meridian.'),
      short('short-08-q5', 'How does the distortion change when you get further from the standard parallel?', 'The distortion increases.'),
    ],
  },
  {
    id: 'short-09',
    source: 'short',
    label: 'Đề 09',
    title: 'Cylindrical Projections',
    unitId: 2,
    passage: [
      'Like conic projections, cylindrical projections can also have tangent or secant cases. The Mercator projection is one of the most common cylindrical projections, and the equator is usually its line of tangency. Meridians are geometrically projected onto the cylindrical surface, and parallels are mathematically projected. This produces graticular angles of 90 degrees. The cylinder is cut along any meridian to produce the final cylindrical projection. The meridians are equally spaced, while the spacing between parallel lines of latitude increases toward the poles. This projection is conformal and displays true direction along straight lines. On a Mercator projection, rhumb lines, lines of constant bearing, are straight lines, but most great circles are not.',
      'For more complex cylindrical projections the cylinder is rotated, thus changing the tangent or secant lines.',
      'Transverse cylindrical projections such as the Transverse Mercator use a meridian as the tangential contact or lines parallel to meridians as lines of secancy. The standard lines then run north–south, along which the scale is true.',
      'Oblique cylinders are rotated around a great circle line located anywhere between the equator and the meridians. In these more complex projections, most meridians and lines of latitude are no longer straight.',
    ],
    questions: [
      short('short-09-q1', 'Where does the Mercator projection touch the spheroid?', 'The equator.'),
      short('short-09-q2', 'How are the meridians displayed on the Mercator projection?', 'As parallel straight lines.'),
      short('short-09-q3', 'What is the main characteristic of the Mercator (cylindrical) projection?', 'It is conformal and displays true direction along straight lines.'),
      short('short-09-q4', 'How are the meridians arranged in the Mercator projection?', 'Equally spaced.'),
      short('short-09-q5', 'How are the parallels arranged in the Mercator projection?', 'The spacing between them increases toward the poles.'),
    ],
  },
  {
    id: 'short-10',
    source: 'short',
    label: 'Đề 10',
    title: 'Planar Projections',
    unitId: 2,
    passage: [
      'Planar projections project map data onto a flat surface touching the globe. A planar projection is also known as an azimuthal projection or a zenithal projection. This type of projection is usually tangent to the globe at one point but may be secant, also. The point of contact may be the North Pole, the South Pole, a point on the equator, or any point in between. This point specifies the aspect and is the focus of the projection. The focus is identified by a central longitude and a central latitude. Possible aspects are polar, equatorial, and oblique.',
      'Directions from the focus are accurate. Great circles passing through the focus are represented by straight lines; thus the shortest distance from the center to any other point on the map is a straight line. Patterns of area and shape distortion are circular about the focus. For this reason, azimuthal projections accommodate circular regions better than rectangular regions. Planar projections are used most often to map polar regions. Some planar projections view surface data from a specific point in space. The point of view determines how the spherical data is projected onto the flat surface. The perspective from which all locations are viewed varies between the different azimuthal projections. The perspective point may be the center of the earth, a surface point directly opposite from the focus, or a point external to the globe, as if seen from a satellite or another planet.',
    ],
    questions: [
      short('short-10-q1', 'Where does a planar projection draw map features?', 'Onto a flat surface touching the globe.'),
      short('short-10-q2', 'What is the alternative name of a planar projection?', 'An azimuthal projection or a zenithal projection.'),
      short('short-10-q3', 'Which regions are planar projections most often used for?', 'Polar regions.'),
      short('short-10-q4', 'Where can the tangent point of a planar projection be?', 'The North Pole, the South Pole, a point on the equator, or any point in between.'),
      short('short-10-q5', 'Where is the perspective point in a planar projection?', 'It may be the center of the earth, a surface point directly opposite from the focus, or a point external to the globe.'),
    ],
  },
];

export default shortReading;
