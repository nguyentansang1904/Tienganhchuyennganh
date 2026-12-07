// Ngân hàng đề V2 – BÀI ĐỌC DÀI (V2_Tracdia_Baidocdai*.docx)
// Đề 01, 02, 03, 05, 06: trắc nghiệm. Đề 07–10: trả lời ngắn.
// "2 points for each correct answer."

import type { QuestionSet } from '../../types';
import { mcq, short } from '../helpers';

const longReading: QuestionSet[] = [
  {
    id: 'long-01',
    source: 'long',
    label: 'Đề 01',
    title: 'Global Positioning System',
    unitId: 8,
    passage: [
      'Global Positioning System (GPS) is a constellation of about 24 satellites which are orbiting the Earth every 12 hours at an altitude of ~20,200 km. These satellites broadcast signals, which are used to derive precise timing, location, and velocity information. The derived information can then be clubbed with other systems, such as communication devices, computers, and software to perform a variety of functions. With equipment ranging from hand-held receivers to rack-mounted electronics, the signals of GPS can be used by anyone, anytime, anywhere in the world.',
      'GPS technology consisting of space, control and user segments enables people to precisely know where they are on the surface of the Earth. Prior to GPS, positions were being established by complex procedure of relative and absolute measurements of directions and distances.',
      'Real world applications of GPS fall into following broad categories: Location: determining a basic position; Navigation: getting from one location to another; Tracking: monitoring the movement of people, animals and goods; Mapping: creating maps of the world.',
      'One of the applications of GPS gaining momentum is the Location Based Services (LBS). LBS are geoinformation services that can provide location-aware information based on the user’s current position. LBS are primarily used in emergency services. However, these are also used to provide information on nearby public resources (such as fuel stations, bus stops, ATM machines, etc.), for map and navigation services (such as in vehicles), and even for locating friends through your mobiles. GAGAN (GPS Aided Geo Augmented Navigation or GPS and Geo Augmented Navigation system) is a planned implementation of a regional Satellite Based Augmentation System (SBAS) by the Indian government. The project is being implemented by the Airport Authority of India with the help of the Indian Space Research Organisation’s (ISRO) technology and space support. Its aim is to provide navigation system for all phases of flight over the Indian airspace and in the adjoining area.',
    ],
    questions: [
      mcq('long-01-q1', 'What is GPS?', [
        'A constellation of about 24 satellites',
        'A constellation of about 4 satellites',
        'A constellation of about 14 satellites',
        'A constellation of about 10 satellites',
      ]),
      mcq('long-01-q2', 'Which segment does GPS technology NOT consist of?', [
        'Information segment',
        'Space segment',
        'Control segment',
        'User segment',
      ], 'GPS gồm 3 phân đoạn: space, control, user.'),
      mcq('long-01-q3', 'What is application of GPS?', ['Navigation', 'Communication', 'Presentation', 'Interpreting']),
      mcq('long-01-q4', 'What is NOT true about LBS?', [
        'Are only used in emergency services',
        'One of the applications of GPS gaining momentum',
        'Are geoinformation services',
        'Are primarily used in emergency services',
      ], 'LBS "primarily" (chủ yếu) dùng trong dịch vụ khẩn cấp, nhưng cũng dùng cho nhiều việc khác → "only" là sai.'),
      mcq('long-01-q5', 'What is GAGAN?', [
        'A planned implementation of a regional Satellite Based Augmentation System (SBAS) by the Indian government',
        'A planned implementation of a regional Satellite Based Augmentation System (SBAS) by the Vietnamese government',
        'A planned implementation of a regional Satellite Based Augmentation System (SBAS) by the American government',
        'A planned implementation of a regional Satellite Based Augmentation System (SBAS) by the China government',
      ]),
    ],
  },
  {
    id: 'long-02',
    source: 'long',
    label: 'Đề 02',
    title: 'The Geographic Coordinate System',
    unitId: 2,
    passage: [
      'The geographic coordinate system is the reference system for locating spatial features on the Earth’s surface. The geographic coordinate system is defined by longitude and latitude. Both longitude and latitude are angular measures: longitude measures the angle east or west from the prime meridian, and latitude measures the angle north or south of the equatorial plane.',
      'Meridians are lines of equal longitude. The prime meridian passes through Greenwich, England, and has the reading of 0°. Using the prime meridian as a reference, we can measure the longitude value of a point on the Earth’s surface as 0° to 180° east or west of the prime meridian. Meridians are therefore used for measuring location in the E–W direction. Parallels are lines of equal latitude. Using the equator as 0° latitude, we can measure the latitude value of a point as 0° to 90° north or south of the equator. Parallels are therefore used for measuring location in the N–S direction. A point location denoted by (120° W, 60° N) means that it is 120° west of the prime meridian and 60° north of the equator.',
      'The prime meridian and the equator serve as the baselines of the geographic coordinate system. The notation of geographic coordinates is therefore like plane coordinates: longitude values are equivalent to x values and latitude values are equivalent to y values. And, as with x-, y-coordinates, it is conventional in GIS to enter longitude and latitude values with positive or negative signs. Longitude values are positive in the eastern hemisphere and negative in the western hemisphere. Latitude values are positive if north of the equator, and negative if south of the equator.',
      'The angular measures of longitude and latitude may be expressed in degrees-minutes-seconds (DMS), decimal degrees (DD), or radians (rad). Given that 1 degree equals 60 minutes and 1 minute equals 60 seconds, we can convert between DMS and DD. For example, a latitude value of 45°52\'30" would be equal to 45.875° (45 + 52/60 + 30/3600). Radians are typically used in computer programs. One radian equals 57.2958°, and one degree equals 0.01745 rad.',
    ],
    questions: [
      mcq('long-02-q1', 'What is geographic coordinate system?', [
        'The reference system for locating spatial features on the Earth’s surface',
        'The reference system for locating spatial features on the Moon’s surface',
        'The reference system for locating spatial features on the Sun’s surface',
        'The reference system for locating spatial features on the Mars’s surface',
      ]),
      mcq('long-02-q2', 'What are meridians?', [
        'Lines of equal longitude',
        'Lines of equal latitude',
        'Lines of equal elevation',
        'Lines of unequal longitude',
      ]),
      mcq('long-02-q3', 'Where does the prime meridian pass through?', [
        'Greenwich, England',
        'Hon Dau, Hai Phong',
        'Paris, France',
        'Vientiane, Laos',
      ]),
      mcq('long-02-q4', 'Given that a location is (120° W, 60° N). Explain the meaning of the given coordinate.', [
        'It is 120° west of the prime meridian and 60° north of the equator.',
        'It is 120° north of the prime meridian and 60° west of the equator.',
        'It is 120° west of the equator and 60° north of the prime meridian.',
        'It is 120° east of the prime meridian and 60° south of the equator.',
      ], 'Lưu ý: đề gốc ghi toạ độ (112° W, 34° S) nhưng các phương án lại nói về 120° W, 60° N – đã sửa cho khớp với bài đọc.'),
      mcq('long-02-q5', 'What are the possible measurements of the angular of longitude and latitude?', [
        'DMS, DD and rad',
        'Only DMS and DD',
        'Only DMS and rad',
        'Only DD and rad',
      ]),
    ],
  },
  {
    id: 'long-03',
    source: 'long',
    label: 'Đề 03',
    title: 'Geographic Information System',
    unitId: 9,
    passage: [
      'Geographic Information System (GIS) integrates hardware, software, and data for capturing, managing, analysing, and displaying all forms of geographically referenced information. GIS has been defined based on its different aspects i.e. the tools, the organisation and the spatial database.',
      'GIS allows us to view, understand, question, interpret, and visualise data in many ways that reveal relationships, patterns, and trends in the form of maps, globes, reports, and charts. A GIS helps you answer questions and solve problems by looking at your data in a way that is quickly understood and easily shared. The components of GIS include: the computer systems, the software, spatial data, data management and analysis procedures, and the people to operate the GIS. Data forms the major component of GIS. With recent developments in remote sensing and GPS technologies, large volume of high resolution data is widely available at affordable cost. The remote sensing data and GPS data are used as input in GIS. Computer hardware and software components are required for data entry, data storage, data processing, and analysis and also for producing outputs. GIS is of no use if people and the organisations in which they work are not properly oriented towards GIS.',
      'Finally, the information generated in GIS is communicated through network. GIS has been traditionally used as a tool for generating outputs helping in decision making process for urban planning, management of natural resources, natural hazard assessment and management, environmental management and many more. Recently, GIS has been used for emergency planning, logistics and transportation related analysis, crime analysis, business and service planning, government and public services, analysis of genome sequences on DNA, etc. Internet has also been exploited to disseminate geographic information to the general public resulting into a new breed of specialised GIS generally known as Web GIS.',
    ],
    questions: [
      mcq('long-03-q1', 'What does GIS integrate?', [
        'Hardware, software and data',
        'Hardware and software',
        'Hardware and data',
        'Software and data',
      ]),
      mcq('long-03-q2', 'What is NOT the component of GIS?', ['Political system', 'The software', 'Spatial data', 'Data management']),
      mcq('long-03-q3', 'What forms the major component of GIS?', ['Data', 'People', 'Software', 'Hardware']),
      mcq('long-03-q4', 'How is the information generated in GIS communicated?', [
        'Through network',
        'Through DVD',
        'Through USB',
        'Through telephone',
      ]),
      mcq('long-03-q5', 'What is NOT true about GIS?', [
        'GIS has no application',
        'GIS has been defined based on its different aspects',
        'A GIS helps you answer questions and solve problems by looking at your data in a way that is quickly understood and easily shared',
        'GIS has been traditionally used as a tool for generating outputs helping in decision making process for urban planning and many more',
      ]),
    ],
  },
  {
    id: 'long-05',
    source: 'long',
    label: 'Đề 05',
    title: 'Remote Sensing',
    unitId: 7,
    passage: [
      'Remote sensing is the collection of data about an object from a distance. Scientists use the technique of remote sensing to monitor or measure phenomena found in the Earth’s lithosphere, biosphere, hydrosphere, and atmosphere. Humans and many other types of animals accomplish this task with aid of eyes or by the sense of smell or hearing. Remote sensing is usually done with the help of mechanical device known as remote sensor. This device has greatly improved ability to receive and record information about an object without having any physical contact with them. Often, these sensors are positioned away from the object of interest by using helicopters, planes, and satellites. Most remote sensing devices record information about an object by measuring an object’s transmission of electromagnetic energy from reflecting and radiating surfaces.',
      'Remote sensing sensors record different amount of radiation that is reflected or emitted from different earth surface features and reproduce it in form of an image. Remote sensing provides synoptic view of the earth surface by virtue of recording interactions of Earth surface features with electromagnetic radiation. These interactions are recorded in remote sensing images in the form of some numerical information. When the remote sensing data is generated employing Sun’s energy it is known as passive remote sensing. In the other type i.e. active remote sensing, remote sensors, such as radars, send radiation themselves and collect the signal returned back to them from Earth surface features. Based on the factors, such as portion of the electromagnetic spectrum used and the number of bands, sensors are generally categorised into optical and microwave:',
      '• Optical sensors: These operate in the region between 0.3 and 15 μm of the electromagnetic spectrum. • Microwave sensors: These operate in the microwave region of the electromagnetic spectrum (EMS). Optical remote sensing is further classified as panchromatic RS, multispectral RS, superspectral RS, hyperspectral RS and thermal RS.',
    ],
    questions: [
      mcq('long-05-q1', 'What is remote sensing?', [
        'The collection of data about an object from a distance',
        'The collection of data about an object from everywhere',
        'The collection of data about a star',
        'The collection of data about an object from a very short distance',
      ]),
      mcq('long-05-q2', 'What do scientists use the technique of remote sensing to do?', [
        'Monitor or measure phenomena found in the Earth’s lithosphere, biosphere, hydrosphere, and atmosphere',
        'Construct topographic and other types of reference maps of the natural and human-made features',
        'Represent and process applicable information through the development of hardware and software',
        'Provide location-aware information based on the user’s current position',
      ]),
      mcq('long-05-q3', 'What is NOT true about remote sensors?', [
        'These sensors are positioned near the object of interest',
        'Remote sensors are mechanical devices',
        'These sensors are positioned away from the object of interest',
        'Remote sensing sensors record different amount of radiation that is reflected or emitted from different earth surface features',
      ]),
      mcq('long-05-q4', 'Which region do optical sensors operate in?', [
        'Between 0.3 and 15 μm of the electromagnetic spectrum',
        'Between 0.1 and 15 μm of the electromagnetic spectrum',
        'Between 0.3 and 10 μm of the electromagnetic spectrum',
        'Between 0.3 and 20 μm of the electromagnetic spectrum',
      ]),
      mcq('long-05-q5', 'Which region do microwave sensors operate in?', [
        'In the microwave region of the electromagnetic spectrum',
        'In the visible light region of the electromagnetic spectrum',
        'In the infrared region of the electromagnetic spectrum',
        'In the UV light region of the electromagnetic spectrum',
      ]),
    ],
  },
  {
    id: 'long-06',
    source: 'long',
    label: 'Đề 06',
    title: 'Web Mapping',
    unitId: 9,
    passage: [
      'For Web mapping, the server provides maps and images through a browser (e.g., a map-based browser), which are accessed by the client for data display, data query, and mapping. In 1996, MapQuest offered the first online mapping services, including address matching and travel planning with the map output. Other mapping services were quickly set up by the USGS in 1997 and the U.S. Census Bureau in 2001. Then in 2004, NOAA introduced World Wind, a free, open-source program that allows users to overlay satellite imagery, aerial photographs, topographic maps, and GIS data on 3-D models of the Earth.',
      'Although Web mapping had become common by the early 2000s, it was not until 2005, when Google introduced Google Maps and Google Earth, that Web mapping became popular with the general public. Google Maps lets users search for an address or a business and get travel directions to the location. Google Earth displays the 3-D maps of the Earth’s surface, as the user zooms in from space down to street level (Butler 2006). Google has continued to add new features, such as street views, 3D buildings, and Google Trips, to Google Maps and Google Earth since 2005. Google has also purchased Skybox Imaging (renamed Terra Bella in 2016) to have its own up-to-date imagery. The success of Google Maps has led to comparable services from other companies including Bing Maps (formerly Microsoft Virtual Earth), Yahoo! Maps, Apple Maps, and HERE (co-owned by Audi, BMW, and Daimler).',
      'The popularity of Web mapping has broken down the barriers to the public use of geospatial data and technologies, which in turn has led to other developments such as mashup mapping, collaborative Web mapping, volunteered geographic information, and geosocial data exploration.',
    ],
    questions: [
      mcq('long-06-q1', 'For Web mapping, how does the server provide maps and images?', [
        'Through a browser',
        'Through a desktop application',
        'Through a dedicated application',
        'Through non-spatial query',
      ]),
      mcq('long-06-q2', 'When were other mapping services set up by the U.S. Census Bureau?', ['2001', '1997', '1996', '2004']),
      mcq('long-06-q3', 'What is NOT true about World Wind?', [
        'A commercial program',
        'An open-source program',
        'Was introduced by NOAA',
        'Allows users to overlay satellite imagery, aerial photographs, topographic maps, and GIS data on 3-D models of the Earth',
      ], 'World Wind là chương trình miễn phí, mã nguồn mở – không phải thương mại.'),
      mcq('long-06-q4', 'When did Web mapping become popular with the general public?', ['2005', '2004', '2003', '2002']),
      mcq('long-06-q5', 'Which map service is NOT mentioned in the passage?', ['OpenStreetMap', 'Bing Maps', 'Yahoo! Maps', 'Apple Maps']),
    ],
  },
  {
    id: 'long-07',
    source: 'long',
    label: 'Đề 07',
    title: 'Hierarchy of Reference Systems',
    unitId: 4,
    passage: [
      'When talking about reference systems it is useful to distinguish between the three concepts coordinate system, reference system and reference frame. Coordinate systems are the central mathematical element of any geodetic reference system. The choice of a coordinate system in three dimensions requires the definition of its origin (three elements), the orientation of the axes (three elements), and the scale. It is convenient and common practice to choose orthonormal base vectors and the same scale along all three axes.',
      'A reference system consists of the adopted coordinate system and, in addition, of a set of constants, models and parameters, that are required in order to achieve a certain degree of generality or idealisation. This additional set could be necessary, for example, in order to deal with tectonic plate motion, tides and the earth’s response to tides, it could define the constants of a reference ellipsoid or the parameters of a reference gravity field. Since positioning and navigation are global activities, nowadays, it is important that the same set of definitions is used everywhere. Thus, internationally adopted conventions are necessary. The International Earth Rotation Service (IERS), a joint service of the International Association of Geodesy (IAG) and of the International Astronomical Union (IAU) prepares the definition of so-called conventional reference systems and of their implementation (McCarthy, 1996). The conventional international celestial reference system (ICRS) is adopted by IAG and IAU, the conventional terrestrial reference system (CTRS) by IAG.',
      'Finally, a reference frame contains all elements required for the materialization of a reference system in real world. In the case of space fixed or celestial frames it is essentially an adopted catalogue of celestial objects such as stars or quasars, in the case of a terrestrial frame it is the catalogue of coordinates of terrestrial points (stations, observatories) as well as of their velocities. The catalogues are chosen to be consistent with the conventions of the corresponding reference system. As already said, it makes sense to introduce a hierarchy of three levels of reference systems: space fixed systems, earth fixed systems and local or horizontal systems.',
    ],
    questions: [
      short('long-07-q1', 'What is the definition of coordinate systems?', 'Coordinate systems are the central mathematical element of any geodetic reference system.'),
      short('long-07-q2', 'What is needed when choosing a coordinate system in three dimensions?', 'The definition of its origin (three elements), the orientation of the axes (three elements), and the scale.'),
      short('long-07-q3', 'What does the word "that" in the second paragraph refer to?', 'A set of constants, models and parameters.'),
      short('long-07-q4', 'Why are internationally adopted conventions necessary?', 'Because positioning and navigation are global activities, so the same set of definitions must be used everywhere.'),
      short('long-07-q5', 'How are the catalogues chosen?', 'The catalogues are chosen to be consistent with the conventions of the corresponding reference system.'),
    ],
  },
  {
    id: 'long-08',
    source: 'long',
    label: 'Đề 08',
    title: 'Space-fixed Reference Systems (Celestial Reference Systems – CRS)',
    unitId: 4,
    passage: [
      'They are an approximation of an inertial system. Their purpose is twofold. Celestial objects such as stars or quasars take a fixed position on the celestial sphere. After correction for proper motion their direction can be expressed by two (fixed) coordinates (kinematic part of a CRS).',
      'Definition of the coordinate system: As origin either the barycentre of the solar system is chosen or the mass centre of the earth. For our further discussion we only consider the geocentric definition. This choice implies that the coordinate triad is accelerated. Its acceleration is mainly caused by the gravitational attraction of sun and moon on the earth. The system is not truly inertial. The base vectors are denoted here eᵢ, i = 1,2,3 ("i" for inertial) with e₁ and e₂ defining the {x, y}-plane and e₃ the z-axis. The {x, y}-plane of a CRS could either be chosen to coincide with the plane of the ecliptic, i.e. the orbit plane of the earth about the sun, or with the equator plane of the earth. Here the latter definition is adopted. The x-axis, i.e. base vector e₁, points in the direction of the vernal equinox. It is the line of intersection between ecliptic and equator plane.',
      'The z-axis, base vector e₃, points into the direction of the mean rotation axis of the earth. The y-axis completes a right-handed system. In eᵢ the direction to any object/event is expressed by the two angles right ascension α (angle in the equator plane counted from e₁) and declination δ (elevation angle counted from the equator plane).',
      'In the past the realization of a CRS has been conducted solely by astronomical methods. In recent years very long baseline interferometry (VLBI) and the ESA satellite HIPPARCOS provided a completely new set of catalogue information, unprecedented in terms of the number of objects, their position accuracy and internal consistency.',
    ],
    questions: [
      short('long-08-q1', 'What is the brief description of celestial reference systems?', 'An approximation of an inertial system.'),
      short(
        'long-08-q2',
        'How many ways are there to choose the {x, y}-plane of a CRS?',
        'Two (the plane of the ecliptic or the equator plane of the earth).',
        'Đáp án gốc ghi "Three" nhưng bài đọc chỉ nêu 2 cách (ecliptic hoặc equator) – đã sửa.',
      ),
      short('long-08-q3', 'Where is the origin of the CRS located?', 'At the barycentre of the solar system or the mass centre of the earth.'),
      short('long-08-q4', 'What is the main purpose of VLBI?', 'It provides a new set of catalogue information for the realization of a CRS.'),
      short('long-08-q5', 'Where does the third base vector point to?', 'The direction of the mean rotation axis of the earth.'),
    ],
  },
  {
    id: 'long-09',
    source: 'long',
    label: 'Đề 09',
    title: 'Earth-fixed Reference Systems (Terrestrial Reference Systems – TRS)',
    unitId: 4,
    passage: [
      'They serve the description of the position of points on the earth’s surface or, in the case of navigation, that of the motion of a vehicle on the earth’s surface or close to it. On the other hand it implies that such a system can provide a framework for global geophysical monitoring and consequently play a prominent role in earth system studies.',
      'Definition of the coordinate system: The origin of the coordinate system is the geocentre. The geocentre is thereby defined as the centre of mass of the earth including oceans and atmosphere. The base vectors are denoted eₑ, e = 1,2,3 ("e" for earth-fixed). Again, the base vectors e₁ and e₂ define the {x, y}-plane, e₃ defines the z-axis. The {x, y}-plane coincides with a conventional equatorial plane of the earth. The base vector e₁ lies by definition in the Greenwich meridian plane. The base vector e₃ corresponds to the mean position during 1900 to 1905 of the rotation axis of the earth. This terrestrial pole is denoted conventional terrestrial pole (CTP) or IERS reference pole (IRP). Finally, e₂ completes the right-handed system. Its evolution in time will not change its orientation relative to the crust, i.e. it will have no residual global rotation with respect to the crust (McCarthy, 1996). The coordinate triad is accompanied by a mean earth ellipsoid with semi-major axis a = 6 378 137.0 m and flattening f = 1 / 298.257 222 101. It allows an easy conversion of cartesian into geographical coordinates.',
      'The realization of the International Terrestrial Reference System (ITRS) is denoted International Terrestrial Reference Frame (ITRF). It consists of an adopted global set of cartesian station coordinates and velocities. Almost annually a new ITRF is produced, based upon newest observations and identified as ITRF.yy, where the numbers (yy) following the designation ITRF specify the last year whose data were used for the realization of the frame. Currently the 2000 version, i.e. ITRF.00 is in preparation.',
    ],
    questions: [
      short('long-09-q1', 'What is the main purpose of TRS?', 'It describes the position of points on the earth’s surface (or the motion of a vehicle on or close to the earth’s surface).'),
      short(
        'long-09-q2',
        'Why does TRS play an important role in the studies about the earth system?',
        'Because it can provide a framework for global geophysical monitoring.',
        'Đáp án gốc ghi "Centre of mass of Earth including oceans and atmosphere" – không khớp câu hỏi, đã sửa theo bài đọc.',
      ),
      short('long-09-q3', 'What is the conventional terrestrial pole?', 'The mean position of the rotation axis of the earth during 1900 to 1905.'),
      short('long-09-q4', 'How often is ITRF generated?', 'Almost annually.'),
      short('long-09-q5', 'Where does the base vector e₃ point to?', 'The conventional terrestrial pole (CTP).'),
    ],
  },
  {
    id: 'long-10',
    source: 'long',
    label: 'Đề 10',
    title: 'Projected Coordinate Systems',
    unitId: 2,
    passage: [
      'A projected coordinate system is defined on a flat, two-dimensional surface. Unlike a geographic coordinate system, a projected coordinate system has constant lengths, angles, and areas across the two dimensions. A projected coordinate system is always based on a geographic coordinate system that is based on a sphere or spheroid.',
      'In a projected coordinate system, locations are identified by x,y coordinates on a grid, with the origin at the center of the grid. Each position has two values that reference it to that central location. One specifies its horizontal position and the other its vertical position. The two values are called the x-coordinate and y-coordinate. Using this notation, the coordinates at the origin are x = 0 and y = 0.',
      'On a gridded network of equally spaced horizontal and vertical lines, the horizontal line in the center is called the x-axis and the central vertical line is called the y-axis. Units are consistent and equally spaced across the full range of x and y. Horizontal lines above the origin and vertical lines to the right of the origin have positive values; those below or to the left have negative values. The four quadrants represent the four possible combinations of positive and negative x- and y-coordinates.',
      'A spheroid can’t be flattened to a plane any easier than a piece of orange peel can be flattened – it will rip. Representing the earth’s surface in two dimensions causes distortion in the shape, area, distance, or direction of the data. A map projection uses mathematical formulas to relate spherical coordinates on the globe to flat, planar coordinates. Different projections cause different types of distortions. Some projections are designed to minimize the distortion of one or two of the data’s characteristics. A projection could maintain the area of a feature but alter its shape.',
    ],
    questions: [
      short('long-10-q1', 'Where is the projected coordinate system defined?', 'On a flat, two-dimensional surface.'),
      short('long-10-q2', 'How is a location described on the projected coordinate system?', 'By two values: the x-coordinate and the y-coordinate on a grid.'),
      short('long-10-q3', 'What is a map projection?', 'The use of mathematical formulas to relate spherical coordinates on the globe to flat, planar coordinates.'),
      short('long-10-q4', 'What types of distortion does a map projection cause?', 'Distortion in shape, area, distance, or direction.'),
      short('long-10-q5', 'What is the main difference between a projected coordinate system and a geographic coordinate system?', 'A projected coordinate system has constant lengths, angles, and areas across the two dimensions.'),
    ],
  },
];

export default longReading;
