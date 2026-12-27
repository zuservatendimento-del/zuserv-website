import { useState } from 'react'
import { empresa, linkWhatsApp } from '../config'
import { servicos } from '../data/servicos'
export default function Contactos({ alvo }) {
  const [aviso, setAviso] = useState('')
  const wa = linkWhatsApp()
  const assunto = servicos.find(s => s.id === alvo)?.nome || ''
  function enviar(e) {
    e.preventDefault()
    const d = Object.fromEntries(new FormData(e.target))
    const corpo = `Nome: ${d.nome}\nE-mail: ${d.email}\nTelefone: ${d.telefone}\n\n${d.mensagem}`
    // Futuro backend: substituir este bloco por um fetch()
    if (empresa.email) { window.location.href = `mailto:${empresa.email}?subject=${encodeURIComponent(d.assunto)}&body=${encodeURIComponent(corpo)}`; setAviso('Conclua o envio no seu programa de e-mail.') }
    else if (wa) { window.open(linkWhatsApp(`${d.assunto}\n${corpo}`), '_blank', 'noopener'); setAviso('Conclua o envio no WhatsApp.') }
    else setAviso('A mensagem não foi enviada: o contacto da empresa ainda não está configurado.')
  }
  return <section className="wrap"><h1>Contactos</h1><div className="grid two">
    <form className="card" onSubmit={enviar} key={assunto}>
      {[['nome','Nome','text'],['email','E-mail','email'],['telefone','Telefone','tel'],['assunto','Assunto','text']].map(([n,l,t]) =>
        <label key={n}>{l}<input name={n} type={t} required maxLength="120" defaultValue={n==='assunto'?assunto:''}/></label>)}
      <label>Mensagem<textarea name="mensagem" rows="5" required maxLength="1500"/></label>
      <button className="btn">Enviar mensagem</button><p role="status">{aviso}</p></form>
    <div><h2>Os nossos contactos</h2>
      <p>E-mail: {empresa.email || 'a indicar'}<br/>Telefone: {empresa.telefone || 'a indicar'}<br/>Morada: {empresa.morada || 'a indicar'}</p>
      {wa ? <a className="btn" href={wa} target="_blank" rel="noopener noreferrer">Falar pelo WhatsApp</a> : <button className="btn" disabled>WhatsApp a indicar</button>}
      <h3>Redes sociais</h3><p>{Object.entries(empresa.redes).map(([n,u]) => <span className="rede" key={n}>{u ? <a href={u} target="_blank" rel="noopener noreferrer">{n}</a> : `${n}: a indicar`}</span>)}</p>
      <h3>Localização</h3>{empresa.mapaEmbed ? <iframe title="Mapa" src={empresa.mapaEmbed} loading="lazy"/> : <div className="mapa">Mapa a adicionar</div>}
    </div></div></section>
}
