import { site, cidade } from '../config/site.js'
import { linkWhatsApp } from '../utils/whatsapp.js'
import { asset } from '../utils/asset.js'
import { Seta, WhatsApp } from './Icones.jsx'
import './Hero.css'

/** Selo circular com texto girando ao redor. */
function SeloCircular() {
  return (
    <div className="selo" aria-hidden="true">
      <svg viewBox="0 0 120 120">
        <defs>
          <path id="circulo-selo" d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1-88 0" />
        </defs>
        <text>
          <textPath href="#circulo-selo" textLength="272" lengthAdjust="spacing">
            feito à mão · com carinho · feito à mão · com carinho ·
          </textPath>
        </text>
      </svg>
      <span className="selo-centro">♥</span>
    </div>
  )
}

export default function Hero() {
  return (
    <section id="inicio" className="hero" aria-labelledby="hero-titulo">
      <div className="container hero-grid">
        <div className="hero-texto">
          <p className="sobretitulo" data-reveal>
            {cidade ? `Ateliê em ${cidade}` : 'Ateliê de costura'}
          </p>
          <h1 id="hero-titulo" data-reveal style={{ '--d': 1 }}>
            Costura com <em>carinho</em>, qualidade e atenção aos detalhes.
          </h1>
          <p className="hero-apoio" data-reveal style={{ '--d': 2 }}>
            Transformamos tecidos em peças especiais e cuidamos das suas roupas com todo o carinho que elas merecem.
            Conheça nossos serviços de costura, ajustes e confecção de vestidos infantis.
          </p>
          <div className="hero-botoes" data-reveal style={{ '--d': 3 }}>
            <a className="btn btn-primario" href={linkWhatsApp()} target="_blank" rel="noopener noreferrer">
              <WhatsApp /> Solicitar orçamento
            </a>
            <a className="btn btn-contorno" href="#servicos">
              Conhecer serviços <Seta />
            </a>
          </div>
          <p className="hero-slogan" data-reveal style={{ '--d': 4 }}>
            <span className="pesponto" aria-hidden="true" />
            {site.slogan}
          </p>
        </div>

        <div className="hero-visual" data-reveal style={{ '--d': 2 }}>
          <div className="hero-arco">
            <img
              src={asset('portfolio/vestido2.webp')}
              alt="Vestido infantil floral com laço e barrado rosê, confeccionado no ateliê"
              width="1000"
              height="1250"
              fetchPriority="high"
            />
          </div>
          <div className="hero-mini">
            <img src={asset('portfolio/vestido1-thumb.webp')} alt="Vestido infantil branco com laço de cetim" width="520" height="650" />
          </div>
          <figure className="hero-frase">
            <span className="hero-frase-linha" aria-hidden="true" />
            <blockquote>Cada ponto conta uma história.</blockquote>
          </figure>
          <SeloCircular />
        </div>
      </div>
    </section>
  )
}
