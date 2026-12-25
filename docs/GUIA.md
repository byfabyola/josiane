# Guia de manutenção — Ateliê de Costura

Site institucional para o ateliê: ajustes, barras, consertos e confecção de vestidos infantis.
Feito com **React + Vite**, sem backend e sem serviços pagos. Os contatos vão direto para o WhatsApp.

---

## 1. Rodar no computador

Pré-requisito: [Node.js](https://nodejs.org) 20 ou mais recente.

```bash
npm install        # só na primeira vez
npm run dev        # abre em http://localhost:5173 (atualiza ao salvar)
npm run build      # gera a versão final na pasta dist/
npm run preview    # mostra a versão final em http://localhost:4173
```

---

## 2. Onde fica cada coisa

```
src/config/site.js      ← NOME, TELEFONE, ENDEREÇO, HORÁRIOS, SERVIÇOS, MENSAGENS, DEPOIMENTOS
src/data/portfolio.js   ← lista de fotos da galeria
public/portfolio/       ← fotos da galeria (otimizadas, .webp)
public/images/          ← foto da costureira
public/og-image.jpg     ← imagem que aparece ao compartilhar o link (WhatsApp, Facebook…)
fotos-originais/        ← onde você coloca fotos novas antes de otimizar
scripts/otimizar-fotos.mjs  ← o script do "npm run fotos"
src/components/         ← cada seção do site (um .jsx + um .css)
src/styles/base.css     ← cores, fontes e botões (identidade visual)
img/                    ← suas fotos originais (não são usadas diretamente pelo site)
```

---

## 3. Alterar nome, endereço, telefone e horários

Tudo fica em **`src/config/site.js`**. Abra, altere o texto entre aspas e salve.

| O que mudar | Campo |
|---|---|
| Nome do ateliê | `nome` |
| Slogan | `slogan` |
| WhatsApp (só números, com 55 + DDD) | `whatsapp: '5533998616493'` |
| Como o telefone aparece escrito | `telefoneExibicao` |
| Rua, bairro, cidade, estado, CEP | `endereco` |
| Link exato do Google Maps (opcional) | `endereco.linkMapa` |
| Horários | `horarios` |
| Nome (Josiane), anos de experiência e história | `costureira` |
| Textos e mensagens dos serviços | `servicos` |
| Depoimentos | `depoimentos` |
| Endereço final do site (depois de publicar) | `url` |

### Cidade (precisa de confirmação)

A cidade **Virgem da Lapa – MG** já está escrita, mas fica **escondida** até ser confirmada:

```js
cidade: 'Virgem da Lapa',
cidadeConfirmada: false,   // ← troque para true depois de confirmar
```

Com `true`, a cidade passa a aparecer no endereço, no título da página, na descrição para o Google
e nos dados de SEO local (“costureira em Virgem da Lapa”, “conserto de roupas em Virgem da Lapa”).

### Horários

```js
horarios: [
  { dias: 'Segunda a sexta', horas: '8h às 18h' },
  { dias: 'Sábado', horas: '8h às 12h' },
],
```

Enquanto a lista estiver vazia (`[]`), o site mostra “Combine o melhor horário pelo WhatsApp”.

### Sobre a costureira

```js
costureira: {
  nome: 'Nome dela',
  anosDeExperiencia: 20,          // número, sem aspas — aparece num selo sobre a foto
  historia: 'Primeiro parágrafo…\n\nSegundo parágrafo…',
  foto: '/images/costureira.webp',
  ...
}
```

Campos vazios não aparecem. Nada é inventado.

### Depoimentos

A seção fica **escondida** até existir pelo menos um depoimento real (com autorização da cliente):

```js
depoimentos: [
  { nome: 'Ana P.', texto: 'O vestido ficou lindo!', servico: 'Vestido infantil' },
],
```

---

## 4. Adicionar fotos reais ao portfólio

1. Copie as fotos dos vestidos (do celular mesmo, JPG/PNG/HEIC) para a pasta **`fotos-originais/`**.
   Dê nomes simples, por exemplo `vestido-junino.jpg`.
2. No terminal, rode:
   ```bash
   npm run fotos
   ```
   Isso cria versões leves em `public/portfolio/` (`vestido-junino.webp` e `vestido-junino-thumb.webp`).
3. Abra **`src/data/portfolio.js`** e acrescente uma linha na lista `trabalhos`:
   ```js
   { arquivo: 'vestido-junino', titulo: 'Vestido junino com babados' },
   ```
   - `destaque: true` → a foto aparece maior na galeria
   - `recorte: true` → só para fotos com fundo removido (ganham fundo rosado)
4. Salve. A ordem da lista é a ordem da galeria.

**Dicas para boas fotos:** luz natural (perto de uma janela, sem sol direto), fundo liso e claro,
peça bem passada e celular na vertical.

> As fotos atuais foram as enviadas por você, apenas com o fundo preto removido e otimizadas.

### Trocar a foto da costureira

Substitua `public/images/costureira.webp` (900×900) e `public/images/costureira-480.webp` (480×480)
mantendo os mesmos nomes. Se usar outra extensão, ajuste `costureira.foto` em `site.js`.

---

## 5. Publicar grátis

### Opção A — Netlify (mais simples, sem GitHub)

1. Rode `npm run build`.
2. Acesse <https://app.netlify.com/drop> (crie uma conta grátis).
3. **Arraste a pasta `dist/`** para a página. Pronto: o site recebe um endereço `algo.netlify.app`.
4. Para atualizar depois: `npm run build` e arraste a `dist/` de novo em *Deploys*.

### Opção B — Vercel ou Netlify com GitHub (atualiza sozinho)

1. Crie um repositório no GitHub e envie esta pasta (o `.gitignore` já exclui `node_modules` e `dist`).
2. **Vercel:** <https://vercel.com/new> → *Import* o repositório → clique em *Deploy*.
   **Netlify:** *Add new site → Import an existing project* → escolha o repositório → *Deploy*.
3. As configurações já estão em `vercel.json` / `netlify.toml` (comando `npm run build`, pasta `dist`).
4. A cada alteração enviada ao GitHub, o site é republicado automaticamente.

### Opção C — GitHub Pages (configurado para `byfabyola/josiane`)

O arquivo `.github/workflows/deploy.yml` já publica o site sozinho a cada envio para a branch `main`.

1. Envie o projeto para <https://github.com/byfabyola/josiane> (comandos abaixo).
2. No repositório: **Settings → Pages → Source → GitHub Actions**.
3. Acompanhe na aba **Actions**. Em 1–2 minutos o site fica em
   **<https://byfabyola.github.io/josiane/>**.

```bash
git init
git add .
git commit -m "Site do ateliê"
git branch -M main
git remote add origin https://github.com/byfabyola/josiane.git
git push -u origin main
```

Para atualizar depois: altere os arquivos e rode `git add .`, `git commit -m "..."` e `git push`.

O repositório precisa ser **público** (no plano gratuito, o Pages não funciona em repositório privado).
Se trocar de endereço (outro repositório ou domínio próprio), atualize `url` em `src/config/site.js`.
Para domínio próprio no Pages: **Settings → Pages → Custom domain**, e no Registro.br crie quatro
registros **A** (`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`) e um
**CNAME** `www` → `byfabyola.github.io`.

### Depois de publicar

Coloque o endereço final em `url` no `site.js` (ex.: `'https://atelie-de-costura.netlify.app'`)
e publique de novo. Isso ativa o link canônico, o `sitemap.xml` e a imagem de
compartilhamento com endereço completo (necessário para WhatsApp/Facebook mostrarem a prévia).

---

## 6. Conectar um domínio próprio (ex.: `ateliedecostura.com.br`)

1. Registre o domínio — para `.com.br`, em <https://registro.br> (≈ R$ 40/ano).
2. **Vercel:** *Project → Settings → Domains → Add* e digite o domínio.
   **Netlify:** *Site configuration → Domain management → Add a domain*.
3. A plataforma mostra os registros DNS a criar. No Registro.br: *Domínio → DNS → Editar zona*
   e crie os registros indicados (normalmente um `A` para o domínio e um `CNAME` para o `www`).
   Outra opção é trocar os *servidores DNS* do domínio pelos da Netlify/Vercel.
4. Aguarde a propagação (de minutos até 24 h). O HTTPS (cadeado) é ativado automaticamente e de graça.
5. Atualize `url` no `site.js` com o domínio novo e publique novamente.

---

## 7. SEO local — próximos passos recomendados

- Confirmar a cidade (`cidadeConfirmada: true`).
- Criar o **Perfil da Empresa no Google** (<https://business.google.com>) com o mesmo nome,
  endereço e telefone do site, e colocar o link do site nele. É o que mais ajuda a aparecer em
  “costureira perto de mim” e no Google Maps.
- Pedir às clientes satisfeitas que deixem avaliação **no Google** (o site não exibe avaliações inventadas).
- Cadastrar o site no **Google Search Console** e enviar o `sitemap.xml`.

---

## O que o site faz (e não faz)

- ✅ Todos os botões de orçamento abrem o WhatsApp com uma mensagem já escrita (uma para cada serviço).
- ✅ O formulário monta a mensagem e abre o WhatsApp — **não** envia nem guarda dados em servidor.
- ✅ Sem cookies de rastreamento. Política de privacidade simples no rodapé.
- ✅ Acessível: navegação por teclado, textos alternativos, contraste, respeita “reduzir movimento”.
- ❌ Não exibe preços, prazos, avaliações nem tempo de experiência que não tenham sido informados.
