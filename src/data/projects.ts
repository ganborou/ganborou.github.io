import { projectTitles } from './project-titles'
import type { Project } from '../types/portfolio'
import ghostImages from './editorials/ghost-in-the-shell.json'
import industrialImages from './editorials/industrial.json'
import concreteImages from './editorials/concrete.json'
import volnaImages from './volna-images.json'
import ministryImages from './ministry-images.json'
import marathonImages from './cultural-marathon-images.json'
import lessonImages from './digital-lesson-images.json'
import posterImages from './poster-experiments-images.json'
import partyImages from './party-posters-images.json'
import lovemachineImages from './lovemachine-images.json'
import digitalLoveImages from './digital-love-images.json'
import redesignImages from './redesign-images.json'

const editorialSummary = 'Продумала концепцию съёмки, составила мудборды с референсами по постановке кадра и цветокоррекции, стайлборды и фейсчарт. Стилизовала съёмку, подобрала фотографа и согласовала локации и финальную ретушь.'

export const projects: Project[] = [
  {
    slug: 'ghost-in-the-shell', category: 'editorial',
    title: projectTitles['ghost-in-the-shell'],
    year: '2026',
    summary: editorialSummary,
    images: ghostImages.length ? ghostImages : [{ src: '/media/home-canvas/preview-12-hq-2076.webp', alt: 'Фото-эдиториал Ghost In The Shell — обложка', width: 2076, height: 1665 }],
  },
  {
    slug: 'industrial', category: 'editorial',
    title: projectTitles['industrial'],
    year: '2025',
    summary: editorialSummary,
    images: industrialImages.length ? industrialImages : [{ src: '/media/home-canvas/preview-26-hq-2076.webp', alt: 'Фото-эдиториал Индастриал — обложка', width: 2076, height: 1665 }],
  },
  {
    slug: 'concrete', category: 'editorial',
    title: projectTitles['concrete'],
    year: '2026',
    summary: editorialSummary,
    images: concreteImages.length ? concreteImages : [{ src: '/media/home-canvas/preview-29-hq-2076.webp', alt: 'Фото-эдиториал Бетон — обложка', width: 2076, height: 1661 }],
  },
  {
    slug: 'redesign', category: 'product',
    title: 'Редизайн Витрины подарков и внедрение дизайн-системы',
    year: '2026',
    summary: 'Процесс редизайна ключевого продукта от проведения первичных тестов с MVP, до полноценного редизайна и внедрения дизайн-системы.',
    images: redesignImages,
  },
  {
    slug: 'onboarding', category: 'product',
    title: projectTitles['onboarding'],
    year: '2025',
    summary: 'Исследование геймификаций в веб, аналитика их влияния на бизнес показатели и разработка, тестирование и внедрение встречающих механик для продукта Витрина подарков.',
    images: [],
  },
  {
    slug: 'animatics', category: 'animation',
    title: projectTitles['animatics'],
    year: '2024',
    summary: 'Все\u00a0анимации выполнены в\u00a0After Effects.\nВ\u00a0кейс входят как\u00a0анимации, созданные для\u00a0демонстрации команде разработки, так\u00a0и\u00a0для\u00a0студийных кейсов, а\u00a0также личных проектов и\u00a0тестовых заданий.',
    images: ['1009120433', '1009121789', '1009121262', '1009117995', '1009119172', '1009118455'].map((id, index) => ({
      src: `vimeo-animatics-${id}`,
      alt: `Демонстрационные аниматики — видео ${index + 1}`,
      width: 1440,
      height: 870,
      videoUrl: `https://player.vimeo.com/video/${id}?badge=0&autopause=0&autoplay=1&loop=1`,
      videoSandbox: 'allow-same-origin allow-scripts allow-pointer-lock allow-forms allow-popups allow-popups-to-escape-sandbox',
    })),
  },
  {
    slug: 'digital-love', category: 'animation',
    title: projectTitles['digital-love'],
    year: '2023',
    summary: 'Исследование того, какие формы принимает любовь в\u00a0ответ на\u00a0реалии онлайн-атомизации общества и\u00a0разрушения близких связей.\nПредметы изучения парами противопоставляются друг другу как\u00a0паттерны и\u00a0явления, присущие проживанию любовного опыта.',
    images: digitalLoveImages,
  },
  {
    slug: 'charmer', category: 'merch',
    title: projectTitles['charmer'],
    studio: 'Charmer',
    year: '2023',
    summary: 'Векторная типографика и анимация, разработанные для презентации стенда студии Charmer на конференции Letsdefine в Барселоне.',
    images: [],
  },
  {
    slug: 'lovemachine', category: 'merch',
    title: projectTitles['lovemachine'],
    year: '2022',
    summary: 'Иллюстрации и концепты мерча разработанные для серии вечеринок Lovemachine, проходящих в Санкт-Петербурге и Москве. Сотрудничество продолжается до сих пор — в формате разработки афиш и мерча.',
    images: lovemachineImages,
  },
  {
    slug: 'party-posters', category: 'posters',
    title: projectTitles['party-posters'],
    year: '‘23-24',
    summary: 'Афиши для анонсов вечеринок и рейвов, сделанные в коллаборации с клубными промоутерами и Москвы и Санкт-Петербурга. Вся графическая часть реализована мной.',
    images: partyImages,
  },
  {
    slug: 'poster-experiments', category: 'posters',
    title: projectTitles['poster-experiments'],
    year: '‘24-25',
    summary: 'Подборка постеров, созданных для участия в конкурсах и выставках, а также в рамках творческих экспериментов в области векторной иллюстрации, типографики и генеративного искусства.',
    images: posterImages,
  },
  {
    slug: 'digital-lesson', category: 'special-projects',
    title: projectTitles['digital-lesson'],
    studio: 'Sulliwan',
    year: '2025',
    summary: 'Опираясь на материалы от методистов пересобрала образовательную логику в интерактивные механики, разработала визуальную концепцию тренажёра, собрала дизайн-макеты всех страниц+адаптивные версии,\nсобрала полный UI-кит, а также произвела арт-дирекшен и валидацию работы других специалистов.',
    externalUrl: 'https://xn--h1adlhdnlo2c.xn--p1ai/lessons/ai-evolution',
    externalLabel: 'Смотреть спецпроект →',
    images: lessonImages,
  },
  {
    slug: 'cultural-marathon', category: 'special-projects',
    title: projectTitles['cultural-marathon'],
    studio: 'Sulliwan',
    year: '2024',
    summary: 'Создала визуальную концепцию и аниматик главного экрана. Вместе с другим дизайнером подготовила к вёрстке макеты и материалы для промо.',
    externalUrl: 'https://education.yandex.ru/culture',
    externalLabel: 'Смотреть спецпроект →',
    images: marathonImages,
  },
  {
    slug: 'ministry-of-culture', category: 'websites',
    title: projectTitles['ministry-of-culture'],
    studio: 'Sulliwan',
    year: '2023',
    summary: 'Произвела полный рефакторинг исходного сайта, оптимизировала структуру и навигацию, создала дизайн-концепции и защитила решение перед гос.структурой. Также за мной были сборка полного объема макетов и авторский надзор за версткой.',
    externalUrl: 'https://mk-chr.ru/',
    images: ministryImages,
  },
  {
    slug: 'volna', category: 'websites',
    title: projectTitles['volna'],
    studio: 'Sulliwan',
    year: '2024',
    summary: 'Провела брифинг с заказчиками, создала дизайн-концепции, собрала полный набор макетов, UI-кит, отрисовала иллюстрации, произвела арт-дирекшен над Motion и 3D-художниками, а также авторский надзор за версткой до выхода сайта в прод.',
    externalUrl: 'https://volnabrosko.com/',
    images: volnaImages,
  },
]
