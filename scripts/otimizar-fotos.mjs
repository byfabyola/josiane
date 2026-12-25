/* ==========================================================================
   Otimiza fotos para a galeria.
   Uso:  npm run fotos
   Lê:   fotos-originais/*.jpg|jpeg|png|webp|heic
   Gera: public/portfolio/NOME.webp        (até 1000×1250, para a ampliação)
         public/portfolio/NOME-thumb.webp  (até 520×650, para a grade)
   O NOME é o nome do arquivo original em minúsculas, sem acentos/espaços.
   ========================================================================== */
import { readdir, mkdir } from 'node:fs/promises'
import { join, parse } from 'node:path'
import sharp from 'sharp'

const ORIGEM = 'fotos-originais'
const DESTINO = join('public', 'portfolio')

const slug = (s) =>
  s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

await mkdir(ORIGEM, { recursive: true })
await mkdir(DESTINO, { recursive: true })

const arquivos = (await readdir(ORIGEM)).filter((f) => /\.(jpe?g|png|webp|heic|avif)$/i.test(f))
if (!arquivos.length) {
  console.log(`Nenhuma foto encontrada em "${ORIGEM}/". Coloque as fotos lá e rode de novo.`)
  process.exit(0)
}

for (const f of arquivos) {
  const nome = slug(parse(f).name)
  const entrada = sharp(join(ORIGEM, f)).rotate() // respeita a orientação do celular
  await entrada.clone().resize(1000, 1250, { fit: 'inside', withoutEnlargement: true }).webp({ quality: 82 }).toFile(join(DESTINO, `${nome}.webp`))
  await entrada.clone().resize(520, 650, { fit: 'inside', withoutEnlargement: true }).webp({ quality: 78 }).toFile(join(DESTINO, `${nome}-thumb.webp`))
  console.log(`✔ ${f}  →  ${nome}   (use  arquivo: '${nome}'  em src/data/portfolio.js)`)
}
