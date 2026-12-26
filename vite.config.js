import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { site, seo, cidade } from './src/config/site.js'

/* --------------------------------------------------------------------------
   Plugin "seo-do-ateliê": lê src/config/site.js e escreve no index.html
   o título, a descrição, as etiquetas Open Graph e os dados estruturados
   (JSON-LD) para o Google. Assim, o SEO acompanha o arquivo de configuração
   sem precisar editar o HTML. Também gera robots.txt e sitemap.xml.
   -------------------------------------------------------------------------- */
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function seoDoAtelie() {
  const url = site.url.replace(/\/$/, '')
  const imagem = `${url}/og-image.jpg`
  const e = site.endereco

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: site.nome,
    slogan: site.slogan,
    description: seo.descricao,
    telephone: `+${site.whatsapp}`,
    ...(url && { url, image: imagem }),
    address: {
      '@type': 'PostalAddress',
      streetAddress: e.rua,
      ...(cidade && { addressLocality: cidade }),
      addressRegion: e.estado,
      ...(e.cep && { postalCode: e.cep }),
      addressCountry: 'BR',
    },
    ...(e.latitude && e.longitude && { geo: { '@type': 'GeoCoordinates', latitude: e.latitude, longitude: e.longitude } }),
    ...(e.linkMapa && { hasMap: e.linkMapa }),
    ...(cidade && { areaServed: `${cidade} – ${e.estado}` }),
    makesOffer: site.servicos.map((s) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: s.titulo, description: s.descricao },
    })),
  }

  const palavras = [
    'costureira', 'ateliê de costura', 'ajustes de roupas', 'barra de calça',
    'conserto de roupas', 'troca de zíper', 'vestidos infantis', 'confecção de vestidos infantis',
    'ateliê de costura infantil', 'costureira perto de mim',
    ...(cidade ? [`costureira em ${cidade}`, `conserto de roupas em ${cidade}`] : []),
  ].join(', ')

  const tags = [
    `<title>${esc(seo.titulo)}</title>`,
    `<meta name="description" content="${esc(seo.descricao)}" />`,
    `<meta name="keywords" content="${esc(palavras)}" />`,
    url && `<link rel="canonical" href="${url}/" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="pt_BR" />`,
    `<meta property="og:site_name" content="${esc(site.nome)}" />`,
    `<meta property="og:title" content="${esc(seo.titulo)}" />`,
    `<meta property="og:description" content="${esc(seo.descricao)}" />`,
    url && `<meta property="og:url" content="${url}/" />`,
    // Sem domínio definido, usamos caminho relativo (funciona na prévia; preencha `url` para redes sociais).
    `<meta property="og:image" content="${url ? imagem : '/og-image.jpg'}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(`${site.nome} – vestidos infantis e costura`)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    cidade && `<meta name="geo.region" content="BR-${e.estado}" />`,
    cidade && `<meta name="geo.placename" content="${esc(cidade)}" />`,
    e.latitude && `<meta name="geo.position" content="${e.latitude};${e.longitude}" />`,
    `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`,
  ].filter(Boolean).join('\n    ')

  return {
    name: 'seo-do-atelie',
    transformIndexHtml: (html) => html.replace('<!-- SEO -->', tags).replaceAll('%TELEFONE%', esc(site.telefoneExibicao)),
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n${url ? `Sitemap: ${url}/sitemap.xml\n` : ''}`,
      })
      if (url) {
        this.emitFile({
          type: 'asset',
          fileName: 'sitemap.xml',
          source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${url}/</loc><changefreq>monthly</changefreq><priority>1.0</priority></url>\n</urlset>\n`,
        })
      }
    },
  }
}

export default defineConfig({
  plugins: [react(), seoDoAtelie()],
  // Caminhos relativos: o site funciona em qualquer hospedagem/pasta.
  base: './',
})
