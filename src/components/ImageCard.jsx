export default function ImageCard({image, onClick}){
  return (
    <div className="image-card" onClick={()=>onClick && onClick(image)}>
      <img src={image.src} alt={image.alt} />
      <div>{image.title}</div>
    </div>
  )
}
