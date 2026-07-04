import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Slideshow from '../components/Slideshow'
import images from '../data/images'
export default function Home(){
  return (
    <div>
      <Navbar />
      <Hero />
      <div className="container">
        <Slideshow images={images} />
      </div>
    </div>
  )
}
