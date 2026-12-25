import Cabecalho from './components/Cabecalho.jsx'
import Hero from './components/Hero.jsx'
import Servicos from './components/Servicos.jsx'
import Sobre from './components/Sobre.jsx'
import Portfolio from './components/Portfolio.jsx'
import Depoimentos from './components/Depoimentos.jsx'
import Contato from './components/Contato.jsx'
import Rodape from './components/Rodape.jsx'
import WhatsAppFlutuante from './components/WhatsAppFlutuante.jsx'
import { useReveal } from './hooks/useReveal.js'

/* A ordem das seções da página é definida aqui. */
export default function App() {
  useReveal()

  return (
    <>
      <a className="pular-conteudo" href="#conteudo">
        Pular para o conteúdo
      </a>
      <Cabecalho />
      <main id="conteudo">
        <Hero />
        <Servicos />
        <Sobre />
        <Portfolio />
        <Depoimentos />
        <Contato />
      </main>
      <Rodape />
      <WhatsAppFlutuante />
    </>
  )
}
