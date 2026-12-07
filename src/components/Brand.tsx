export default function Brand({ link = true }: { link?: boolean }) {
  const mark = <><img src="/images/logo.webp" alt="Exper" width="420" height="161" /><span>by Kasco</span></>
  return link ? <a href="#inicio" className="brand">{mark}</a> : <div className="brand">{mark}</div>
}
