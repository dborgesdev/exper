import { useInView } from "../lib/useInView";

const features = [
  [
    "Faça e receba ligações",
    "M7 3h4l2 5-3 2a13 13 0 0 0 4 4l2-3 5 2v4c0 2-2 3-4 3A17 17 0 0 1 4 7c0-2 1-4 3-4Z",
  ],
  [
    "Ouça suas músicas",
    "M4 13v-2a8 8 0 0 1 16 0v2M7 19H5a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h2Zm10 0h2a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2h-2Z",
  ],
  [
    "Utilize o áudio do capacete em gravações de vídeo",
    "M2 10v4m5-7v10m5-14v18m5-14v10m5-7v4",
  ],
] as const;

export default function Bluetooth() {
  const { ref, visible } = useInView<HTMLElement>(true);
  return (
    <section className="dark bluetooth" id="tecnologia">
      <div className="shell split items-center">
        <figure ref={ref} className="detail-photo" data-visible={visible}>
          <img
            src="/images/tecnologia-macro.webp"
            alt="Detalhe exterior da concha preta do capacete Exper"
            width="800"
            height="805"
            loading="lazy"
          />
          <svg viewBox="0 0 120 70" aria-hidden="true">
            <path d="M3 66h48l53-59" />
            <circle cx="104" cy="7" r="5" />
          </svg>
        </figure>
        <div className="tech-copy">
          <p className="eyebrow">EXPER HYBRID E CONNECT</p>
          <h2>Bluetooth totalmente integrado</h2>
          <p className="lead">
            O Bluetooth fica integrado à concha do capacete, sem módulos
            externos. Conexão sem fio com seus dispositivos com áudio de alta
            qualidade e total estabilidade.
          </p>
          <ul className="tech-list">
            {features.map(([label, icon]) => (
              <li key={label}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d={icon} />
                </svg>
                {label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
