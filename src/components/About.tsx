import Brand from "./Brand";

export default function About() {
  return (
    <section className="section about" id="sobre">
      <div className="shell">
        <div className="about-copy">
          <p className="eyebrow">EXPER BY KASCO</p>
          <h2>
            Experiência aeronáutica.{" "}
            <span className="highlight">Uma nova linha de capacetes.</span>
          </h2>
          <p className="lead">
            A Exper reúne tradição e a engenharia da Kasco em uma linha de
            capacetes desenvolvida para oferecer comunicação de alto desempenho,
            conforto e durabilidade para diferentes modalidades de voo.
          </p>
          <div className="about-mark">
            <Brand link={false} />
          </div>
        </div>
        <figure className="about-macro">
          <img
            src="/images/marca-macro.webp"
            alt="Macro do logotipo Exper no casco branco original"
            width="800"
            height="832"
            loading="lazy"
          />
        </figure>
      </div>
    </section>
  );
}
