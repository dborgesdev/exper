import { useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { colors, formatPrice, models } from '../data/catalog'
import { purchaseMessage } from '../lib/links'
import Contact from './Contact'

type Color = (typeof colors)[number]
const initial = colors[3]
const profileNames: Partial<Record<Color['image'], string>> = { 'azul-metalico': 'azul', 'preto-brilhante': 'preto' }
const profile = (color: Color, thumbnail = false) => `/images/${thumbnail ? 'mini-' : ''}perfil-${profileNames[color.image] ?? color.image}.webp`

export default function Colors() {
  const [selected, setSelected] = useState<Color>(initial)
  const [configuration, setConfiguration] = useState('')
  const model = models.find(({ name }) => name === configuration)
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
        <div className="swatches grid-cols-3 min-[480px]:grid-cols-4 lg:grid-cols-5" role="group" aria-label="Cores dos capacetes">
          {colors.map(color => <button key={color.image} type="button" onClick={() => void select(color)}
            aria-pressed={color === selected}>
            <img src={profile(color, true)} width="200" height="200" loading="lazy" alt="" />
            <span className="lg:flex lg:min-h-9 lg:items-center">{color.name}</span>
          </button>)}
        </div>
        <div className="color-actions">
          <p className="color-status" aria-live="polite">Cor selecionada: <strong>{selected.name}</strong></p>
          <div className="grid w-full gap-2.5">
            <label htmlFor="color-configuration" className="font-bold">Configuração de comunicação</label>
            <div className="relative w-full max-w-xs">
              <select id="color-configuration" value={configuration}
                onChange={event => setConfiguration(event.target.value)}
                className="min-h-12 w-full cursor-pointer appearance-none rounded-md border border-[#75818a] bg-[#09151e] py-2 pr-10 pl-3 font-semibold text-white scheme-dark hover:border-[var(--amber)] forced-colors:appearance-auto">
                <option value="" disabled>Selecione uma configuração</option>
                {models.map(({ name }) => <option key={name} value={name}>Exper {name}</option>)}
              </select>
              <span aria-hidden="true" className="pointer-events-none absolute top-1/2 right-4 size-2 -translate-y-3/4 rotate-45 border-r-2 border-b-2 border-[var(--amber)] forced-colors:hidden" />
            </div>
            <p aria-live="polite" className="min-h-9 text-3xl font-extrabold tabular-nums text-white">
              {model && formatPrice(model.price)}
            </p>
            {model
              ? <Contact className="button button-amber px-3! text-sm" message={purchaseMessage(model.name, selected.name)}>Comprar pelo WhatsApp</Contact>
              : <button type="button" className="button border-[#75818a]! text-[#c5ced5]" disabled>
                Comprar pelo WhatsApp <span aria-hidden="true">↗</span>
              </button>}
          </div>
        </div>
      </div>
    </div>
  </section>
}
