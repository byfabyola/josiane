import { useState } from 'react'
import { site, enderecoLinha1, enderecoLinha2, linkMapa } from '../config/site.js'
import { linkWhatsApp, linkTelefone } from '../utils/whatsapp.js'
import { Pin, Relogio, Seta, Telefone, WhatsApp } from './Icones.jsx'
import './Contato.css'

/** Formata o telefone enquanto a pessoa digita: (33) 99999-9999 */
function mascaraTelefone(v) {
  const d = v.replace(/\D/g, '').slice(0, 11)
  if (d.length <= 2) return d.length ? `(${d}` : ''
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`
}

const vazio = { nome: '', telefone: '', servico: '', mensagem: '' }

/**
 * O formulário NÃO envia dados para nenhum servidor: ele apenas monta uma
 * mensagem e abre uma conversa no WhatsApp, onde a pessoa confere e envia.
 */
function Formulario() {
  const [dados, setDados] = useState(vazio)
  const [erros, setErros] = useState({})
  const [aberto, setAberto] = useState(false)

  const alterar = (campo) => (e) => {
    const valor = campo === 'telefone' ? mascaraTelefone(e.target.value) : e.target.value
    setDados((d) => ({ ...d, [campo]: valor }))
    if (erros[campo]) setErros((er) => ({ ...er, [campo]: undefined }))
  }

  const validar = () => {
    const er = {}
    if (dados.nome.trim().length < 2) er.nome = 'Conte como podemos te chamar.'
    if (dados.telefone && dados.telefone.replace(/\D/g, '').length < 10) er.telefone = 'Confira o número com DDD.'
    if (!dados.servico) er.servico = 'Escolha um serviço.'
    return er
  }

  const enviar = (e) => {
    e.preventDefault()
    const er = validar()
    setErros(er)
    if (Object.keys(er).length) {
      document.getElementById(`campo-${Object.keys(er)[0]}`)?.focus()
      return
    }
    const linhas = [
      'Olá! Visitei o site do ateliê e gostaria de solicitar um orçamento.',
      '',
      `*Nome:* ${dados.nome.trim()}`,
      dados.telefone ? `*Telefone:* ${dados.telefone}` : null,
      `*Serviço:* ${dados.servico}`,
      dados.mensagem.trim() ? `*Mensagem:* ${dados.mensagem.trim()}` : null,
    ].filter((l) => l !== null)
    const url = linkWhatsApp(linhas.join('\n'))
    const janela = window.open(url, '_blank', 'noopener,noreferrer')
    if (!janela) window.location.href = url // caso o navegador bloqueie a nova aba
    setAberto(true)
  }

  const descr = (campo) => (erros[campo] ? `erro-${campo}` : undefined)

  return (
    <form className="formulario" onSubmit={enviar} noValidate aria-labelledby="form-titulo">
      <h3 id="form-titulo">Peça seu orçamento</h3>
      <p className="form-intro">Preencha abaixo e a mensagem já abre pronta no WhatsApp.</p>

      <div className="campo">
        <label htmlFor="campo-nome">Nome</label>
        <input
          id="campo-nome"
          name="nome"
          autoComplete="name"
          value={dados.nome}
          onChange={alterar('nome')}
          aria-invalid={!!erros.nome}
          aria-describedby={descr('nome')}
          required
        />
        {erros.nome && (
          <span className="campo-erro" id="erro-nome">
            {erros.nome}
          </span>
        )}
      </div>

      <div className="campo">
        <label htmlFor="campo-telefone">
          Telefone <span className="opcional">(opcional)</span>
        </label>
        <input
          id="campo-telefone"
          name="telefone"
          type="tel"
          inputMode="tel"
          autoComplete="tel-national"
          placeholder="(33) 99999-9999"
          value={dados.telefone}
          onChange={alterar('telefone')}
          aria-invalid={!!erros.telefone}
          aria-describedby={descr('telefone')}
        />
        {erros.telefone && (
          <span className="campo-erro" id="erro-telefone">
            {erros.telefone}
          </span>
        )}
      </div>

      <div className="campo campo-largo">
        <label htmlFor="campo-servico">Serviço desejado</label>
        <select
          id="campo-servico"
          name="servico"
          value={dados.servico}
          onChange={alterar('servico')}
          aria-invalid={!!erros.servico}
          aria-describedby={descr('servico')}
          required
        >
          <option value="" disabled>
            Selecione…
          </option>
          {site.servicos.map((s) => (
            <option key={s.id} value={s.titulo}>
              {s.titulo}
            </option>
          ))}
          <option value="Outro serviço de costura">Outro serviço de costura</option>
        </select>
        {erros.servico && (
          <span className="campo-erro" id="erro-servico">
            {erros.servico}
          </span>
        )}
      </div>

      <div className="campo campo-largo">
        <label htmlFor="campo-mensagem">
          Mensagem <span className="opcional">(opcional)</span>
        </label>
        <textarea
          id="campo-mensagem"
          name="mensagem"
          rows="4"
          placeholder="Ex.: preciso fazer a barra de uma calça jeans / vestido para aniversário de 3 anos…"
          value={dados.mensagem}
          onChange={alterar('mensagem')}
        />
      </div>

      <button type="submit" className="btn btn-primario campo-largo">
        <WhatsApp /> Enviar pelo WhatsApp
      </button>

      <p className="form-nota campo-largo" role="status">
        {aberto
          ? 'Pronto! Abrimos o WhatsApp com a sua mensagem — é só conferir e tocar em enviar.'
          : 'Seus dados não ficam salvos no site: eles vão apenas para a conversa no WhatsApp.'}
      </p>
    </form>
  )
}

export default function Contato() {
  return (
    <section id="contato" className="secao contato" aria-labelledby="contato-titulo">
      <div className="container">
        <header className="cabecalho-secao" data-reveal>
          <p className="sobretitulo">Contato</p>
          <h2 id="contato-titulo">
            Vamos conversar sobre <em>a sua peça</em>?
          </h2>
        </header>

        <div className="contato-grid">
          <div className="contato-info" data-reveal>
            <ul role="list" className="contato-lista">
              <li>
                <span className="contato-icone">
                  <WhatsApp />
                </span>
                <div>
                  <small>Telefone e WhatsApp</small>
                  <a href={linkTelefone}>{site.telefoneExibicao}</a>
                </div>
              </li>
              <li>
                <span className="contato-icone">
                  <Pin />
                </span>
                <address>
                  <small>Endereço</small>
                  {enderecoLinha1}
                  {enderecoLinha2 && (
                    <>
                      <br />
                      {enderecoLinha2}
                    </>
                  )}
                </address>
              </li>
              <li>
                <span className="contato-icone">
                  <Relogio />
                </span>
                <div>
                  <small>Horário de atendimento</small>
                  {site.horarios.length ? (
                    <dl className="horarios">
                      {site.horarios.map((h) => (
                        <div key={h.dias}>
                          <dt>{h.dias}</dt>
                          <dd>{h.horas}</dd>
                        </div>
                      ))}
                    </dl>
                  ) : (
                    <span>Combine o melhor horário pelo WhatsApp.</span>
                  )}
                </div>
              </li>
            </ul>

            <div className="contato-botoes">
              <a className="btn btn-primario" href={linkWhatsApp()} target="_blank" rel="noopener noreferrer">
                <WhatsApp /> Solicitar orçamento
              </a>
              <a className="btn btn-contorno" href={linkMapa} target="_blank" rel="noopener noreferrer">
                <Pin /> Abrir no Google Maps
              </a>
              <a className="link-seta" href={linkTelefone}>
                <Telefone /> <span>Ligar agora</span> <Seta />
              </a>
            </div>
          </div>

          <div data-reveal style={{ '--d': 1 }}>
            <Formulario />
          </div>
        </div>
      </div>
    </section>
  )
}
