import { useEffect, useRef, useState } from 'react'
import Player from '@vimeo/player'

interface Props {
  src: string
  title: string
  width: number
  height: number
  sandbox?: string
  priority?: boolean
  preview?: boolean
}

export function CaseVideo({ src, title, width, height, sandbox, priority = false, preview = false }: Props) {
  const container = useRef<HTMLDivElement>(null)
  const frame = useRef<HTMLIFrameElement>(null)
  const [loaded, setLoaded] = useState(priority)
  const url = new URL(src)
  for (const [key, value] of Object.entries({ autoplay: '0', muted: '1', loop: '1', autopause: '0', playsinline: '1', preload: 'auto' })) url.searchParams.set(key, value)

  if (preview) { url.searchParams.set('background', '1'); url.searchParams.set('controls', '0') }

  useEffect(() => {
    if (loaded || !container.current) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setLoaded(true)
        observer.disconnect()
      }
    }, { rootMargin: preview ? '0px' : '900px 0px' })
    observer.observe(container.current)
    return () => observer.disconnect()
  }, [loaded, preview])

  useEffect(() => {
    if (!loaded || !frame.current || !container.current) return
    const player = new Player(frame.current)
    const onPlaying = () => { if (container.current && visible && !motion.matches && !document.hidden) container.current.dataset.playing = 'true' }
    const onBuffering = () => { if (container.current) delete container.current.dataset.playing }
    player.on('playing', onPlaying)
    player.on('bufferstart', onBuffering)
    player.on('bufferend', onPlaying)
    player.on('error', onBuffering)
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let disposed = false
    let visible = false
    let ready = false
    const syncPlayback = () => {
      if (!ready || disposed) return
      if (!visible || motion.matches || document.hidden) onBuffering()
      void (visible && !motion.matches && !document.hidden ? player.play() : player.pause()).catch(onBuffering)
    }
    // Select from the actual renditions: some clips stop at 1080p, others offer 4K.
    void (async () => {
      try {
        await player.ready()
        // Small canvas covers use Vimeo's adaptive rendition, never force 4K.
        if (preview) {
          if (!disposed) { ready = true; syncPlayback() }
          return
        }
        const qualities = await player.getQualities()
        const rank = (id: string) => id.toLowerCase().endsWith('k') ? ({ '2k': 1440, '4k': 2160, '8k': 4320 }[id.toLowerCase()] ?? parseFloat(id) * 540) : parseInt(id) || 0
        const best = [...qualities].filter(q => q.id !== 'auto').sort((a, b) => rank(b.id) - rank(a.id))[0]
        if (!disposed && best) await player.setQuality(best.id)
      } catch { /* Vimeo may restrict quality selection; keep its playable default. */ }
      if (!disposed) { ready = true; syncPlayback() }
    })()
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      syncPlayback()
    }, { threshold: 0.05 })
    observer.observe(container.current)
    motion.addEventListener('change', syncPlayback)
    document.addEventListener('visibilitychange', syncPlayback)
    return () => {
      disposed = true
      player.off('playing', onPlaying)
      player.off('bufferstart', onBuffering)
      player.off('bufferend', onPlaying)
      player.off('error', onBuffering)
      observer.disconnect()
      motion.removeEventListener('change', syncPlayback)
      document.removeEventListener('visibilitychange', syncPlayback)
      // React owns the iframe; do not let SDK.destroy remove it during StrictMode cleanup.
      void player.pause().catch(() => {})
    }
  }, [loaded, src, preview])

  return <div ref={container} className="case-video" style={{ aspectRatio: `${width} / ${height}` }}>
    {loaded && <iframe ref={frame} title={title} src={url.toString()} width={width} height={height}
      sandbox={sandbox} tabIndex={preview ? -1 : undefined} loading="eager" referrerPolicy="strict-origin-when-cross-origin"
      allow="autoplay; fullscreen; picture-in-picture; encrypted-media" allowFullScreen
      style={{ display: 'block', width: '100%', height: '100%', border: 0 }} />}
  </div>
}
