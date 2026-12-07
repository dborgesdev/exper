import { comparison, models } from '../data/catalog'

export default function Comparison() {
  return <section className="comparison" id="comparativo">
    <img className="comparison-airfoil" src="/images/cena-comparativo.webp" alt="" width="1100" height="619" loading="lazy" />
    <div className="shell comparison-layout">
    <div>
      <p className="eyebrow">COMPARATIVO TÉCNICO</p>
      <h2 id="compare-title">Escolha a configuração ideal para o seu voo.</h2>
      <p className="comparison-intro">Compare os recursos e identifique o modelo Exper que melhor atende ao seu perfil de operação.</p>
      <p className="table-hint">Deslize a tabela para ver todas as configurações.</p>
    </div>
    <div className="comparison-data">
    <div className="table-scroll" role="region" aria-labelledby="compare-title" tabIndex={0}>
      <table>
        <thead><tr><th scope="col">Recursos e especificações</th>{models.map(({ name }) => <th key={name} scope="col">Exper {name}</th>)}</tr></thead>
        <tbody>{comparison.map(([label, ...features]) => <tr key={label}>
          <th scope="row">{label}</th>
          {features.map((feature, index) => <td key={index}>
            {feature === true ? <><span aria-hidden="true" className="yes">✓</span><span className="sr-only">Sim</span></>
              : feature === '—' ? <><span aria-hidden="true">—</span><span className="sr-only">Não aplicável</span></>
              : feature === false ? <><span aria-hidden="true">—</span><span className="sr-only">Não</span></> : feature}
          </td>)}
        </tr>)}</tbody>
      </table>
    </div>
    <p className="legend">✓ Disponível · — Indisponível ou não aplicável</p>
    </div>
    </div>
  </section>
}
