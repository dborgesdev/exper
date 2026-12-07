import Contact from './Contact'

export default function FinalCTA() {
  return <section className="final-cta dark" id="contato">
    <picture className="contact-plate">
      <source media="(max-width: 767px)" srcSet="/images/cena-contact-mobile.webp" />
      <img src="/images/cena-contact.webp" alt="" width="1760" height="990" loading="lazy" />
    </picture>
    <div className="shell">
      <h2>Encontre o Exper <span className="highlight">ideal para você.</span></h2>
      <p>Converse com a Exper e conheça as configurações e opções de acabamento para o seu voo.</p>
      <Contact />
    </div>
  </section>
}
