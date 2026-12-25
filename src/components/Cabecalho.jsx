import { useEffect, useState } from 'react'
import { site } from '../config/site.js'
import { linkWhatsApp } from '../utils/whatsapp.js'
import { Agulha, Fechar, Menu, WhatsApp } from './Icones.jsx'
import './Cabecalho.css'

export const itensMenu = [
  { id: 'inicio', nome: 'Início' },
  { id: 'servicos', nome: 'Serviços' },
  { id: 'sobre', nome: 'Sobre' },
  { id: 'portfolio', nome: 'Portfólio' },
  { id: 'contato', nome: 'Contato' },
]

/** Logotipo tipográfico com agulha — reutilizado no rodapé. */
export function Logo({ claro = false }) {
  return (
    <span className={`logo ${claro ? 'logo-claro' : ''}`}>
      <span className="logo-icone">
        <Agulha />
      </span>
      <span className="logo-texto">
        {site.nome}
        <small>costura &amp; vestidos infantis</small>
      </span>
    </span>
  )
}

export default function Cabecalho() {
  const [rolou, setRolou] = useState(false)
  const [aberto, setAberto] = useState(false)
  const [ativo, setAtivo] = useState('inicio')

  // Fundo sólido ao rolar
  useEffect(() => {
    const onScroll = () => setRolou(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Destaca no menu a seção visível
  useEffect(() => {
    const secoes = itensMenu.map((i) => document.getElementById(i.id)).filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setAtivo(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    secoes.forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [])

  // Menu do celular: trava a rolagem e fecha com Esc
  useEffect(() => {
    document.body.style.overflow = aberto ? 'hidden' : ''
    const onKey = (e) => e.key === 'Escape' && setAberto(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [aberto])

  const fechar = () => setAberto(false)

  return (
    <header className={`cabecalho ${rolou ? 'cabecalho-solido' : ''} ${aberto ? 'menu-aberto' : ''}`}>
      <div className="container cabecalho-inner">
        <a href="#inicio" className="cabecalho-logo" aria-label={`${site.nome} – voltar ao início`} onClick={fechar}>
          <Logo />
        </a>

        <nav id="menu-principal" className="nav" aria-label="Menu principal">
          <ul>
            {itensMenu.map((item, i) => (
              <li key={item.id} style={{ '--i': i }}>
                <a
                  href={`#${item.id}`}
                  className={ativo === item.id ? 'ativo' : undefined}
                  aria-current={ativo === item.id ? 'location' : undefined}
                  onClick={fechar}
                >
                  {item.nome}
                </a>
              </li>
            ))}
          </ul>
          <a className="btn btn-primario nav-cta-movel" href={linkWhatsApp()} target="_blank" rel="noopener noreferrer" onClick={fechar}>
            <WhatsApp /> Solicitar orçamento
          </a>
        </nav>

        <a className="btn btn-primario btn-pequeno cabecalho-cta" href={linkWhatsApp()} target="_blank" rel="noopener noreferrer">
          <WhatsApp /> Orçamento
        </a>

        <button
          className="menu-botao"
          aria-expanded={aberto}
          aria-controls="menu-principal"
          aria-label={aberto ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setAberto((v) => !v)}
        >
          {aberto ? <Fechar /> : <Menu />}
        </button>
      </div>
    </header>
  )
}
