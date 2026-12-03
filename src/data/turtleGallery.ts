export interface TurtlePhoto {
  id: string;
  title: string;
  subtitle: string;
  location: string;
  aspectLabel: string;
  lensSpec: string;
  src: string;
  alt: string;
  defaultCaption: string;
  story: string;
}

export const TURTLE_GALLERY: TurtlePhoto[] = [
  {
    id: 'sunglasses-towel',
    title: 'Солнечные очки и полосатый лён',
    subtitle: 'Морская черепаха на послеполуденном пляже',
    location: 'Песчаная бухта',
    aspectLabel: '4:3',
    lensSpec: '35 mm · f/2.8 · ISO 100',
    src: '/src/assets/images/sunbathing_turtle_1796267300204.jpg',
    alt: 'Зелёная морская черепаха в маленьких черепаховых очках загорает на полосатом льняном полотенце на золотом песке у океана',
    defaultCaption: 'Не беспокоить до заката',
    story:
      'Главная героиня серии: зелёная морская черепаха устроилась на полосатом льняном полотенце с винтажными очками на носу, пока прибой лениво шумит на фоне.',
  },
  {
    id: 'wooden-sunbed',
    title: 'Шезлонг и соломенная шляпа',
    subtitle: 'Сухопутная черепаха на деревянном лежаке',
    location: 'Южный берег',
    aspectLabel: '4:3',
    lensSpec: '50 mm · f/2.0 · ISO 160',
    src: '/src/assets/images/turtle_sunbed_beach_1796267389657.jpg',
    alt: 'Сухопутная черепаха вытянулась на миниатюрном деревянном шезлонге с полосатой подушкой и маленькой соломенной шляпой на песчаном пляже',
    defaultCaption: 'Пляжный режим активирован',
    story:
      'Идеальный курортный баланс: миниатюрный деревянный лежак, мягкая полосатая подушка и соломенная шляпа под золотым послеобеденным солнцем.',
  },
  {
    id: 'coastal-boulder',
    title: 'Тёплый прибрежный валун',
    subtitle: 'Полуденные ванны у изумрудной воды',
    location: 'Каменистая заводь',
    aspectLabel: '1:1',
    lensSpec: '85 mm · f/2.2 · ISO 200',
    src: '/src/assets/images/turtle_basking_rock_1796267389733.jpg',
    alt: 'Черепаха греется на тёплом прибрежном камне с лишайником, подняв голову к солнечным лучам на фоне изумрудной воды',
    defaultCaption: 'Ловлю солнечные лучи',
    story:
      'Природный ритуал тепла: прогретый солнцем валун с ярким лишайником и спокойная изумрудная рябь воды на заднем плане.',
  },
];
