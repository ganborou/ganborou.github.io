import { CaseVideo } from '../../components/CaseVideo'
import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router'
import { keepShortWords } from '../../utils/typography'
import { canvasArrangement, canvasPreviews, getProjectActionLabel, type CanvasPreview } from '../../data/home-canvas'

const STORAGE_KEY = 'portfolio-canvas-position-v2'
const MOBILE_STORAGE_KEY = 'portfolio-canvas-mobile-position-v1'
const COLUMNS = 4
const ROWS = canvasArrangement.length / COLUMNS
const modulo = (value: number, period: number) => ((value % period) + period) % period

const previewTimers = new WeakMap<HTMLVideoElement, number>()
const previewFrames = new WeakMap<HTMLVideoElement, number>()

function stopPreview(card: HTMLElement, force = false) {
  const video = card.querySelector('video')
  if (!video || (!force && video.dataset.autoplay === 'true' && card.style.visibility === 'visible')) return
  clearTimeout(previewTimers.get(video))
  previewTimers.delete(video)
  const callback = previewFrames.get(video)
  if (callback !== undefined) video.cancelVideoFrameCallback(callback)
  previewFrames.delete(video)
  delete video.dataset.playing
  // Retain the playback position; repeated seeks while dragging forced costly decodes.
  if (!video.paused) video.pause()
}

function playPreview(card: HTMLElement) {
  const video = card.querySelector('video')
  if (!video || card.style.visibility !== 'visible' || document.hidden || video.dataset.failed ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    card.querySelector('img')?.dataset.loaded !== 'true' ||
    (video.dataset.autoplay !== 'true' && card.closest('[data-dragging="true"]')) ||
    !video.paused || previewTimers.has(video)) return
  // A tile passing through the viewport should not start another download/decoder.
  previewTimers.set(video, window.setTimeout(() => {
    previewTimers.delete(video)
    if (card.style.visibility !== 'visible' || document.hidden) return
    if (!video.getAttribute('src')) video.src = video.dataset.src!
    video.muted = true
    void video.play().catch(() => { delete video.dataset.playing })
  }, 160))
}

function revealPreview(video: HTMLVideoElement) {
  const card = video.parentElement!
  const reveal = () => {
    previewFrames.delete(video)
    if (card.style.visibility === 'visible' && !video.paused && video.readyState >= 2) video.dataset.playing = 'true'
  }
  if (card.style.visibility !== 'visible' || document.hidden) { stopPreview(card, true); return }
  // "playing" can fire before the first frame is presented, especially on Safari.
  const previous = previewFrames.get(video)
  if (previous !== undefined) video.cancelVideoFrameCallback(previous)
  if (typeof video.requestVideoFrameCallback === 'function') {
    previewFrames.set(video, video.requestVideoFrameCallback(reveal))
  } else {
    requestAnimationFrame(() => requestAnimationFrame(reveal))
  }
}

export function InfiniteCanvas({ onPreview }: { onPreview: (preview: CanvasPreview) => void }) {
  const surface = useRef<HTMLElement>(null)
  const dragged = useRef(false)

  useLayoutEffect(() => {
    const root = surface.current!
    const tiles = Array.from(root.querySelectorAll<HTMLElement>('.canvas-card'))
    const records = tiles.map(tile => ({ tile, img: tile.querySelector('img')!, video: tile.querySelector('video'), visible: false, nearby: false }))
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let width = 0, height = 0, tileWidth = 0, tileHeight = 0
    let x = 0, y = 0, targetX = 0, targetY = 0
    let frame = 0, saveTimer = 0, lastFrame = 0
    let velocityX = 0, velocityY = 0
    let pointer: { id: number; startX: number; startY: number; x: number; y: number; time: number } | null = null
    let mobile = window.matchMedia('(max-width: 767px)').matches
    const initialPosition = () => mobile ? { x: 227 / 319.16, y: 106 / 255.45 } : { x: 48 / 512, y: 120 / 410 }
    function readPosition() {
      try {
        const saved = JSON.parse(sessionStorage.getItem(mobile ? MOBILE_STORAGE_KEY : STORAGE_KEY) ?? 'null')
        if (saved && Number.isFinite(saved.x) && Number.isFinite(saved.y)) return { x: saved.x as number, y: saved.y as number }
      } catch { /* Private browsing may disable storage. */ }
      return initialPosition()
    }
    let position = readPosition()

    function save() {
      if (!tileWidth) return
      try { sessionStorage.setItem(mobile ? MOBILE_STORAGE_KEY : STORAGE_KEY, JSON.stringify({ x: x / tileWidth, y: y / tileHeight })) } catch { /* Optional persistence. */ }
    }

    function draw() {
      // One DOM node per cover. Wrapping coordinates recycles nodes without
      // cloning links or growing the page as the visitor explores it.
      const dpr = window.devicePixelRatio || 1
      const snap = (value: number) => Math.round(value * dpr) / dpr
      records.forEach((record, index) => {
        const { tile, img, video } = record
        const left = modulo((index % COLUMNS) * tileWidth - x + tileWidth, COLUMNS * tileWidth) - tileWidth
        const top = modulo(Math.floor(index / COLUMNS) * tileHeight - y + tileHeight, ROWS * tileHeight) - tileHeight
        const w = `${snap(left + tileWidth) - snap(left)}px`
        const h = `${snap(top + tileHeight) - snap(top)}px`
        if (tile.style.width !== w) tile.style.width = w
        if (tile.style.height !== h) tile.style.height = h
        tile.style.transform = `translate3d(${snap(left)}px, ${snap(top)}px, 0)`
        const visible = left < width && left + tileWidth > 0 && top < height && top + tileHeight > 0
        const changed = visible !== record.visible || !tile.style.visibility
        record.visible = visible
        if (changed) {
          tile.style.visibility = visible ? 'visible' : 'hidden'
          tile.tabIndex = visible ? 0 : -1
          if (!visible) stopPreview(tile, true)
          else if (video?.dataset.autoplay === 'true') playPreview(tile)
        }
        record.nearby = left < width + tileWidth * .5 && left + tileWidth > -tileWidth * .5 && top < height + tileHeight * .5 && top + tileHeight > -tileHeight * .5
        const sizes = `${Math.ceil(tileWidth)}px`
        if (record.nearby && img.sizes !== sizes) img.sizes = sizes
      })
      // Queue the visible posters before any surrounding tiles or video requests.
      for (const visiblePass of [true, false]) {
        for (const { img, visible, nearby } of records) {
          if (visible !== visiblePass || !nearby || img.dataset.requested) continue
          img.dataset.requested = 'true'
          img.fetchPriority = visible ? 'high' : 'low'
          img.srcset = img.dataset.srcset!
          img.src = img.dataset.src!
        }
      }
    }

    function animate(time: number) {
      const elapsed = Math.min(32, lastFrame ? time - lastFrame : 16.67)
      lastFrame = time
      if (!pointer && !reducedMotion.matches) {
        targetX += velocityX * elapsed
        targetY += velocityY * elapsed
        const friction = Math.pow(0.9, elapsed / 16.67)
        velocityX *= friction
        velocityY *= friction
      }
      const easing = reducedMotion.matches || pointer ? 1 : 1 - Math.pow(0.76, elapsed / 16.67)
      x += (targetX - x) * easing
      y += (targetY - y) * easing
      // Rebase both the current and target coordinates together: no visible reset.
      const wrapX = Math.floor(x / (COLUMNS * tileWidth)) * COLUMNS * tileWidth
      const wrapY = Math.floor(y / (ROWS * tileHeight)) * ROWS * tileHeight
      x -= wrapX; targetX -= wrapX
      y -= wrapY; targetY -= wrapY
      draw()
      if (Math.abs(targetX - x) + Math.abs(targetY - y) > 0.1 || Math.abs(velocityX) + Math.abs(velocityY) > 0.01) {
        frame = requestAnimationFrame(animate)
      } else {
        x = targetX; y = targetY
        velocityX = velocityY = 0
        frame = 0; lastFrame = 0
        draw()
        save()
      }
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(animate)
    }

    function resize() {
      if (tileWidth) position = { x: x / tileWidth, y: y / tileHeight }
      width = root.clientWidth; height = root.clientHeight
      if (mobile !== (width < 768)) {
        save()
        mobile = width < 768
        position = readPosition()
      }
      tileWidth = mobile ? width * 319.16 / 393 : Math.max(360, width * 512 / 1440)
      tileHeight = tileWidth * 410 / 512
      x = targetX = position.x * tileWidth
      y = targetY = position.y * tileHeight
      velocityX = velocityY = 0
      root.style.setProperty('--tile-width', `${tileWidth}px`)
      root.style.setProperty('--tile-height', `${tileHeight}px`)
      draw()
    }

    function wheel(event: WheelEvent) {
      if (event.ctrlKey) return // Preserve browser pinch-to-zoom.
      event.preventDefault()
      velocityX = velocityY = 0
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? height : 1
      targetX += (event.shiftKey && !event.deltaX ? event.deltaY : event.deltaX) * unit
      targetY += (event.shiftKey && !event.deltaX ? 0 : event.deltaY) * unit
      schedule()
      clearTimeout(saveTimer)
      saveTimer = window.setTimeout(save, 200)
    }

    function down(event: PointerEvent) {
      if (!event.isPrimary || event.button !== 0) return
      velocityX = velocityY = 0
      targetX = x; targetY = y
      dragged.current = false
      pointer = { id: event.pointerId, startX: event.clientX, startY: event.clientY, x: event.clientX, y: event.clientY, time: event.timeStamp }
    }

    function move(event: PointerEvent) {
      if (!pointer || event.pointerId !== pointer.id) return
      if (!dragged.current && Math.hypot(event.clientX - pointer.startX, event.clientY - pointer.startY) < 7) return
      if (!dragged.current) {
        root.setPointerCapture(event.pointerId)
        root.focus({ preventScroll: true })
        root.dataset.dragging = 'true'
        tiles.forEach(tile => stopPreview(tile))
        dragged.current = true
      }
      const dx = pointer.x - event.clientX, dy = pointer.y - event.clientY
      const dt = Math.max(8, event.timeStamp - pointer.time)
      targetX += dx; targetY += dy
      velocityX = Math.max(-2.5, Math.min(2.5, dx / dt))
      velocityY = Math.max(-2.5, Math.min(2.5, dy / dt))
      pointer = { ...pointer, x: event.clientX, y: event.clientY, time: event.timeStamp }
      schedule()
    }

    function up(event: PointerEvent) {
      if (!pointer || event.pointerId !== pointer.id) return
      if (event.type === 'pointercancel' || event.timeStamp - pointer.time > 80 || reducedMotion.matches) velocityX = velocityY = 0
      pointer = null
      root.dataset.dragging = 'false'
      if (root.hasPointerCapture(event.pointerId)) root.releasePointerCapture(event.pointerId)
      if (dragged.current) schedule()
      save()
    }

    function key(event: KeyboardEvent) {
      if (event.altKey || event.metaKey || event.ctrlKey) return
      const steps: Record<string, [number, number]> = {
        ArrowLeft: [-tileWidth * 0.65, 0], ArrowRight: [tileWidth * 0.65, 0],
        ArrowUp: [0, -tileHeight * 0.65], ArrowDown: [0, tileHeight * 0.65],
        PageUp: [0, -height * 0.8], PageDown: [0, height * 0.8],
      }
      if (!steps[event.key] && event.key !== 'Home') return
      event.preventDefault()
      root.focus({ preventScroll: true })
      velocityX = velocityY = 0
      if (event.key === 'Home') {
        const start = initialPosition()
        targetX = start.x * tileWidth; targetY = start.y * tileHeight
      } else {
        targetX += steps[event.key][0]; targetY += steps[event.key][1]
      }
      schedule()
    }

    function syncPlayback() {
      tiles.forEach(tile => {
        if (document.hidden || reducedMotion.matches) stopPreview(tile, true)
        else if (tile.querySelector('video[data-autoplay="true"]')) playPreview(tile)
      })
    }
    document.addEventListener('visibilitychange', syncPlayback)
    reducedMotion.addEventListener('change', syncPlayback)
    const observer = new ResizeObserver(resize)
    observer.observe(root)
    document.body.classList.add('has-infinite-canvas')
    resize()
    root.addEventListener('wheel', wheel, { passive: false })
    root.addEventListener('pointerdown', down)
    root.addEventListener('pointermove', move)
    root.addEventListener('pointerup', up)
    root.addEventListener('pointercancel', up)
    root.addEventListener('keydown', key)
    window.addEventListener('pagehide', save)
    return () => {
      save()
      cancelAnimationFrame(frame)
      clearTimeout(saveTimer)
      observer.disconnect()
      document.removeEventListener('visibilitychange', syncPlayback)
      reducedMotion.removeEventListener('change', syncPlayback)
      tiles.forEach(tile => stopPreview(tile, true))
      document.body.classList.remove('has-infinite-canvas')
      root.removeEventListener('wheel', wheel)
      root.removeEventListener('pointerdown', down)
      root.removeEventListener('pointermove', move)
      root.removeEventListener('pointerup', up)
      root.removeEventListener('pointercancel', up)
      root.removeEventListener('keydown', key)
      window.removeEventListener('pagehide', save)
    }
  }, [])

  return <main
    ref={surface} id="main-content" className="infinite-canvas" tabIndex={0}
    aria-label="Поле проектов" aria-describedby="canvas-instructions"
    onDragStart={event => event.preventDefault()}
    onClickCapture={event => {
      if (dragged.current && event.detail !== 0) { event.preventDefault(); event.stopPropagation() }
    }}
  >
    <p id="canvas-instructions" className="visually-hidden">Перемещайте поле в любом направлении: колёсиком, трекпадом, перетаскиванием или стрелками клавиатуры. Кнопка «Все проекты» открывает полный список работ.</p>
    {canvasArrangement.map(index => {
      const preview = canvasPreviews[index]
      const { project } = preview
      const contents = <>
        <img data-src={preview.src} data-srcset={preview.srcSet} width={692} height={555} alt="" draggable={false} decoding="async" onLoad={event => {
          const img = event.currentTarget
          if (img.currentSrc.startsWith('data:')) return
          img.dataset.loaded = 'true'
          if (preview.autoplay) playPreview(img.parentElement!)
        }} style={preview.videoFit === 'contain' ? { objectFit: 'contain', background: '#000000' } : undefined} />
        {preview.video && <video
          className="canvas-card-video" data-src={preview.video}
          style={{ objectFit: preview.videoFit }}
          data-autoplay={preview.autoplay ? 'true' : undefined}
          muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1}
          onPlaying={event => revealPreview(event.currentTarget)}
          onWaiting={event => { delete event.currentTarget.dataset.playing }}
          onError={event => {
            delete event.currentTarget.dataset.playing
            event.currentTarget.dataset.failed = 'true'
          }}
        />}
        {preview.vimeo && <div className="canvas-card-vimeo" aria-hidden="true">
          <CaseVideo src={preview.vimeo} title={`${project.title} — видеообложка`} width={1260} height={720} preview />
        </div>}
        <span className="canvas-card-overlay">
          <span className="canvas-card-title">{keepShortWords(project.title)}</span>
          <span className="canvas-card-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</span>
          <span className="canvas-card-action">{getProjectActionLabel(project)} →</span>
        </span>
      </>
      const props = {
        className: 'canvas-card', 'aria-label': project.title, 'data-preview': preview.id,
        style: { backgroundImage: `url("${preview.placeholder}")`, backgroundSize: preview.videoFit === 'contain' ? 'contain' : 'cover', backgroundColor: preview.videoFit === 'contain' ? '#000' : undefined },
        onPointerEnter: (event: React.PointerEvent<HTMLElement>) => { if (event.pointerType === 'mouse') playPreview(event.currentTarget) },
        onPointerLeave: (event: React.PointerEvent<HTMLElement>) => stopPreview(event.currentTarget),
        onFocus: (event: React.FocusEvent<HTMLElement>) => playPreview(event.currentTarget),
        onBlur: (event: React.FocusEvent<HTMLElement>) => stopPreview(event.currentTarget),
      }
      return project.href?.startsWith('/')
        ? <Link {...props} key={preview.id} to={project.href} state={{ fromCanvas: true }}>{contents}</Link>
        : project.href
          ? <a {...props} key={preview.id} href={project.href} target="_blank" rel="noopener noreferrer">{contents}</a>
          : <button {...props} key={preview.id} type="button" onClick={() => onPreview(preview)}>{contents}</button>
    })}
  </main>
}
