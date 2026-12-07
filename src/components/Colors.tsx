import { useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { colors } from '../data/catalog'
import { colorMessage } from '../lib/links'
import Contact from './Contact'

type Color = (typeof colors)[number]
const initial = colors[3]
const profileNames: Partial<Record<Color['image'], string>> = { 'azul-metalico': 'azul', 'preto-brilhante': 'preto' }
const profile = (color: Color, thumbnail = false) => `/images/${thumbnail ? 'mini-' : ''}perfil-${profileNames[color.image] ?? color.image}.webp`

export default function Colors() {
  const [selected, setSelected] = useState<Color>(initial)
  const [{ displayed, previous }, setStage] = useState<{ displayed: Color; previous: Color }>({
    displayed: initial,
    previous: initial,
  })
  const request = useRef(0)

  async function select(color: Color) {
    const id = ++request.current
    setSelected(color)
    const image = new Image()
    image.src = profile(color)
    try { await image.decode() } catch { /* The stage exposes an image error if the request fails. */ }
    if (id !== request.current) return
    setStage(current => current.displayed === color
      ? current
      : { displayed: color, previous: current.displayed })
  }

  return <section className="section dark colors-section" id="cores">
    <div className="shell split items-center">
      <div className="color-stage" style={{ '--product-tone': displayed.swatch } as CSSProperties}>
        {previous !== displayed && <img key={`previous-${displayed.image}`} className="color-under"
          src={profile(previous)} alt="" width="760" height="760" loading="lazy" />}
        <img key={displayed.image} className="color-front" src={profile(displayed)}
          alt={`Capacete Exper na cor ${displayed.name.toLowerCase()}`} width="760" height="760" loading="lazy" />
      </div>
      <div className="color-copy">
        <p className="eyebrow">PERSONALIZAÇÃO</p>
        <h2>Seu voo. <span className="highlight">Seu estilo.</span></h2>
        <p className="lead">Escolha entre diferentes cores e acabamentos da linha Exper. Pinturas especiais também podem ser avaliadas sob consulta.</p>
        <div className="swatches" role="group" aria-label="Cores dos capacetes">
          {colors.map(color => <button key={color.image} type="button" onClick={() => void select(color)}
            aria-pressed={color === selected}>
            <img src={profile(color, true)} width="200" height="200" loading="lazy" alt="" />
            <span>{color.name}</span>
          </button>)}
        </div>
        <div className="color-actions">
          <p className="color-status" aria-live="polite">Cor selecionada: <strong>{selected.name}</strong></p>
          <Contact message={colorMessage(selected.name)}>Consultar opções de cores</Contact>
        </div>
      </div>
    </div>
  </section>
}
