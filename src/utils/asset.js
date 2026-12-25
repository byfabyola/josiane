/** Resolve caminhos de arquivos da pasta `public/` respeitando o `base` do Vite. */
export const asset = (caminho) => import.meta.env.BASE_URL + caminho.replace(/^\/+/, '')
