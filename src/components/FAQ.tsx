import { questions } from '../data/faq'

export default function FAQ() {
  return <section className="section faq" id="duvidas">
    <div className="shell split">
      <div>
        <p className="eyebrow">DÚVIDAS FREQUENTES</p>
        <h2>Perguntas e respostas.</h2>
        <p className="lead">Reunimos as principais dúvidas sobre a linha Exper, suas tecnologias, aplicações e uso no dia a dia de voo.</p>
      </div>
      <div>{questions.map(([question, answer], index) => <details key={question} name="exper-faq" open={index === 0}>
        <summary>{question}<span aria-hidden="true" /></summary>
        <div className="answer"><p>{answer}</p></div>
      </details>)}</div>
    </div>
    <svg className="faq-contours" viewBox="0 0 430 220" aria-hidden="true">
      {Array.from({ length: 7 }, (_, index) => <path key={index}
        transform={`translate(${index * -5} ${index * 12})`}
        d="M-18 96C55 26 140 15 187 63c25 26 34 62 81 65 49 4 65-33 108-12 36 18 44 56 65 90" />)}
    </svg>
  </section>
}
