export default function Favorites({items}){
  return (
    <section className="container">
      <h3>Favorites</h3>
      <div className="gallery-grid">
        {items.map(i=> <div key={i.id}><img src={i.src} alt={i.alt} /><div>{i.title}</div></div>)}
      </div>
    </section>
  )
}
