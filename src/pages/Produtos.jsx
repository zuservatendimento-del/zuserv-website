import { useState } from 'react'
import { Package } from 'lucide-react'
import { categorias, produtos } from '../data/produtos'
import { asset } from '../config'
export default function Produtos() {
  const [cat, setCat] = useState('Todos')
  const lista = produtos.filter(p => cat === 'Todos' || p.categoria === cat)
  return <section className="wrap"><h1>Produtos</h1>
    <div className="filtros">{['Todos',...categorias].map(c => <button key={c} aria-pressed={c===cat} onClick={() => setCat(c)}>{c}</button>)}</div>
    {lista.length ? <div className="grid">{lista.map(p => <div className="card" key={p.nome}>
      {p.imagem && <img src={asset(p.imagem)} alt={p.nome} loading="lazy"/>}<h3>{p.nome}</h3><p>{p.descricao}</p><b>{p.preco || 'Preço sob consulta'}</b></div>)}</div>
    : <div className="card vazio"><Package size={48}/><h2>Catálogo em preparação</h2><p>Diga-nos o que procura e confirmamos a disponibilidade.</p><a className="btn" href="#/contactos">Consultar disponibilidade</a></div>}
  </section>
}
