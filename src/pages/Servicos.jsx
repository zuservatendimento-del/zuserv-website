import { useEffect } from 'react'
import { servicos } from '../data/servicos'
export default function Servicos({ alvo }) {
  useEffect(() => { if (alvo) document.getElementById(alvo)?.scrollIntoView() }, [alvo])
  return <section className="wrap"><h1>Serviços</h1>{servicos.map(({id,nome,Icon,cor,texto,itens}) =>
    <article className="servico" id={id} key={id} style={{'--c':cor}}>
      <div className="arte" aria-hidden="true"><Icon size={96} strokeWidth={1.2}/></div>
      <div><h2>{nome}</h2><p>{texto}</p><ul>{itens.map(i => <li key={i}>{i}</li>)}</ul>
      <a className="btn" href={`#/contactos/${id}`}>Solicitar informações</a></div></article>)}</section>
}
