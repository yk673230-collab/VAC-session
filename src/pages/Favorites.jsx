import Navbar from '../components/Navbar'
import Favorites from '../components/Favorites'
import images from '../data/images'
export default function FavoritesPage(){
  const favs = images.slice(0,2)
  return (
    <div>
      <Navbar />
      <Favorites items={favs} />
    </div>
  )
}
