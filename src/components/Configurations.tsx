import { models } from '../data/catalog'
import { configurationMessage } from '../lib/links'
import Contact from './Contact'
import BenefitsStrip from './BenefitsStrip'

const illustrations = { Radio: 'branco', Hybrid: 'azul', Connect: 'laranja' }

export default function Configurations() {
  return <section className="section dark lineup" id="configuracoes">
    <div className="shell lineup-layout">
      <div className="lineup-intro">
        <p className="eyebrow">LINHA EXPER</p>
        <h2>Três configurações. <span className="highlight">Diferentes experiências.</span></h2>
        <p className="lead">O mesmo padrão de construção e acabamento, com tecnologias de comunicação para diferentes formas de voar.</p>
        <p className="legend"><a className="illustration-note" href="#cores">Cores ilustrativas. Consulte as opções de acabamento. <span aria-hidden="true">↓</span></a></p>
        <BenefitsStrip />
      </div>
      <div className="model-grid grid md:grid-cols-3">
        {models.map((model, index) => <article id={`exper-${model.name.toLowerCase()}`} className="model flex flex-col" key={model.name}>
          <div className="model-stage">
            <img className="model-photo" src={`/images/perfil-${illustrations[model.name]}.webp`} alt="" width="760" height="760" loading="lazy" />
          </div>
          <div className="model-content flex grow flex-col">
            <p className="model-index"><strong>0{index + 1}</strong><span>{model.type}</span></p>
            <h3>Exper {model.name}</h3>
            <p>{model.description}</p>
            <ul>{model.features.map(feature => <li key={feature}><span aria-hidden="true">✓</span>{feature}</li>)}</ul>
            <Contact className="text-link" message={configurationMessage(model.name)}>Conhecer Exper {model.name}</Contact>
          </div>
        </article>)}
      </div>
    </div>
  </section>
}
