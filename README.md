<div align="center">

# ✂️ Ateliê de Costura

**Site profissional para o ateliê da Josiane — ajustes, barras, consertos e vestidos infantis feitos à mão.**

*Qualidade, carinho e cuidado em cada detalhe!*

### 🌐 [byfabyola.github.io/josiane](https://byfabyola.github.io/josiane/)

[![Publicar no GitHub Pages](https://github.com/byfabyola/josiane/actions/workflows/deploy.yml/badge.svg)](https://github.com/byfabyola/josiane/actions/workflows/deploy.yml)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Responsivo](https://img.shields.io/badge/layout-responsivo-D98A9E)

</div>

<p align="center">
  <img src="docs/preview-desktop.jpg" alt="Página inicial do site no computador" width="72%" />
  &nbsp;
  <img src="docs/preview-mobile.jpg" alt="Página inicial do site no celular" width="22%" />
</p>

---

## Sobre o projeto

Presença digital para um pequeno ateliê de costura familiar. O objetivo é apresentar os serviços,
mostrar os vestidos infantis confeccionados e levar a cliente direto a uma conversa no **WhatsApp**
para pedir orçamento — sem cadastro, sem backend e sem custos de hospedagem.

A identidade visual foi criada para o ateliê: paleta em rosa claro, rosa antigo, marsala e bege,
tipografia serifada (Playfair Display) com texto em Jost, molduras em arco e um motivo de
**pesponto** (linha tracejada de costura) que se repete em todo o site.

<p align="center">
  <img src="docs/preview-sobre.jpg" alt="Seção Sobre com a foto da Josiane" width="80%" />
</p>

## Funcionalidades

- **Serviços** em cartões, cada um com botão que abre o WhatsApp com uma mensagem própria
  (ajustes, barras, consertos e confecção de vestidos infantis).
- **Galeria de vestidos** com ampliação em tela cheia, navegação por setas, teclado e gesto de deslizar.
- **Formulário de orçamento** que valida os campos e monta a mensagem pronta no WhatsApp
  (nenhum dado é enviado a servidor ou armazenado).
- **Botão flutuante do WhatsApp** visível em todas as seções.
- Cabeçalho fixo, menu de tela cheia no celular e destaque da seção ativa.
- Localização com link para o **Google Maps** e ligação direta.
- Política de privacidade simples (LGPD) em janela no rodapé.
- Seção de depoimentos preparada — aparece só quando houver avaliações reais.

## Qualidade

- **Responsivo** e pensado primeiro para o celular (testado em 390, 768 e 1440 px).
- **Acessível:** HTML semântico, navegação por teclado, foco visível, textos alternativos e
  respeito à preferência “reduzir movimento”.
- **SEO local:** título, descrição, Open Graph e dados estruturados (`LocalBusiness`) gerados
  automaticamente a partir da configuração, além de `sitemap.xml` e `robots.txt`.
- **Leve:** fotos em WebP otimizadas (de ~2 MB para 30–200 KB), fontes hospedadas no próprio site,
  ~80 KB de JavaScript comprimido.

## Tecnologias

| | |
|---|---|
| Interface | React 19 + CSS moderno (sem frameworks de UI) |
| Build | Vite 8 |
| Fontes | Playfair Display e Jost via Fontsource |
| Imagens | Script próprio com `sharp` (`npm run fotos`) |
| Deploy | GitHub Actions → GitHub Pages |

## Rodar localmente

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # gera a pasta dist/
npm run preview   # testa a versão final
```

## Estrutura

```
src/config/site.js       nome, contato, endereço, horários, serviços e mensagens (tudo editável)
src/data/portfolio.js    lista de vestidos da galeria
src/components/          uma seção por componente (.jsx + .css)
public/portfolio/        fotos otimizadas
scripts/                 otimizador de fotos
.github/workflows/       publicação automática no GitHub Pages
docs/GUIA.md             guia completo de manutenção
```

## Manutenção

Quase tudo se altera em **um único arquivo**: [`src/config/site.js`](src/config/site.js).
O passo a passo para trocar contatos e horários, adicionar fotos de vestidos, confirmar a cidade,
publicar e conectar um domínio próprio está no **[Guia de manutenção](docs/GUIA.md)**.

## Deploy

Cada envio para a branch `main` publica o site automaticamente pelo
[GitHub Actions](.github/workflows/deploy.yml) em **https://byfabyola.github.io/josiane/**.

---

<div align="center">
<sub>Feito com carinho para valorizar o trabalho artesanal da Josiane.</sub>
</div>
