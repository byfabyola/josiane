import { useState } from 'react'
import { trabalhos } from '../data/portfolio.js'
import { linkWhatsApp } from '../utils/whatsapp.js'
import { asset } from '../utils/asset.js'
import { Lupa, WhatsApp } from './Icones.jsx'
import Lightbox from './Lightbox.jsx'
import './Portfolio.css'

/* Galeria de vestidos infantis. As fotos vêm de src/data/portfolio.js. */
export default function Portfolio() {
  const [aberta, setAberta] = useState(null) // índice da foto ampliada

  return (
    <section id="portfolio" className="secao portfolio" aria-labelledby="portfolio-titulo">
      <div className="container">
        <header className="cabecalho-secao centro" data-reveal>
          <p className="sobretitulo">Portfólio</p>
          <h2 id="portfolio-titulo">
            Vestidos feitos <em>no ateliê</em>.
          </h2>
          <p>Vestidos infantis criados um a um, com laços, babados e acabamentos pensados para ocasiões especiais.</p>
        </header>

        <ul className="galeria" role="list">
          {trabalhos.map((t, i) => (
            <li
              key={t.arquivo}
              className={`galeria-item ${t.destaque ? 'galeria-destaque' : ''} ${t.recorte ? 'galeria-recorte' : ''}`}
              data-reveal
              style={{ '--d': i % 4 }}
            >
              <button type="button" className="galeria-botao" onClick={() => setAberta(i)} aria-label={`Ampliar foto: ${t.titulo}`}>
                <img
                  src={asset(`portfolio/${t.arquivo}-thumb.webp`)}
                  alt={t.titulo}
                  width="520"
                  height="650"
                  loading="lazy"
                  decoding="async"
                />
                <span className="galeria-legenda" aria-hidden="true">
                  {t.titulo}
                </span>
                <span className="galeria-lupa" aria-hidden="true">
                  <Lupa />
                </span>
              </button>
            </li>
          ))}
        </ul>

        <div className="portfolio-cta" data-reveal>
          <p>Gostou de algum modelo? Envie a foto e conte a ocasião.</p>
          <a
            className="btn btn-primario"
            href={linkWhatsApp(
              'Olá! Vi os vestidos infantis no site do ateliê e gostaria de um orçamento para um modelo parecido.',
            )}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsApp /> Quero um vestido assim
          </a>
        </div>
      </div>

      {aberta !== null && (
        <Lightbox itens={trabalhos} indice={aberta} aoMudar={setAberta} aoFechar={() => setAberta(null)} />
      )}
    </section>
  )
}
