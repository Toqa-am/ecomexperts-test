
export default function Button({text , onClick,added=false}) {
  return (
    <button className={added ? " custom-btn added " :" custom-btn "} onClick={onClick}>
      {text}
    </button>
  )
}
