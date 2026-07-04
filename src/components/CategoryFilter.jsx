export default function CategoryFilter({categories,selected,onSelect}){
  return (
    <div>
      {categories.map(cat=> (
        <button key={cat} onClick={()=>onSelect(cat)} style={{marginRight:6,background:selected===cat? '#ddd':'transparent'}}>{cat}</button>
      ))}
    </div>
  )
}
