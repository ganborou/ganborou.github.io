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
      <span className="canvas-hint" aria-hidden="true">Двигайтесь в любом направлении ↔ ↕</span>
      <button type="button" className="canvas-catalog-button" onClick={() => setView('catalog')}>Все проекты <span aria-hidden="true">↗</span></button>
    </div>
    <ProjectBrowser view={view} onChange={setView} />
  </div>
}
