import { site } from '../config/site.js'
import { linkWhatsApp } from '../utils/whatsapp.js'
import { asset } from '../utils/asset.js'
import { iconesServico, Seta, WhatsApp } from './Icones.jsx'
import './Servicos.css'

export default function Servicos() {
  return (
    <section id="servicos" className="secao servicos" aria-labelledby="servicos-titulo">
      <div className="container">
        <header className="cabecalho-secao" data-reveal>
          <p className="sobretitulo">Serviços</p>
          <h2 id="servicos-titulo">
            Do ajuste do dia a dia <em>ao vestido da festa</em>.
          </h2>
          <p>
            Cada peça é avaliada com calma antes de qualquer ponto. Conte o que você precisa e receba um orçamento pelo
            WhatsApp.
          </p>
        </header>

        <ul className="servicos-grid" role="list">
          {site.servicos.map((s, i) => {
            const Icone = iconesServico[s.icone] ?? iconesServico.ajuste
            return (
              <li key={s.id} className={`servico ${s.destaque ? 'servico-destaque' : ''}`} data-reveal style={{ '--d': i }}>
                <span className="servico-icone">
                  <Icone />
                </span>
                <h3>{s.titulo}</h3>
                <p>{s.descricao}</p>
                {s.destaque && (
                  <img
                    className="servico-foto"
                    src={asset('portfolio/vestido7-thumb.webp')}
                    alt=""
                    width="520"
                    height="650"
                    loading="lazy"
                  />
                )}
                <a
                  className={s.destaque ? 'btn btn-claro btn-pequeno' : 'link-seta'}
                  href={linkWhatsApp(s.mensagem)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Solicitar orçamento de ${s.titulo.toLowerCase()} pelo WhatsApp`}
                >
                  {s.destaque ? (
                    <>
                      <WhatsApp /> Solicitar orçamento
                    </>
                  ) : (
                    <>
                      <span>Solicitar orçamento</span> <Seta />
                    </>
                  )}
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
