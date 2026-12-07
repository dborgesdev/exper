import type { ReactNode } from 'react'
import { whatsApp } from '../lib/links'

export default function Contact({ children = 'Fale com a Exper', message, className = 'button button-amber', onClick }: {
  children?: ReactNode; message?: string; className?: string; onClick?: () => void
}) {
  return <a className={className} href={whatsApp(message)} target="_blank" rel="noopener noreferrer" onClick={onClick}>
    {children} <span aria-hidden="true">↗</span>
  </a>
}
