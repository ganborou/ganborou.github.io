import type { CaseImage } from '../types/portfolio'
import { PortfolioImage } from './PortfolioImage'

export function EditorialGallery({ images }: { images: CaseImage[] }) {
  const lastWideIndex = images.reduce((last, image, index) => image.width > image.height ? index : last, 0)
  const singleClosingPhoto = (images.length - 1 - lastWideIndex) % 2 === 1
  return <div className="case-gallery editorial-gallery" aria-label="Материалы проекта">
    {images.map((image, index) => <div
      key={image.src}
      className={`editorial-photo${index === 0 ? ' editorial-photo--opening' : image.width > image.height ? ' editorial-photo--wide' : singleClosingPhoto && index === images.length - 1 ? ' editorial-photo--closing' : ''}`}
    >
      <PortfolioImage
        src={image.src} alt={image.alt} width={image.width} height={image.height}
        sizes={index === 0 || (singleClosingPhoto && index === images.length - 1) ? '(max-width: 1028px) 70vw, 720px' : image.width > image.height ? 'calc(100vw - 96px)' : 'calc(50vw - 60px)'}
        loading={index === 0 ? 'eager' : 'lazy'} decoding="async"
      />
    </div>)}
  </div>
}
