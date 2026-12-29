const items = [
  'Otoño — Invierno 2026',
  'Hecho a mano en España',
  'Piezas numeradas',
  'Cachemira · Seda · Piel',
  'Maison Nova',
  'Envío asegurado',
]

function Row() {
  return (
    <>
      {items.map((text) => (
        <span className="marquee-item" key={text}>
          {text}
          <span className="marquee-star" aria-hidden="true">
            ✦
          </span>
        </span>
      ))}
    </>
  )
}

export default function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        <Row />
        <Row />
      </div>
    </div>
  )
}
