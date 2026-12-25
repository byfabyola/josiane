import { useEffect, useRef } from 'react'
import { asset } from '../utils/asset.js'
import { Anterior, Fechar, Proximo } from './Icones.jsx'
import './Lightbox.css'

/**
 * Visualizador de fotos em tela cheia.
 * Teclado: ← → navegam, Esc fecha. Celular: deslize para os lados.
 */
export default function Lightbox({ itens, indice, aoMudar, aoFechar }) {
  const fecharRef = useRef(null)
  const dialogRef = useRef(null)
  const toqueX = useRef(null)
  const total = itens.length
  const item = itens[indice]

  const ir = (passo) => aoMudar((indice + passo + total) % total)

  // Foco, rolagem travada e devolução do foco ao fechar
  useEffect(() => {
    const anterior = document.activeElement
    document.body.style.overflow = 'hidden'
    fecharRef.current?.focus()
    return () => {
      document.body.style.overflow = ''
      anterior?.focus?.()
    }
  }, [])

  // Teclado (inclui manter o foco dentro do visualizador)
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') aoFechar()
      else if (e.key === 'ArrowRight') ir(1)
      else if (e.key === 'ArrowLeft') ir(-1)
      else if (e.key === 'Tab') {
        const focaveis = dialogRef.current.querySelectorAll('button')
        const primeiro = focaveis[0]
        const ultimo = focaveis[focaveis.length - 1]
        if (e.shiftKey && document.activeElement === primeiro) {
          e.preventDefault()
          ultimo.focus()
        } else if (!e.shiftKey && document.activeElement === ultimo) {
          e.preventDefault()
          primeiro.focus()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  // Pré-carrega as fotos vizinhas para a navegação ficar instantânea
  useEffect(() => {
    ;[1, -1].forEach((p) => {
      const viz = itens[(indice + p + total) % total]
      if (viz) new Image().src = asset(`portfolio/${viz.arquivo}.webp`)
    })
  }, [indice, itens, total])

  if (!item) return null

  return (
    <div
      ref={dialogRef}
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`Foto ${indice + 1} de ${total}: ${item.titulo}`}
      onClick={(e) => e.target === e.currentTarget && aoFechar()}
      onTouchStart={(e) => (toqueX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (toqueX.current === null) return
        const dx = e.changedTouches[0].clientX - toqueX.current
        if (Math.abs(dx) > 50) ir(dx < 0 ? 1 : -1)
        toqueX.current = null
      }}
    >
      <button ref={fecharRef} type="button" className="lb-botao lb-fechar" onClick={aoFechar} aria-label="Fechar">
        <Fechar />
      </button>

      {total > 1 && (
        <button type="button" className="lb-botao lb-anterior" onClick={() => ir(-1)} aria-label="Foto anterior">
          <Anterior />
        </button>
      )}

      <figure className={`lb-figura ${item.recorte ? 'lb-recorte' : ''}`} key={item.arquivo}>
        <img src={asset(`portfolio/${item.arquivo}.webp`)} alt={item.titulo} />
        <figcaption>
          <span>{item.titulo}</span>
          <span className="lb-contador">
            {indice + 1} / {total}
          </span>
        </figcaption>
      </figure>

      {total > 1 && (
        <button type="button" className="lb-botao lb-proximo" onClick={() => ir(1)} aria-label="Próxima foto">
          <Proximo />
        </button>
      )}
    </div>
  )
}
