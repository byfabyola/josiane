import { useEffect } from 'react'

/**
 * Animação discreta de entrada: elementos com o atributo `data-reveal`
 * aparecem suavemente quando chegam perto da área visível.
 *
 * Usa uma checagem de posição a cada quadro de rolagem (em vez de
 * IntersectionObserver) para nunca "pular" um elemento quando a rolagem é
 * muito rápida ou quando se clica num link do menu. Respeita a preferência
 * "reduzir movimento" do sistema.
 */
export function useReveal(deps = []) {
  useEffect(() => {
    let pendentes = [...document.querySelectorAll('[data-reveal]:not(.is-visible)')]
    const mostrar = (el) => el.classList.add('is-visible')

    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      pendentes.forEach(mostrar)
      return
    }

    let agendado = false
    const verificar = () => {
      agendado = false
      const limite = window.innerHeight * 0.92
      pendentes = pendentes.filter((el) => {
        if (el.getBoundingClientRect().top < limite) {
          mostrar(el)
          return false
        }
        return true
      })
      if (!pendentes.length) desligar()
    }
    const agendar = () => {
      if (!agendado) {
        agendado = true
        requestAnimationFrame(verificar)
      }
    }
    const desligar = () => {
      window.removeEventListener('scroll', agendar)
      window.removeEventListener('resize', agendar)
    }

    window.addEventListener('scroll', agendar, { passive: true })
    window.addEventListener('resize', agendar)
    verificar() // primeira checagem imediata: o topo da página aparece sem esperar
    return desligar
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}
