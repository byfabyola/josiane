/* Ícones de traço fino desenhados para o ateliê (SVG inline, sem bibliotecas).
   Todos herdam a cor do texto (currentColor). */

const base = {
  width: 24,
  height: 24,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: 'false',
}

/** Agulha com linha formando um laço — usado no logotipo. */
export const Agulha = (p) => (
  <svg {...base} {...p}>
    <path d="M19.5 3.5 6 17" />
    <ellipse cx="18.6" cy="4.4" rx=".9" ry=".5" transform="rotate(-45 18.6 4.4)" />
    <path d="M6 17c-2.2 1.6-3.2 3.3-1.6 3.9 1.9.7 3.3-2.6 6.1-2.4 2.4.2 2.6 2.5 5 2.1" />
  </svg>
)

export const Tesoura = (p) => (
  <svg {...base} {...p}>
    <circle cx="6" cy="6.5" r="2.5" />
    <circle cx="6" cy="17.5" r="2.5" />
    <path d="M8.2 7.8 20 16.5M8.2 16.2 20 7.5M12.4 12h.01" />
  </svg>
)

/** Fita métrica — Ajustes. */
export const Fita = (p) => (
  <svg {...base} {...p}>
    <circle cx="9" cy="10" r="6" />
    <circle cx="9" cy="10" r="1.6" />
    <path d="M15 10v6.5a1.5 1.5 0 0 0 1.5 1.5H21" />
    <path d="M17.5 18v-1.6M19.5 18v-1.1M3.6 7.4l1.3.8M5.6 4.7l.8 1.2M9 4v1.5" />
  </svg>
)

/** Calça com barra marcada — Barras. */
export const Barra = (p) => (
  <svg {...base} {...p}>
    <path d="M7 3h10l1.5 18h-4.2L12 9.5 9.7 21H5.5z" />
    <path d="M5.8 18h3.9M14.3 18h3.9" strokeDasharray="1.2 1.4" />
    <path d="M7 6h10" />
  </svg>
)

/** Zíper — Consertos. */
export const Ziper = (p) => (
  <svg {...base} {...p}>
    <path d="M12 2.5v12" />
    <path d="M10 4.5h1.2M12.8 6.5H14M10 8.5h1.2M12.8 10.5H14M10 12.5h1.2" />
    <rect x="9.8" y="14.5" width="4.4" height="3.2" rx="1" />
    <path d="M12 17.7v1.3" />
    <circle cx="12" cy="20.5" r="1.5" />
  </svg>
)

/** Vestido infantil com laço. */
export const Vestido = (p) => (
  <svg {...base} {...p}>
    <path d="M9 3c.6 1.3 1.6 2 3 2s2.4-.7 3-2l2.5 1.4-1.6 3.3L15 9.5l4.5 10.5c-2.2 1.1-4.7 1.5-7.5 1.5S6.7 21.1 4.5 20L9 9.5 8.1 7.7 6.5 4.4z" />
    <path d="M9 9.5h6" />
    <path d="M12 9.5l-1.6-1v2zM12 9.5l1.6-1v2z" />
  </svg>
)

export const Carretel = (p) => (
  <svg {...base} {...p}>
    <path d="M6 3h12M6 21h12M7.5 3v18M16.5 3v18" />
    <path d="M7.5 7.5 16.5 6M7.5 10.5l9-1.5M7.5 13.5l9-1.5M7.5 16.5l9-1.5" />
  </svg>
)

export const Coracao = (p) => (
  <svg {...base} {...p}>
    <path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.3 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z" />
    <path d="M8.2 10.4c.3-1 1-1.6 2-1.8" />
  </svg>
)

export const Lupa = (p) => (
  <svg {...base} {...p}>
    <circle cx="10.5" cy="10.5" r="6" />
    <path d="m15 15 5.5 5.5M8 10.5h5M10.5 8v5" />
  </svg>
)

/** Botão de costura — acabamento. */
export const Botao = (p) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="12" r="8.5" />
    <circle cx="12" cy="12" r="5.5" strokeDasharray="1.4 1.6" />
    <circle cx="10.6" cy="10.6" r=".7" />
    <circle cx="13.4" cy="10.6" r=".7" />
    <circle cx="10.6" cy="13.4" r=".7" />
    <circle cx="13.4" cy="13.4" r=".7" />
  </svg>
)

export const Estrela = (p) => (
  <svg {...base} {...p}>
    <path d="M12 3.5v4M12 16.5v4M3.5 12h4M16.5 12h4M6 6l2.6 2.6M15.4 15.4 18 18M6 18l2.6-2.6M15.4 8.6 18 6" />
  </svg>
)

export const Conversa = (p) => (
  <svg {...base} {...p}>
    <path d="M4 5.5A1.5 1.5 0 0 1 5.5 4h13A1.5 1.5 0 0 1 20 5.5v9a1.5 1.5 0 0 1-1.5 1.5H10l-4.5 4v-4h0A1.5 1.5 0 0 1 4 14.5z" />
    <path d="M8 9h8M8 12h5" />
  </svg>
)

export const Camera = (p) => (
  <svg {...base} {...p}>
    <path d="M3.5 8.5A1.5 1.5 0 0 1 5 7h2.2l1.5-2h6.6l1.5 2H19a1.5 1.5 0 0 1 1.5 1.5v9A1.5 1.5 0 0 1 19 19H5a1.5 1.5 0 0 1-1.5-1.5z" />
    <circle cx="12" cy="13" r="3.5" />
  </svg>
)

export const Etiqueta = (p) => (
  <svg {...base} {...p}>
    <path d="M3.5 12.2V4.5a1 1 0 0 1 1-1h7.7l8.3 8.3a1 1 0 0 1 0 1.4l-7.3 7.3a1 1 0 0 1-1.4 0z" />
    <circle cx="8" cy="8" r="1.4" />
  </svg>
)

export const Pin = (p) => (
  <svg {...base} {...p}>
    <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" />
    <circle cx="12" cy="10" r="2.3" />
  </svg>
)

export const Telefone = (p) => (
  <svg {...base} {...p}>
    <path d="M5 4h3.5l1.5 4-2 1.3a11 11 0 0 0 6.7 6.7L16 14l4 1.5V19a1.5 1.5 0 0 1-1.6 1.5C10.6 20 4 13.4 3.5 5.6A1.5 1.5 0 0 1 5 4z" />
  </svg>
)

export const Relogio = (p) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5V12l3 2" />
  </svg>
)

export const Seta = (p) => (
  <svg {...base} {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
)

export const Fechar = (p) => (
  <svg {...base} {...p}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
)

export const Anterior = (p) => (
  <svg {...base} {...p}>
    <path d="M15 5 8 12l7 7" />
  </svg>
)

export const Proximo = (p) => (
  <svg {...base} {...p}>
    <path d="M9 5l7 7-7 7" />
  </svg>
)

export const Menu = (p) => (
  <svg {...base} {...p}>
    <path d="M4 7h16M4 12h16M4 17h10" />
  </svg>
)

/** Logotipo oficial do WhatsApp (preenchido). */
export const WhatsApp = (p) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" {...p}>
    <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.05-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.6-.91-2.2-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.32l-.34-.2-3.57.94.95-3.48-.22-.36a9.43 9.43 0 0 1-1.44-5.03c0-5.2 4.24-9.44 9.45-9.44 2.52 0 4.89.99 6.67 2.77a9.37 9.37 0 0 1 2.76 6.68c0 5.21-4.24 9.44-9.45 9.44m8.04-17.48A11.3 11.3 0 0 0 12.05.69C5.78.69.68 5.79.68 12.06c0 2 .53 3.96 1.52 5.68L.6 23.6l6-1.57a11.33 11.33 0 0 0 5.44 1.38h.01c6.27 0 11.37-5.1 11.37-11.37 0-3.04-1.18-5.9-3.33-8.04" />
  </svg>
)

/** Mapa nome → ícone para os serviços (usado em site.js). */
export const iconesServico = { ajuste: Tesoura, barra: Barra, conserto: Ziper, vestido: Vestido }
