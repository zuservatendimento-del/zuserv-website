# Website ZUSERV, LTD

## Instalação (Node.js 22)
    npm install
    npm run dev       # desenvolvimento
    npm run build     # gera dist/
    npm run preview   # testa o build

## Antes de publicar
1. Coloque `logo.png` e `hero-banner.webp` (idealmente abaixo de 300 KB) em `public/assets/`.
2. Preencha os contactos em `src/config.js`.
3. Reveja os textos de missão e visão (`src/pages/Sobre.jsx`): são uma proposta.

## Publicar no GitHub Pages
1. Crie um repositório e envie o projecto, incluindo a pasta `.github`, para o ramo `main`.
2. Em Settings > Pages > Source escolha **GitHub Actions**.
3. Cada envio para `main` publica automaticamente (ver separador Actions).

## Actualizar
Edite, teste com `npm run dev`, depois `git add .`, `git commit -m "Actualização"` e `git push`.

## Produtos
Edite `src/data/produtos.js` e ponha as fotos em `public/assets/produtos/`:

    export const produtos = [
      { nome: 'Nome real', categoria: 'Portáteis', descricao: '...', preco: '', imagem: 'produtos/foto.webp' },
    ]

A categoria tem de coincidir com a lista `categorias`. Os nomes devem ser únicos.

## Serviços
Edite `src/data/servicos.js` (lista `itens`, ou um novo objecto com `id`, `nome`, `Icon`, `cor`, `texto`).

## Domínio próprio (futuro)
1. Em Settings > Pages > Custom domain, indique o domínio.
2. No fornecedor DNS: CNAME de `www` para `UTILIZADOR.github.io`; para o domínio raiz, os registos A indicados na documentação do GitHub Pages.
3. Active **Enforce HTTPS**. Os caminhos são relativos, por isso o código não muda.

## Integrações e SEO
- Formulário com backend: altere `enviar()` em `Contactos.jsx` e a CSP em `index.html` (`connect-src`).
- Google Maps: preencha `mapaEmbed` e acrescente `frame-src https://www.google.com` à CSP.
- CMS/catálogo dinâmico: substitua os ficheiros de `src/data/` por pedidos à API.
- As rotas usam `#/` (sem erros 404 no Pages), o que limita a indexação por página. Para SEO mais forte, considere pré-renderização.
