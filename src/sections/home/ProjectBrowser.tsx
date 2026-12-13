import { useEffect, useRef } from 'react'
import { Link } from 'react-router'
import { canvasPreviews, canvasProjects, getProjectActionLabel, type CanvasPreview } from '../../data/home-canvas'
import { keepShortWords } from '../../utils/typography'

export type ProjectBrowserView = 'catalog' | CanvasPreview | null

export function ProjectBrowser({ view, onChange }: { view: ProjectBrowserView; onChange: (view: ProjectBrowserView) => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const open = view !== null
  useEffect(() => {
    const element = dialog.current!
    if (open && !element.open) element.showModal()
    if (!open && element.open) element.close()
  }, [open])
  return <dialog ref={dialog} className={`project-browser ${view && view !== 'catalog' ? 'project-browser--preview' : ''}`} aria-labelledby="project-browser-title" onCancel={() => onChange(null)} onClose={() => onChange(null)} onClick={event => {
    if (event.target === event.currentTarget) {
      const rect = event.currentTarget.getBoundingClientRect()
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) onChange(null)
    }
  }}>
    <div className="project-browser-header">
      <h2 id="project-browser-title">{view === 'catalog' ? 'Все проекты' : view?.project.title}</h2>
      <button type="button" className="project-browser-close" aria-label="Закрыть" onClick={() => onChange(null)} autoFocus>×</button>
    </div>
    {view === 'catalog' ? <div className="project-browser-list">
      {canvasProjects.map(project => {
        const preview = canvasPreviews.find(item => item.project.id === project.id)!
        const content = <><img src={preview.src} srcSet={preview.srcSet} sizes="76px" alt="" width={692} height={555} loading="lazy" /><span><span className="project-browser-name">{keepShortWords(project.title)}</span><span className="project-browser-tags">{project.tags.join(' · ')}</span><span className="project-browser-action">{getProjectActionLabel(project)}</span></span><span aria-hidden="true">{project.destination === 'external' ? '↗' : '→'}</span></>
        return project.href?.startsWith('/')
          ? <Link key={project.id} to={project.href} state={{ fromCanvas: true }} className="project-browser-item">{content}</Link>
          : project.href
            ? <a key={project.id} href={project.href} target="_blank" rel="noopener noreferrer" className="project-browser-item">{content}</a>
            : <button type="button" key={project.id} className="project-browser-item" onClick={() => onChange(preview)}>{content}</button>
      })}
    </div> : view && <div className="project-preview-content">
      <img className="project-preview-image" src={view.src} srcSet={view.srcSet} sizes="(max-width: 890px) calc(100vw - 88px), 802px" alt={view.project.title} width={692} height={555} />
      <div className="project-preview-caption"><p>{view.project.tags.join(' · ')}</p><button type="button" onClick={() => onChange('catalog')}>Все проекты →</button></div>
    </div>}
  </dialog>
}
