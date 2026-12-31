
export default function Variant({variant, selected, onClick}) {
  
  return (
    <button className={selected? "variant-card active":"variant-card"}  onClick={onClick}>
      {variant.image?<img src={variant.image} alt="" />:""}
      <span>{variant.name}</span>
    </button>
  )
}
