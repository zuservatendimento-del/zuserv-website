import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { asset, linkWhatsApp } from '../config'
export const paginas = [['','Início'],['sobre','Sobre nós'],['servicos','Serviços'],['produtos','Produtos'],['contactos','Contactos']]

function Logo() {
  const [falhou, setFalhou] = useState(false)
  return <a href="#/" className="logo">{falhou ? <b>ZUSERV, LTD</b> :
    <img src={asset('logo.png')} alt="ZUSERV, LTD" onError={() => setFalhou(true)} />}</a>
}
export function Header({ rota }) {
  const [aberto, setAberto] = useState(false)
  return <header><div className="wrap bar"><Logo />
    <button className="burger" aria-label="Menu" aria-expanded={aberto} onClick={() => setAberto(!aberto)}>{aberto ? <X/> : <Menu/>}</button>
    <nav className={aberto ? 'open' : ''}>{paginas.map(([p, n]) =>
      <a key={p} href={`#/${p}`} aria-current={rota === p ? 'page' : undefined} onClick={() => setAberto(false)}>{n}</a>)}</nav>
  </div><div className="cmyk" /></header>
}
export function Footer() {
  const wa = linkWhatsApp()
  return <footer><div className="cmyk" /><div className="wrap cols">
    <div><b>ZUSERV, LTD</b><p>Tecnologia • Soluções Informáticas • Impressão</p></div>
    <div>{paginas.map(([p, n]) => <a key={p} href={`#/${p}`}>{n}</a>)}</div>
    <div><p>Inovação e Suporte para o seu Mundo Digital!</p>{wa && <a href={wa} target="_blank" rel="noopener noreferrer">WhatsApp</a>}</div>
  </div><p className="wrap">© {new Date().getFullYear()} ZUSERV, LTD</p></footer>
}
