import { useState } from 'react'
import { InfiniteCanvas } from '../sections/home/InfiniteCanvas'
import { ProfileSidebar } from '../sections/home/ProfileSidebar'
import { ProjectBrowser, type ProjectBrowserView } from '../sections/home/ProjectBrowser'
import '../styles/home-canvas.css'

export function HomePage() {
  const [view, setView] = useState<ProjectBrowserView>(null)
  return <div className="canvas-home">
    <InfiniteCanvas onPreview={setView} />
    <ProfileSidebar />
    <div className="canvas-toolbar">
      <span className="canvas-hint" aria-hidden="true"><span>Двигайтесь в любом направлении</span><span>↔ ↕</span></span>
      <span className="canvas-mobile-hint" aria-hidden="true"><img src="/media/home-canvas/mobile/move-horizontal.svg" alt="" /><img src="/media/home-canvas/mobile/move-vertical.svg" alt="" /></span>
      <button type="button" className="canvas-catalog-button" onClick={() => setView('catalog')}><span className="canvas-catalog-desktop-label">Все проекты <span aria-hidden="true">↗</span></span><span className="canvas-catalog-mobile-label">Смотреть списком</span></button>
    </div>
    <ProjectBrowser view={view} onChange={setView} />
  </div>
}
