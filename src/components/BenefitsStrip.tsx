const benefits = ['Fibra de vidro por infusão a vácuo', 'Tecnologia integrada', 'Personalização']

export default function BenefitsStrip() {
  return <div className="benefits dark">
    <ul className="shell grid grid-cols-1 sm:grid-cols-3">
      {benefits.map(item => <li key={item}><span aria-hidden="true" />{item}</li>)}
    </ul>
  </div>
}
