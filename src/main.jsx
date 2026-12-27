import { StrictMode, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Header, Footer, paginas } from './components/Layout'
import Home from './pages/Home'
import Sobre from './pages/Sobre'
import Servicos from './pages/Servicos'
import Produtos from './pages/Produtos'
import Contactos from './pages/Contactos'
import './styles.css'

const ler = () => location.hash.replace(/^#\/?/, '').split('/')
const rotas = { '':Home, sobre:Sobre, servicos:Servicos, produtos:Produtos, contactos:Contactos }
const descricoes = { '':'Tecnologia, informática e impressão em Moçambique.', sobre:'Missão, visão e valores da ZUSERV, LTD.', servicos:'Assistência técnica, reparação, redes e impressão em Moçambique.', produtos:'Computadores, portáteis, impressoras e consumíveis.', contactos:'Fale com a ZUSERV, LTD.' }

function App() {
  const [[rota, alvo], set] = useState(ler)
  useEffect(() => {
    const f = () => { set(ler()); window.scrollTo(0, 0) }
    addEventListener('hashchange', f); return () => removeEventListener('hashchange', f)
  }, [])
  const chave = rota in rotas ? rota || '' : ''
  const Pagina = rotas[chave]
  useEffect(() => {
    document.title = `${paginas.find(p => p[0] === chave)[1]} | ZUSERV, LTD`
    document.querySelector('meta[name=description]').content = descricoes[chave]
  }, [chave])
  return <><Header rota={chave}/><main><Pagina alvo={alvo}/></main><Footer/></>
}
createRoot(document.getElementById('root')).render(<StrictMode><App/></StrictMode>)
