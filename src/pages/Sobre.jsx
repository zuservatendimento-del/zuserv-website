import { Valores } from './Home'
export default function Sobre() {
  return <section className="wrap"><h1>Sobre nós</h1>
    <p className="lead">A ZUSERV, LTD actua nas áreas de tecnologia, soluções informáticas e impressão, com compromisso com a qualidade, a inovação e a satisfação dos clientes.</p>
    <div className="grid two"><div className="card"><h2>Missão</h2><p>Disponibilizar soluções tecnológicas e de impressão fiáveis, que ajudem pessoas e organizações a trabalhar melhor.</p></div>
    <div className="card"><h2>Visão</h2><p>Ser uma referência de confiança em tecnologia, suporte informático e impressão em Moçambique.</p></div></div>
    <h2>Valores</h2><Valores/></section>
}
