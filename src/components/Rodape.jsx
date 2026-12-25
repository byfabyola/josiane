import { useEffect, useRef } from 'react'
import { site, enderecoLinha1, enderecoLinha2, linkMapa } from '../config/site.js'
import { linkWhatsApp, linkTelefone } from '../utils/whatsapp.js'
import { Logo, itensMenu } from './Cabecalho.jsx'
import { Fechar } from './Icones.jsx'
import './Rodape.css'

/** Política de privacidade simples, aberta numa janela (dialog nativo). */
function Privacidade({ dialogRef }) {
  return (
    <dialog ref={dialogRef} className="privacidade" aria-labelledby="privacidade-titulo">
      <form method="dialog" className="privacidade-fechar">
        <button aria-label="Fechar política de privacidade">
          <Fechar />
        </button>
      </form>
      <h2 id="privacidade-titulo">Política de privacidade</h2>
      <p>
        Este site é uma vitrine dos serviços do {site.nome}. Ele <strong>não usa cookies de rastreamento</strong>, não
        tem cadastro e <strong>não armazena</strong> nenhuma informação digitada.
      </p>
      <p>
        Ao usar o formulário de contato, seus dados (nome, telefone, serviço e mensagem) são usados apenas para montar
        uma mensagem que abre no <strong>WhatsApp</strong>. Nada é enviado antes de você conferir e tocar em
        &ldquo;enviar&rdquo; no aplicativo.
      </p>
      <p>
        As informações recebidas pelo WhatsApp são usadas exclusivamente para responder ao seu pedido de orçamento e
        nunca são compartilhadas com terceiros. O uso do WhatsApp segue a política de privacidade do próprio aplicativo.
      </p>
      <p>
        Você pode pedir a exclusão das suas mensagens e dados a qualquer momento pelo próprio WhatsApp, em{' '}
        {site.telefoneExibicao}, conforme a Lei Geral de Proteção de Dados (LGPD – Lei nº 13.709/2018).
      </p>
    </dialog>
  )
}

export default function Rodape() {
  const dialogRef = useRef(null)
  const ano = new Date().getFullYear()

  // Fecha a política ao clicar fora do conteúdo
  useEffect(() => {
    const d = dialogRef.current
    const onClick = (e) => e.target === d && d.close()
    d?.addEventListener('click', onClick)
    return () => d?.removeEventListener('click', onClick)
  }, [])

  return (
    <footer className="rodape">
      <div className="container">
        <div className="rodape-topo">
          <div className="rodape-marca">
            <Logo claro />
            <p>{site.descricaoCurta}</p>
            <p className="rodape-slogan">{site.slogan}</p>
          </div>

          <nav aria-label="Links rápidos">
            <h2>Navegue</h2>
            <ul role="list">
              {itensMenu.map((i) => (
                <li key={i.id}>
                  <a href={`#${i.id}`}>{i.nome}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2>Contato</h2>
            <ul role="list">
              <li>
                <a href={linkWhatsApp()} target="_blank" rel="noopener noreferrer">
                  WhatsApp {site.telefoneExibicao}
                </a>
              </li>
              <li>
                <a href={linkTelefone}>Ligar</a>
              </li>
              {site.email && (
                <li>
                  <a href={`mailto:${site.email}`}>{site.email}</a>
                </li>
              )}
              {site.instagram && (
                <li>
                  <a href={site.instagram} target="_blank" rel="noopener noreferrer">
                    Instagram
                  </a>
                </li>
              )}
            </ul>
          </div>

          <div>
            <h2>Endereço</h2>
            <address>
              {enderecoLinha1}
              {enderecoLinha2 && (
                <>
                  <br />
                  {enderecoLinha2}
                </>
              )}
            </address>
            <a className="rodape-mapa" href={linkMapa} target="_blank" rel="noopener noreferrer">
              Ver no mapa
            </a>
          </div>
        </div>

        <div className="rodape-base">
          <p>
            © {ano} {site.nome}. Todos os direitos reservados.
          </p>
          <button type="button" className="rodape-link" onClick={() => dialogRef.current?.showModal()}>
            Política de privacidade
          </button>
        </div>
      </div>
      <Privacidade dialogRef={dialogRef} />
    </footer>
  )
}
