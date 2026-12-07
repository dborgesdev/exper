const engineering = [
  ['Leveza e resistência', 'Fibra de vidro laminada por infusão a vácuo, em uma construção que combina leveza e resistência.', 'casco', 'Superfície externa do casco laranja'],
  ['Conforto acústico', 'Conchas com certificação acústica na faixa de 75 a 2.000 Hz, conforme informado pelo fabricante.', 'concha', 'Vista lateral da concha preta do capacete'],
  ['Acabamento de alto padrão', 'Forração e materiais selecionados com atenção ao conforto durante períodos prolongados de utilização.', 'forracao', 'Forração visível na abertura do capacete branco'],
]

export default function Engineering() {
  return <section id="engenharia" className="section engineering">
    <div className="shell">
      <div className="engineering-intro">
        <p className="eyebrow">ENGENHARIA EXPER</p>
        <h2>Engenharia em <span className="highlight">cada detalhe.</span></h2>
        <p className="lead">Da construção ao acabamento, cada elemento contribui para a experiência de voo.</p>
      </div>
      <figure className="engineering-macro">
        <img src="/images/engenharia-macro.webp" alt="Macro do casco laranja e da borda do capacete Exper" width="800" height="841" loading="lazy" />
      </figure>
      <div className="engineering-details grid gap-5 sm:grid-cols-3">
        {engineering.map(([title, copy, asset, alt]) => <article key={title}>
          <img src={`/images/engenharia-${asset}.webp`} alt={alt} width="650" height="520" loading="lazy" />
          <h3>{title}</h3><p>{copy}</p>
        </article>)}
      </div>
    </div>
  </section>
}
