import { comparison, models } from '../data/catalog'

export default function Comparison() {
  return <section className="comparison">
    <img className="comparison-airfoil" src="/images/cena-comparativo.webp" alt="" width="1100" height="619" loading="lazy" />
    <div className="shell comparison-layout">
    <div>
      <p className="eyebrow">COMPARATIVO TÉCNICO</p>
      <h2 id="compare-title">Compare as configurações</h2>
      <p className="comparison-intro">Veja os recursos de rádio HT, Bluetooth e intercomunicação em cada configuração.</p>
      <p className="table-hint">Deslize a tabela para ver todas as configurações.</p>
    </div>
    <div className="comparison-data">
    <div className="table-scroll" role="region" aria-labelledby="compare-title" tabIndex={0}>
      <table>
        <thead><tr><th scope="col">Recurso</th>{models.map(({ name }) => <th key={name} scope="col">Exper {name}</th>)}</tr></thead>
        <tbody>{comparison.map(([label, ...features]) => <tr key={label}>
          <th scope="row">{label}</th>
          {features.map((feature, index) => <td key={index}>
            {feature === true ? <><span aria-hidden="true" className="yes">✓</span><span className="sr-only">Sim</span></>
              : feature === '—' ? <><span aria-hidden="true">—</span><span className="sr-only">Não aplicável</span></>
              : feature === false ? 'Não' : feature}
          </td>)}
        </tr>)}</tbody>
      </table>
    </div>
    <p className="legend">✓ Sim · — Não aplicável</p>
    </div>
    </div>
  </section>
}
