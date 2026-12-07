import { useState } from 'react'

const applications = [
  ['Aviação experimental', 'experimental'],
  ['Ultraleve', 'ultraleve'],
  ['Paramotor', 'paramotor'],
  ['Paratrike', 'paratrike'],
] as const

export default function Applications() {
  const [active, setActive] = useState(0)
  return <section className="section dark applications" id="aplicacoes">
    <div className="application-view" aria-hidden="true">
      <picture className="application-plate" data-active={active === 0}>
        <source media="(max-width: 767px)" srcSet="/images/cena-aplicacoes-mobile.webp" />
        <img src="/images/cena-aplicacoes.webp" alt="" width="1760" height="990" loading="lazy" />
      </picture>
      {applications.slice(1).map(([, asset], index) => <img
        className="application-plate" key={asset} data-active={active === index + 1}
        src={`/images/aplicacao-${asset}.webp`} alt="" width="900" height="600" loading="lazy"
      />)}
    </div>
    <div className="shell applications-layout">
      <div className="application-heading">
        <p className="eyebrow">APLICAÇÕES</p>
        <h2>Para quem vive <span className="highlight">a aviação.</span></h2>
        <p className="lead">Uma linha desenvolvida para a aviação experimental e esportiva, com opções de comunicação para diferentes experiências de voo.</p>
        <a className="button application-jump" href="#modalidades">Conheça as aplicações <span aria-hidden="true">↓</span></a>
      </div>
      <div className="application-controls" id="modalidades" role="group" aria-label="Modalidades de voo">
        {applications.map(([label, asset], index) => <button type="button" key={asset}
          aria-pressed={active === index} onClick={() => setActive(index)}>
          <img src={`/images/aplicacao-${asset}.webp`} alt="" width="900" height="600" loading="lazy" />
          <span>{label}</span>
        </button>)}
      </div>
    </div>
  </section>
}
