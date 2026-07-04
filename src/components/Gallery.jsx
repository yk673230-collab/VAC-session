import ImageCard from './ImageCard'
export default function Gallery({images, onImageClick}){
  return (
    <section className="container gallery-grid">
      {images.map(img=> <ImageCard key={img.id} image={img} onClick={onImageClick} />)}
    </section>
  )
}
