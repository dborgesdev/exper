import { useEffect, useRef, useState } from 'react'
import { comparison, formatPrice, models } from '../data/catalog'
import type { Configuration } from '../lib/links'
import { purchaseMessage } from '../lib/links'
import Contact from './Contact'

type Model = (typeof models)[number]

const summaries: Record<Configuration, string> = {
  Radio: 'Comunicação essencial via rádio HT, com o padrão de construção Exper.',
  Hybrid: 'Rádio HT e Bluetooth integrado para ampliar suas possibilidades de comunicação.',
  Connect: 'Rádio HT, Bluetooth e intercomunicação direta entre dois capacetes.',
}

function TechnologyVisual({ name }: { name: Configuration }) {
  return <div className="technology-visual technology-art grid-rows-[minmax(0,1fr)]">
    <img src={`/images/tecnologia-${name.toLowerCase()}.webp`} alt="" width={760} height={520} loading="lazy" decoding="async" />
  </div>
}

function FeatureValue({ value }: { value: boolean | string }) {
  if (value === true) return <span>Sim</span>
  if (value === false) return <span>Não</span>
  return <span>{value === '—' ? 'Não aplicável' : value}</span>
}

export default function Configurations() {
  const [selected, setSelected] = useState<Model | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const node = dialog.current
    if (!node) return
    if (selected && !node.open) node.showModal()
    if (!selected && node.open) node.close()
  }, [selected])

  useEffect(() => {
    if (!selected) return
    const y = window.scrollY
    const body = document.body
    const previous = { position: body.style.position, top: body.style.top, width: body.style.width, overflow: body.style.overflow, paddingRight: body.style.paddingRight }
    const gap = window.innerWidth - document.documentElement.clientWidth
    body.style.paddingRight = `${gap + parseFloat(getComputedStyle(body).paddingRight)}px`
    Object.assign(body.style, { position: 'fixed', top: `-${y}px`, width: '100%', overflow: 'hidden' })
    return () => {
      Object.assign(body.style, previous)
      const html = document.documentElement
      const behavior = html.style.scrollBehavior
      html.style.scrollBehavior = 'auto'
      window.scrollTo(0, y)
      html.style.scrollBehavior = behavior
    }
  }, [selected])

  function close() { dialog.current?.close() }

  return <section className="section dark lineup" id="configuracoes">
    <div className="shell lineup-layout">
      <div className="lineup-intro">
        <p className="eyebrow">A LINHA EXPER</p>
        <h2>Três configurações. <span className="highlight">Diferentes experiências.</span></h2>
        <p className="lead">O mesmo padrão de construção e acabamento, com tecnologias de comunicação para diferentes necessidades de voo.</p>
        <a className="lineup-compare" href="#comparativo">Compare as configurações <span aria-hidden="true">→</span></a>
      </div>
      <div className="model-grid grid md:grid-cols-3">
        {models.map((model, index) => <article id={`exper-${model.name.toLowerCase()}`} className="model flex flex-col" key={model.name}>
          <div className="model-stage"><TechnologyVisual name={model.name} /></div>
          <div className="model-content flex grow flex-col">
            <p className="model-index"><strong>0{index + 1}</strong><span>{model.type}</span></p>
            <h3>Exper {model.name}</h3>
            <p>{summaries[model.name]}</p>
            <div className="mt-auto flex flex-col items-start pt-2">
              <p><strong className="text-[1.375rem] text-white">{formatPrice(model.price)}</strong></p>
              <button className="model-details-button mb-3 inline-flex items-center text-sm" type="button" onClick={() => setSelected(model)}
                aria-haspopup="dialog">Conhecer Exper {model.name} <span aria-hidden="true">↗</span></button>
              <Contact className="button button-amber px-3! text-sm" message={purchaseMessage(model.name)}>
                Comprar pelo WhatsApp
              </Contact>
            </div>
          </div>
        </article>)}
      </div>
    </div>
    <dialog ref={dialog} className="configuration-dialog" aria-labelledby="configuration-dialog-title"
      onClose={() => setSelected(null)} onClick={event => { if (event.target === dialog.current) close() }}>
      {selected && <div className="configuration-dialog-body">
        <button className="configuration-dialog-close" type="button" onClick={close} aria-label="Fechar detalhes da configuração">×</button>
        <p className="eyebrow">LINHA EXPER · {selected.type}</p>
        <h2 id="configuration-dialog-title">Exper <span className="highlight">{selected.name}</span></h2>
        <p className="configuration-dialog-description">{selected.description}</p>
        <h3>Características da configuração</h3>
        <dl className="configuration-specs">
          {comparison.map(([label, ...values]) => <div key={label}>
            <dt>{label}</dt>
            <dd><FeatureValue value={values[models.findIndex(model => model.name === selected.name)]} /></dd>
          </div>)}
        </dl>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <p className="text-xl font-extrabold">{formatPrice(selected.price)}</p>
          <Contact message={purchaseMessage(selected.name)}>Comprar pelo WhatsApp</Contact>
        </div>
      </div>}
    </dialog>
  </section>
}
