import { useEffect, useRef, useState } from 'react'
import { comparison, models } from '../data/catalog'
import type { Configuration } from '../lib/links'
import { configurationMessage } from '../lib/links'
import Contact from './Contact'

type Model = (typeof models)[number]

const summaries: Record<Configuration, string> = {
  Radio: 'Comunicação essencial via rádio HT, com o padrão de construção Exper.',
  Hybrid: 'Rádio HT e Bluetooth integrado para ampliar suas possibilidades de comunicação.',
  Connect: 'Rádio HT, Bluetooth e intercomunicação direta entre dois capacetes.',
}

function TechnologyVisual({ name }: { name: Configuration }) {
  return <div className={`technology-visual technology-visual-${name.toLowerCase()}`} role="img"
    aria-label={name === 'Radio' ? 'Representação de ondas de rádio HT' : name === 'Hybrid'
      ? 'Representação de rádio HT e Bluetooth integrados' : 'Representação de comunicação bidirecional entre dois capacetes'}>
    {name === 'Radio' && <svg viewBox="0 0 320 210" aria-hidden="true">
      <circle className="technology-glow" cx="160" cy="109" r="52" />
      <path className="technology-wave" d="M108 56a74 74 0 0 0 0 106M212 56a74 74 0 0 1 0 106M82 31a109 109 0 0 0 0 156M238 31a109 109 0 0 1 0 156" />
      <path className="technology-core" d="M160 157V83m0 0-18-18m18 18 18-18M145 157h30M152 119h16" />
      <text x="160" y="195" textAnchor="middle">RÁDIO HT</text>
    </svg>}
    {name === 'Hybrid' && <svg viewBox="0 0 320 210" aria-hidden="true">
      <circle className="technology-glow" cx="116" cy="103" r="48" /><circle className="technology-glow technology-glow-blue" cx="216" cy="103" r="48" />
      <path className="technology-wave" d="M74 68a52 52 0 0 0 0 70m84-70a52 52 0 0 1 0 70" />
      <path className="technology-core" d="M116 139V74m0 0-16-16m16 16 16-16M103 139h26" />
      <path className="technology-core technology-blue" d="M215 64v82l28-23-55-42m0 42 55-42-28-17" />
      <path className="technology-link" d="M160 102h12" />
      <text x="116" y="190" textAnchor="middle">HT</text><text x="216" y="190" textAnchor="middle">BLUETOOTH</text>
    </svg>}
    {name === 'Connect' && <svg viewBox="0 0 320 210" aria-hidden="true">
      <circle className="technology-glow" cx="77" cy="103" r="43" /><circle className="technology-glow" cx="243" cy="103" r="43" />
      <circle className="technology-node" cx="77" cy="103" r="20" /><circle className="technology-node" cx="243" cy="103" r="20" />
      <path className="technology-wave" d="M116 84q44-47 88 0m-88 37q44 47 88 0" />
      <path className="technology-core" d="m195 77 9 7-12 5m-67 39-9-7 12-5" />
      <text x="160" y="190" textAnchor="middle">FULL-DUPLEX</text>
    </svg>}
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
            <button className="model-details-button" type="button" onClick={() => setSelected(model)}
              aria-haspopup="dialog">Conhecer Exper {model.name} <span aria-hidden="true">↗</span></button>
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
        <Contact message={configurationMessage(selected.name)}>Fale sobre o Exper {selected.name}</Contact>
      </div>}
    </dialog>
  </section>
}
