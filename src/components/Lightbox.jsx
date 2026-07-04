export default function Lightbox({image,onClose}){
  if(!image) return null
  return (
    <div className="lightbox" onClick={onClose} style={{position:'fixed',inset:0,background:'rgba(0,0,0,0.8)',display:'flex',alignItems:'center',justifyContent:'center'}}>
      <img src={image.src} alt={image.alt} style={{maxHeight:'90%',maxWidth:'90%'}} />
    </div>
  )
}
