export default function SearchBar({value,onChange}){
  return (
    <input aria-label="search" placeholder="Search images..." value={value} onChange={e=>onChange(e.target.value)} />
  )
}
