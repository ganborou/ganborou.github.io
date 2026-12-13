import type { CaseImage } from '../types/portfolio'
import { PortfolioImage } from './PortfolioImage'

export function EditorialGallery({ images }: { images: CaseImage[] }) {
  return <div className="case-gallery editorial-gallery" aria-label="Материалы проекта">
    {images.map((image, index) => <div
      key={image.src}
      className="editorial-photo"
      data-source={image.src}
    >
      <PortfolioImage
        src={image.src} alt={image.alt} width={image.width} height={image.height}
        sizes="calc(50vw - 60px)"
        loading={index < 2 ? 'eager' : 'lazy'} decoding="async"
      />
    </div>)}
  </div>
}
