# Vizforhever 3D, site do portfólio

Site estático de Heverton Salvador (artista 3D e engenheiro civil): capa dividida entre Archviz e Produtos, duas galerias, vídeos, currículo e contato.

## Estrutura

| Caminho | O que é |
| --- | --- |
| `site/` | O que vai para a hospedagem. É a pasta publicada. |
| `site/index.html` | Gerado pelo `build.py`. **Não edite à mão**: ele é sobrescrito. |
| `site/img/` | Cada imagem em três tamanhos WebP: `-s` (720 px), `-m` (1400 px), `-g` (até 2560 px). |
| `site/404.html` | Página de erro com a marca. |
| `site/_redirects` | Leva os links antigos do Adobe Portfolio (`/geral`, `/curriculo`) para as seções novas. |
| `site/_headers` | Cache das imagens e da fonte, mais cabeçalhos de segurança. |
| `build.py` | Textos, legendas, ordem das imagens. Gera `site/index.html`. |
| `style.css`, `app.js` | Visual e comportamento. São embutidos no HTML pelo `build.py`. |
| `scripts/health.py` | Teste de saúde: arquivos, redirecionamentos, 404, imagens e console. |
| `scripts/ensaio.sh` | Sobe o site no emulador do Cloudflare Pages e roda o teste de saúde. |

## Editar

1. Altere `build.py`, `style.css` ou `app.js`.
2. Rode `python3 build.py` (Python 3.12+ e ImageMagick, comando `identify`).
3. Veja em `http://localhost:8000` com `python3 -m http.server 8000 -d site`.
4. Antes de publicar, rode `scripts/ensaio.sh`. Só publique com `SAÚDE: OK`.

## Trocar ou incluir imagem

    magick original.jpg -resize 2560x2560\> -quality 80 site/img/a10-g.webp
    magick original.jpg -resize 1400x -quality 78 site/img/a10-m.webp
    magick original.jpg -resize 720x -quality 76 site/img/a10-s.webp

Depois inclua legenda e descrição na lista `C` do `build.py` e o código da imagem numa chamada `linha([...])`.
Se trocar uma imagem mantendo o mesmo nome, ela pode demorar até 7 dias para atualizar no navegador de quem já visitou (cache). Prefira um nome novo.

## Fluxo de trabalho

- `main` é produção. Nada vai direto para a `main`: cada mudança entra por um pull request.
- Cada pull request ganha um endereço de prévia no Cloudflare Pages. Revise no celular e no computador antes de aprovar.
- Para voltar uma versão: Cloudflare Pages → Deployments → versão anterior → Rollback.

A fonte Archivo usa a licença SIL Open Font License. Marcas e projetos das imagens pertencem aos seus donos.
