import { useEffect, useRef } from 'react'
import Contact from './Contact'

export default function Hero() {
  const scene = useRef<HTMLElement>(null)

  useEffect(() => {
    const element = scene.current
    if (!element) return
    const motion = window.matchMedia('(prefers-reduced-motion: no-preference) and (min-width: 768px)')
    let frame = 0
    let previous = -1

    function render() {
      frame = 0
      if (!element) return
      const progress = motion.matches ? Math.min(1, Math.max(0, window.scrollY / (element.offsetHeight * .78))) : 0
      if (progress === previous) return
      previous = progress
      element.style.setProperty('--flight-progress', String(progress))
    }

    function schedule() {
      if (!frame) frame = window.requestAnimationFrame(render)
    }

    document.addEventListener('scroll', schedule, { passive: true })
    motion.addEventListener('change', schedule)
    window.addEventListener('resize', schedule)
    render()
    return () => {
      document.removeEventListener('scroll', schedule)
      motion.removeEventListener('change', schedule)
      window.removeEventListener('resize', schedule)
      window.cancelAnimationFrame(frame)
    }
  }, [])

  return <section ref={scene} className="hero dark" id="inicio">
    <picture className="hero-plate">
      <source media="(max-width: 767px)" srcSet="/images/cena-hero-mobile.webp" />
      <img src="/images/cena-hero.webp" alt="" width="1760" height="990" fetchPriority="high" />
    </picture>
    <div className="shell hero-grid">
      <div className="hero-copy">
        <p className="eyebrow">CAPACETES PARA AVIAÇÃO EXPERIMENTAL E ESPORTIVA</p>
        <h1>Sua paixão<br className="hero-break" /> por voar. <span>Nossa tecnologia<br className="hero-break" /> em cada detalhe.</span></h1>
        <p className="lead">Capacetes com três configurações de comunicação, construção em fibra de vidro por infusão a vácuo e opções exclusivas de acabamento.</p>
      </div>
      <div className="hero-art">
        <div className="hero-orbits" aria-hidden="true" />
        <div className="hero-depth">
          <img src="/images/perfil-laranja.webp" srcSet="/images/perfil-laranja-mobile.webp 600w, /images/perfil-laranja.webp 1040w" sizes="(max-width: 767px) 100vw, 62vw"
            alt="Capacete Exper laranja com conchas e microfone" width="1040" height="1040" fetchPriority="high" />
        </div>
      </div>
      <div className="hero-actions flex flex-wrap gap-3">
        <a href="#configuracoes" className="button button-amber">Conheça a linha Exper <span aria-hidden="true">↓</span></a>
        <Contact className="button button-outline" />
      </div>
    </div>
  </section>
}
