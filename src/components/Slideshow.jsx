import { useState, useEffect } from 'react'
export default function Slideshow({images, interval=3000}){
  const [index,setIndex]=useState(0)
  useEffect(()=>{
    const id=setInterval(()=>setIndex(i=> (i+1)%images.length), interval)
    return ()=>clearInterval(id)
  },[images,interval])
  if(!images.length) return null
  return <img src={images[index].src} alt={images[index].alt} />
}
