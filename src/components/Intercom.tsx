import { useInView } from '../lib/useInView'

export default function Intercom() {
  const { ref, visible } = useInView<HTMLElement>()
  return <section className="dark section intercom" id="intercomunicacao">
    <div className="shell split items-center">
      <div className="intercom-copy">
        <p className="eyebrow">EXPER CONNECT</p>
        <h2>Fale e ouça.<br /><span className="highlight">Ao mesmo tempo.</span></h2>
        <p className="lead">Converse diretamente entre dois capacetes, sem depender de um celular. A tecnologia full-duplex permite falar e ouvir simultaneamente, sem pressionar o PTT para a intercomunicação.</p>
        <dl className="metrics">
          <div><dt>Alcance entre capacetes</dt><dd>Até 800 m</dd></div>
          <div><dt>Autonomia</dt><dd>4 h</dd></div>
          <div><dt>Recarga aproximada</dt><dd>2 h</dd></div>
        </dl>
        <p className="note">Autonomia e recarga também se aplicam ao Exper Hybrid.</p>
      </div>
      <figure className="intercom-figure" ref={ref} data-visible={visible}>
        <div className="intercom-stage">
          <svg className="intercom-halos" viewBox="0 0 600 300" aria-hidden="true">
            <defs>
              <linearGradient id="connect-light" x2="0" y2="1">
                <stop stopColor="#ffbc75" />
                <stop offset="1" stopColor="#ff7b24" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d="M38 226C23 157 85 52 169 42c51-6 85 25 88 66M338 226c-15-69 47-174 131-184 51-6 85 25 88 66" />
          </svg>
          <img src="/images/perfil-branco.webp" alt="" width="760" height="760" loading="lazy" />
          <img src="/images/perfil-preto.webp" alt="" width="760" height="760" loading="lazy" />
          <svg className="intercom-signal" viewBox="0 0 340 90" aria-hidden="true">
            <path className="signal-wave" d="M4 45H107l8-7 5 14 6-25 6 36 7-49 7 60 7-45 7 28 8-39 7 55 8-65 8 70 7-51 7 31 7-24 7 20 7-12 10 6h98" />
            <path id="signal-forward" d="M6 32Q170 14 334 32" />
            <path id="signal-back" d="M334 58Q170 76 6 58" />
            <path d="m327 26 7 6-8 4M13 63l-7-5 8-4" />
            <circle className="pulse-forward" r="3.5" />
            <circle className="pulse-back" r="3.5" />
          </svg>
        </div>
        <figcaption>Comunicação bidirecional entre dois capacetes</figcaption>
      </figure>
    </div>
  </section>
}
