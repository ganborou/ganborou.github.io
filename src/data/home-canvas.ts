import { projectTitles } from './project-titles'
import canvasImages from './canvas-images.generated.json'

export interface CanvasProject {
  id: string
  title: string
  tags: string[]
  /** Only confirmed destinations belong here. Missing destinations open the preview. */
  href?: string
  hoverVideo?: string
  autoplayPreview?: boolean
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
  { id: 'animatics', title: projectTitles['animatics'], tags: ['Анимация', 'After Effects'], destination: 'internal', href: '/projects/animatics' },
  { id: 'cultural-marathon', title: projectTitles['cultural-marathon'], tags: ['Спецпроект'], destination: 'internal', href: '/projects/cultural-marathon' },
  { id: 'ministry-of-culture', title: projectTitles['ministry-of-culture'], tags: ['Сайт'], destination: 'internal', href: '/projects/ministry-of-culture' },
  { id: 'volna', title: projectTitles['volna'], tags: ['Сайт'], destination: 'internal', href: '/projects/volna' },
  { id: 'charmer', title: projectTitles['charmer'], tags: ['Мерч', 'Типографика', 'Анимация'], destination: 'internal', href: '/projects/charmer' },
  { id: 'digital-lesson', title: projectTitles['digital-lesson'], tags: ['Арт-дирекшен', 'Спецпроект'], destination: 'internal', href: '/projects/digital-lesson' },
  { id: 'poster-experiments', title: projectTitles['poster-experiments'], tags: ['Постеры', 'Вектор', 'AI'], destination: 'internal', href: '/projects/poster-experiments' },
  { id: 'party-posters', title: projectTitles['party-posters'], tags: ['Постеры', 'Вектор', 'AI'], destination: 'internal', href: '/projects/party-posters' },
  { id: 'lovemachine', title: projectTitles['lovemachine'], tags: ['Мерч', 'Иллюстрация'], destination: 'internal', href: '/projects/lovemachine' },
  { id: 'digital-love', title: projectTitles['digital-love'], tags: ['Анимация', 'Арт'], destination: 'internal', href: '/projects/digital-love', hoverVideo: '/media/home-canvas/digital-love-hover.mp4', autoplayPreview: true },
  { id: 'ghost-in-the-shell', title: projectTitles['ghost-in-the-shell'], tags: ['Арт-дирекшен', 'Стайлинг', 'Продюсирование съёмки'], destination: 'editorial', href: '/projects/ghost-in-the-shell' },
  { id: 'reality', title: projectTitles['reality'], tags: ['Постеры', 'Вектор'], destination: 'external', href: 'https://www.behance.net/gallery/240928091/Reality-Check-Sticker-Set' },
  { id: 'animated-announcement', title: projectTitles['animated-announcement'], tags: ['Анимация', 'After Effects'], destination: 'external', href: 'https://www.instagram.com/reel/DYZ5RhaMLog/', hoverVideo: '/media/home-canvas/luch-hover.mp4', autoplayPreview: true },
  { id: 'avito-finance', title: projectTitles['avito-finance'], tags: ['Сайт'], destination: 'external', href: 'https://www.behance.net/gallery/251155559/Avito-Finance-Website' },
  { id: 'sber-sound', title: projectTitles['sber-sound'], tags: ['Спецпроект'], destination: 'external', href: 'https://www.behance.net/gallery/188175923/Sberzvuks-New-Year-Special-Project-Website' },
  { id: 'mental-health', title: projectTitles['mental-health'], tags: ['Постер', 'Вектор'], destination: 'external', href: 'https://www.behance.net/gallery/240953149/Mental-Health-Posters-Set' },
  { id: 'club-zine', title: projectTitles['club-zine'], tags: ['Вёрстка', 'Графический дизайн'], destination: 'external', href: 'https://www.behance.net/gallery/240928263/KLUB-Zine' },
  { id: 'nagori', title: projectTitles['nagori'], tags: ['Раскадровка', 'Съёмка', 'Сценарий'], destination: 'external', href: 'https://www.youtube.com/watch?v=59QVXaMZY0s', hoverVideo: '/media/home-canvas/nagori-cut.mp4', autoplayPreview: true },
  { id: 'industrial', title: projectTitles['industrial'], tags: ['Продюсирование', 'Арт-дирекшен', 'Стайлинг'], destination: 'editorial', href: '/projects/industrial' },
  { id: 'cyber-renaissance', title: projectTitles['cyber-renaissance'], tags: ['Постер', 'Вектор'], destination: 'external', href: 'https://www.behance.net/gallery/240954361/Cyber-Reality-Renaissance-Posters' },
  { id: 'concrete', title: projectTitles['concrete'], tags: ['Продюсирование', 'Арт-дирекшен', 'Стайлинг'], destination: 'editorial', href: '/projects/concrete' },
  { id: 'new-year-cards', title: projectTitles['new-year-cards'], tags: ['Иллюстрация', 'Вектор'], destination: 'external', href: 'https://www.behance.net/gallery/159916631/Christmas-Cards-Set' },
  { id: 'onboarding', title: projectTitles['onboarding'], tags: ['Продукт', 'Проектирование', 'AB-тесты'], destination: 'internal', href: '/projects/onboarding' },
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
  placeholder: '',
  project: canvasProjects.find(project => project.id === projectId)!,
  video: projectId === 'animatics'
    ? `/media/home-canvas/animatics-case-${index === 0 ? '4' : '5'}.mp4`
    : canvasProjects.find(project => project.id === projectId)!.hoverVideo,
  autoplay: projectId === 'animatics' || canvasProjects.find(project => project.id === projectId)!.autoplayPreview,
  vimeo: undefined as string | undefined,
  videoFit: 'cover' as 'cover' | 'contain',
  src: index === 10 ? '/media/home-canvas/digital-love-first-frame.webp' : `/media/home-canvas/preview-${String(index + 1).padStart(2, '0')}-hq-960.webp`,
  srcSet: index === 10 ? '/media/home-canvas/digital-love-first-frame.webp 720w' : [480, 960, 1440, 2076].map(width => `/media/home-canvas/preview-${String(index + 1).padStart(2, '0')}-hq-${width}.webp ${width}w`).join(', '),
}))

canvasPreviews.push({
  ...canvasPreviews[4], id: 'preview-charmer-type',
  video: '/media/home-canvas/charmer-type.mp4', autoplay: true, videoFit: 'contain',
  src: '/media/home-canvas/charmer-type-poster.webp',
  srcSet: '/media/home-canvas/charmer-type-poster.webp 1280w',
})
// A distinct poster cover fills the row without repeating Cultural Marathon.
canvasPreviews.push({
  ...canvasPreviews[7], id: 'preview-party-addition-13',
  src: '/media/projects/party-posters/addition-13-960.webp',
  srcSet: [480, 960, 1440].map(width => `/media/projects/party-posters/addition-13-${width}.webp ${width}w`).join(', '),
})
// Use the extra slot for a second Lesson cover instead of repeating Avito.
canvasPreviews.push({
  ...canvasPreviews[5], id: 'preview-digital-lesson-video',
  vimeo: 'https://player.vimeo.com/video/1192429201',
  autoplay: true,
})
canvasPreviews.push({
  ...canvasPreviews[3], id: 'preview-volna-video',
  video: '/media/home-canvas/volna-alternate.mp4', autoplay: true,
  src: '/media/home-canvas/volna-alternate-poster.webp',
  srcSet: '/media/home-canvas/volna-alternate-poster.webp 1160w',
})

// Small responsive covers and inline placeholders are shared by the canvas and catalog.
const optimizedImages: Record<string, { src: string; srcSet: string; placeholder: string }> = canvasImages
for (const preview of canvasPreviews) {
  Object.assign(preview, optimizedImages[preview.id])
  if (preview.video) preview.video = preview.video.replace('/home-canvas/', '/home-canvas/optimized/')
}

export type CanvasPreview = (typeof canvasPreviews)[number]

// Lead with websites, special projects and posters. Editorials sit in rows
// 5–7, away from the opening viewport and the immediate vertical wrap seam.
// The fourth column completes each row outside the initial viewport.
// Video covers never share an edge, including across both wrap seams.
// All three Volna covers are separated, including diagonal neighbours.
export const canvasArrangement = [
  1, 17, 8, 2,
  35, 6, 7, 9,
  27, 15, 18, 10,
  13, 14, 4, 12,
  25, 22, 20, 0,
  24, 16, 32, 21,
  23, 34, 28, 19,
  3, 30, 29, 31,
  33, 26, 5, 11,
]
