import { site } from '../config/site.js'
import './Depoimentos.css'

/* Seção pronta para depoimentos REAIS (veja `depoimentos` em src/config/site.js).
   Enquanto a lista estiver vazia, nada é exibido — nada de avaliações inventadas. */
export default function Depoimentos() {
  const lista = site.depoimentos ?? []
  if (!lista.length) return null

  return (
    <section id="depoimentos" className="secao depoimentos" aria-labelledby="depoimentos-titulo">
      <div className="container">
        <header className="cabecalho-secao centro" data-reveal>
          <p className="sobretitulo">Depoimentos</p>
          <h2 id="depoimentos-titulo">
            O que dizem <em>nossas clientes</em>.
          </h2>
        </header>
        <ul className="depoimentos-grid" role="list">
          {lista.map((d, i) => (
            <li key={i} data-reveal style={{ '--d': i % 3 }}>
              <figure className="depoimento">
                <span className="depoimento-aspas" aria-hidden="true">
                  “
                </span>
                <blockquote>{d.texto}</blockquote>
                <figcaption>
                  <strong>{d.nome}</strong>
                  {d.servico && <span>{d.servico}</span>}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
