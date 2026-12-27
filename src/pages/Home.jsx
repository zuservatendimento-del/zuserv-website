import { Award, Zap, ShieldCheck, Lightbulb, Briefcase } from 'lucide-react'
import { servicos } from '../data/servicos'
import { asset } from '../config'
export const valores = [[Award,'Qualidade','Cuidado em cada equipamento e em cada impressão.'],[Zap,'Rapidez','Resposta ágil aos seus pedidos.'],[ShieldCheck,'Confiança','Comunicação clara e honesta.'],[Lightbulb,'Inovação','Soluções actuais para necessidades reais.'],[Briefcase,'Profissionalismo','Rigor no atendimento e na execução.']]
export function Valores() {
  return <div className="valores">{valores.map(([I,n,t]) => <div key={n}><I/><h3>{n}</h3><p>{t}</p></div>)}</div>
}
export default function Home() {
  return <>
    <img className="banner" src={asset('hero-banner.webp')} width="1600" height="640" alt="ZUSERV, LTD: tecnologia, soluções informáticas e impressão" />
    <section className="hero">
      <div className="wrap"><h1>Inovação e Suporte para o seu Mundo Digital!</h1>
      <p>Bem-vindo à ZUSERV, LTD. Equipamentos, assistência informática e impressão num só parceiro.</p>
      <a className="btn" href="#/servicos">Conheça os nossos serviços</a> <a className="btn alt" href="#/contactos">Fale connosco</a></div>
    </section>
    <section className="wrap"><h2>Três áreas, um só parceiro</h2><div className="grid">
      {servicos.map(({id,nome,Icon,cor,texto,itens}) => <a className="card" key={id} href={`#/servicos/${id}`} style={{'--c':cor}}>
        <Icon size={40}/><h3>{nome}</h3><p>{texto}</p><ul>{itens.slice(0,3).map(i => <li key={i}>{i}</li>)}</ul></a>)}
    </div></section>
    <section className="band"><div className="wrap"><h2>Porquê a ZUSERV</h2><Valores/></div></section>
    <section className="wrap cta"><h2>Precisa de apoio técnico ou de imprimir?</h2><a className="btn" href="#/contactos">Pedir informações</a></section>
  </>
}
