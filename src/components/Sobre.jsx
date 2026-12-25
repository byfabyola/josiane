import { site } from '../config/site.js'
import { asset } from '../utils/asset.js'
import { Seta } from './Icones.jsx'
import './Sobre.css'

/* Nome, anos de experiência e história vêm de site.costureira.
   Enquanto estiverem vazios, simplesmente não aparecem. */
export default function Sobre() {
  const { nome, anosDeExperiencia, historia, foto, fotoAlt } = site.costureira

  return (
    <section id="sobre" className="secao sobre" aria-labelledby="sobre-titulo">
      <div className="container sobre-grid">
        <div className="sobre-foto" data-reveal>
          <div className="sobre-moldura">
            <img
              src={asset(foto)}
              srcSet={`${asset('images/costureira-480.webp')} 480w, ${asset(foto)} 900w`}
              sizes="(max-width: 900px) 80vw, 420px"
              alt={nome ? `${nome}, costureira do ateliê` : fotoAlt}
              width="900"
              height="900"
              loading="lazy"
            />
          </div>
          {anosDeExperiencia ? (
            <p className="sobre-selo">
              <strong>{anosDeExperiencia}</strong>
              <span>anos de costura</span>
            </p>
          ) : null}
        </div>

        <div className="sobre-texto">
          <p className="sobretitulo" data-reveal>
            Sobre o ateliê
          </p>
          <h2 id="sobre-titulo" data-reveal style={{ '--d': 1 }}>
            Muito mais do que <em>costurar</em>.
          </h2>

          {nome && (
            <p className="sobre-nome" data-reveal style={{ '--d': 2 }}>
              Prazer, eu sou <strong>{nome}</strong>.
            </p>
          )}

          <div className="sobre-paragrafos" data-reveal style={{ '--d': 2 }}>
            <p>
              Acreditamos que a costura é uma forma de transformar, cuidar e criar memórias. Cada peça recebe atenção
              especial, desde um simples ajuste até a confecção de um vestido infantil.
            </p>
            <p>
              Nosso trabalho é realizado com dedicação, carinho e compromisso com a qualidade, buscando oferecer
              resultados que encantem nossos clientes.
            </p>
            {historia &&
              historia
                .split(/\n\s*\n/)
                .map((par, i) => <p key={i}>{par.trim()}</p>)}
          </div>

          <ul className="sobre-valores" role="list" data-reveal style={{ '--d': 3 }}>
            <li>Feito à mão</li>
            <li>Atendimento próximo</li>
            <li>Acabamento caprichado</li>
          </ul>

          <a className="link-seta" href="#portfolio" data-reveal style={{ '--d': 4 }}>
            <span>Ver trabalhos do ateliê</span> <Seta />
          </a>
        </div>
      </div>
    </section>
  )
}
