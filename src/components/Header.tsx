import { useEffect, useRef, useState } from 'react'
import type { MouseEvent } from 'react'
import { navigation } from '../lib/links'
import Brand from './Brand'
import Contact from './Contact'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  useEffect(() => {
    let frame = 0
    const update = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const line = (document.querySelector('.site-header')?.getBoundingClientRect().bottom ?? 0) + window.innerHeight * .22
        let current = ''
        for (const [, href] of navigation) {
          const section = document.getElementById(href.slice(1))
          if (section && section.getBoundingClientRect().top <= line) current = href
        }
        setActive(current)
      })
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', update); window.removeEventListener('resize', update) }
  }, [])
  const toggle = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false)
        toggle.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  function navigate(event: MouseEvent<HTMLAnchorElement>) {
    if (!open || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
    const section = document.getElementById(event.currentTarget.hash.slice(1))
    section?.setAttribute('tabindex', '-1')
    section?.focus({ preventScroll: true })
    setOpen(false)
  }

  return <header className="site-header dark">
    <div className="shell header-row">
      <div onClick={() => setOpen(false)}><Brand /></div>
      <button ref={toggle} className="menu-toggle" type="button" aria-expanded={open}
        aria-controls="menu" onClick={() => setOpen(!open)}>
        {open ? 'Fechar' : 'Menu'} <span aria-hidden="true">{open ? '×' : '☰'}</span>
      </button>
      <nav id="menu" className="site-nav" aria-label="Navegação principal" data-open={open}>
        <div className="site-nav-links">
          {navigation.map(([label, href]) => <a key={href} href={href} aria-current={active === href ? "location" : undefined} onClick={navigate}>{label}</a>)}
        </div>
        <Contact className="button header-contact" onClick={() => {
          if (open) toggle.current?.focus()
          setOpen(false)
        }}>Fale conosco</Contact>
      </nav>
    </div>
  </header>
}
