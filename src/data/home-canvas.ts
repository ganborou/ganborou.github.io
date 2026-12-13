export interface CanvasProject {
  id: string
  title: string
  tags: string[]
  /** Only confirmed destinations belong here. Missing destinations open the preview. */
  href?: string
  destination: 'internal' | 'external' | 'editorial'
}

export function getProjectActionLabel(project: CanvasProject): string {
  if (!project.href || project.href.startsWith('/')) return 'Смотреть кейс'
  const hostname = new URL(project.href).hostname.replace(/^www\./, '')
  if (hostname === 'behance.net') return 'Смотреть на Behance'
  if (hostname === 'youtube.com' || hostname === 'youtu.be') return 'Смотреть на Youtube'
  if (hostname === 'instagram.com') return 'Смотреть в Instagram'
  return 'Смотреть на сайте'
}

export const canvasProjects: CanvasProject[] = [
  { id: 'animatics', title: 'Аниматики для сайтов', tags: ['Анимация', 'After Effects'], destination: 'internal', href: '/projects/animatics' },
  { id: 'cultural-marathon', title: 'Культурный марафон', tags: ['Спецпроект'], destination: 'internal', href: '/projects/cultural-marathon' },
  { id: 'ministry-of-culture', title: 'Министерство культуры Чеченской республики', tags: ['Сайт'], destination: 'internal', href: '/projects/ministry-of-culture' },
  { id: 'volna', title: 'Водный комплекс VOLNA', tags: ['Сайт'], destination: 'internal', href: '/projects/volna' },
  { id: 'charmer', title: 'Мерч Charmer', tags: ['Мерч', 'Типографика', 'Анимация'], destination: 'internal', href: '/projects/charmer' },
  { id: 'digital-lesson', title: 'Яндекс Урок цифры', tags: ['Арт-дирекшен', 'Спецпроект'], destination: 'internal', href: '/projects/digital-lesson' },
  { id: 'poster-experiments', title: 'Коллекция постеров ’24–25', tags: ['Постеры', 'Вектор', 'AI'], destination: 'internal', href: '/projects/poster-experiments' },
  { id: 'party-posters', title: 'Постеры, афиши, обложки релизов', tags: ['Постеры', 'Вектор'], destination: 'internal', href: '/projects/party-posters' },
  { id: 'lovemachine', title: 'Мерч вечеринки Lovemachine', tags: ['Мерч', 'Иллюстрация'], destination: 'internal', href: '/projects/lovemachine' },
  { id: 'digital-love', title: 'Визуальное исследование: любовь', tags: ['Анимация', 'Арт'], destination: 'internal', href: '/projects/digital-love' },
  { id: 'ghost-in-the-shell', title: 'Фото-эдиториал Ghost In The Shell', tags: ['Арт-дирекшен', 'Стайлинг', 'Продюсирование съёмки'], destination: 'editorial', href: '/projects/ghost-in-the-shell' },
  { id: 'reality', title: 'Визуальное исследование: реальность', tags: ['Постеры', 'Вектор'], destination: 'external', href: 'https://www.behance.net/gallery/240928091/Reality-Check-Sticker-Set' },
  { id: 'animated-announcement', title: 'Анонс вечеринки Луч', tags: ['Анимация', 'After Effects'], destination: 'external', href: 'https://www.instagram.com/reel/DYZ5RhaMLog/' },
  { id: 'avito-finance', title: 'Авито Финансы', tags: ['Сайт'], destination: 'external', href: 'https://www.behance.net/gallery/251155559/Avito-Finance-Website' },
  { id: 'sber-sound', title: 'Сберзвук: Новый год', tags: ['Спецпроект'], destination: 'external', href: 'https://www.behance.net/gallery/188175923/Sberzvuks-New-Year-Special-Project-Website' },
  { id: 'mental-health', title: 'Серия постеров о ментальном здоровье', tags: ['Постер', 'Вектор'], destination: 'external', href: 'https://www.behance.net/gallery/240953149/Mental-Health-Posters-Set' },
  { id: 'club-zine', title: 'Зин о Клубе', tags: ['Вёрстка', 'Графический дизайн'], destination: 'external', href: 'https://www.behance.net/gallery/240928263/KLUB-Zine' },
  { id: 'nagori', title: 'Фильм Нагори', tags: ['Раскадровка', 'Съёмка', 'Сценарий'], destination: 'external', href: 'https://www.youtube.com/watch?v=59QVXaMZY0s' },
  { id: 'industrial', title: 'Фото-эдиториал Индастриал', tags: ['Продюсирование', 'Арт-дирекшен', 'Стайлинг'], destination: 'editorial', href: '/projects/industrial' },
  { id: 'cyber-renaissance', title: 'Визуальное исследование: кибер-ренессанс', tags: ['Постер', 'Вектор'], destination: 'external', href: 'https://www.behance.net/gallery/240954361/Cyber-Reality-Renaissance-Posters' },
  { id: 'concrete', title: 'Фото-эдиториал Бетон', tags: ['Продюсирование', 'Арт-дирекшен', 'Стайлинг'], destination: 'editorial', href: '/projects/concrete' },
  { id: 'new-year-cards', title: 'Новогодние открытки', tags: ['Иллюстрация', 'Вектор'], destination: 'external', href: 'https://www.behance.net/gallery/159916631/Christmas-Cards-Set' },
  { id: 'onboarding', title: 'Игровые онбординги', tags: ['Продукт', 'Проектирование', 'AB-тесты'], destination: 'internal', href: '/projects/onboarding' },
]

// Cases Table order. Multiple covers refer to one project and one destination.
const projectIds = [
  'animatics', 'cultural-marathon', 'ministry-of-culture', 'volna', 'charmer', 'digital-lesson',
  'poster-experiments', 'party-posters', 'volna', 'lovemachine', 'digital-love', 'ghost-in-the-shell',
  'poster-experiments', 'reality', 'animated-announcement', 'avito-finance', 'party-posters', 'animatics',
  'sber-sound', 'digital-love', 'party-posters', 'mental-health', 'party-posters', 'club-zine',
  'nagori', 'industrial', 'poster-experiments', 'cyber-renaissance', 'concrete', 'poster-experiments',
  'new-year-cards', 'onboarding',
]

export const canvasPreviews = projectIds.map((projectId, index) => ({
  id: `preview-${String(index + 1).padStart(2, '0')}`,
  project: canvasProjects.find(project => project.id === projectId)!,
  src: `/media/home-canvas/preview-${String(index + 1).padStart(2, '0')}-hq-960.webp`,
  srcSet: [480, 960, 1440, 2076].map(width => `/media/home-canvas/preview-${String(index + 1).padStart(2, '0')}-hq-${width}.webp ${width}w`).join(', '),
}))

export type CanvasPreview = (typeof canvasPreviews)[number]

// Lead with websites, special projects and posters. Editorials sit in rows
// 5–7, away from the opening viewport and the immediate vertical wrap seam.
// The fourth column completes each row outside the initial viewport.
export const canvasArrangement = [
  1, 2, 8, 17,
  5, 6, 7, 4,
  0, 15, 18, 9,
  13, 14, 10, 12,
  25, 19, 20, 27,
  22, 16, 11, 21,
  23, 26, 28, 24,
  3, 30, 29, 31,
]
