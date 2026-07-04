import Navbar from '../components/Navbar'
import Gallery from '../components/Gallery'
import images from '../data/images'
export default function GalleryPage(){
  return (
    <div>
      <Navbar />
      <Gallery images={images} />
    </div>
  )
}
