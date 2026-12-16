# VIZFORHEVER 3D: contexto do projeto

Atualizado em 16/12/2026. Donos: Heverton Salvador (dono do site e da marca) e Vinicius Eduardo da Silva (cunhado, apoio técnico).

## 1. Objetivo

Ajudar o Heverton a ter o melhor site de portfólio 3D possível e a transformar as ideias dele em coisas prontas. O site serve para duas portas de entrada:

1. **Clientes:** construtoras, incorporadoras e marcas de eletrodomésticos e louças pedindo orçamento de imagens e vídeos 3D.
2. **Estúdios:** vagas de artista 3D (remoto, ou híbrido em Santa Catarina).

O Heverton decide o que entra. O Claude propõe, materializa, testa e explica. O Vinicius cuida da parte técnica (GitHub, hospedagem, domínio) até o Heverton se sentir à vontade para fazer sozinho.

## 2. Quem é o Heverton (do próprio site, conteúdo aprovado por ele)

- Artista 3D e engenheiro civil (UNIASSELVI); técnico em Edificações (SENAI). Mora em Rio dos Cedros (SC).
- Experiência: artista 3D finalizador na IMPROOV (jan 2026 até hoje); artista 3D generalista na Pimentel 3D (nov 2024 a dez 2025); autônomo em engenharia desde 2018 e em 3D desde 2023.
- Programas: 3ds Max, Corona Renderer, Photoshop, Revit, AutoCAD.
- Diferencial declarado: lê planta, corte e detalhe construtivo; isso aparece no encontro dos materiais e na proporção dos ambientes.
- Canais: Instagram @vizforhever.3d, Behance hevertorodrigo, LinkedIn hevertonsalvador, WhatsApp 47 99659 7152, heverton.rs.oficial@gmail.com.

## 3. O que EXISTE hoje

| Peça | Estado (verificado em 16/12/2026) |
| --- | --- |
| Site novo | Pronto, não publicado. HTML estático gerado por `build.py`. 9 interiores (archviz), 12 imagens de produto, 3 vídeos no YouTube, currículo e contato. |
| Site no ar | vizforhever.com.br mostra o **portfólio antigo no Adobe Portfolio** ("Heverton Rodrigo Salvador"). Páginas `/geral` e `/curriculo`. |
| Domínio | vizforhever.com.br, registrado no Registro.br pelo Heverton. DNS no próprio Registro.br (b.sec.dns.br e c.sec.dns.br). |
| Registros DNS atuais | `vizforhever.com.br` e `www` → A 151.101.0.119 e 151.101.192.119 (servidores do Adobe Portfolio), TTL 3600. Sem MX e sem TXT: o domínio não tem e-mail para quebrar. |
| Prévia do site novo | Artefato no Claude: https://claude.ai/artifact/4Gwy2uKPkuNGbPjotatojh |

### Verificação do site novo (local, 16/12/2026)

- Os 69 arquivos referenciados existem; `build.py` reproduz exatamente o `index.html`.
- Sem rolagem horizontal em 375, 768, 1280 e 1440 px, nas três vistas (início, archviz, produtos).
- axe-core (WCAG 2 A/AA + boas práticas): 0 violações nas três vistas.
- Teclado: ordem lógica, foco visível; o visor de imagens abre com Enter, navega com as setas, fecha com Esc e devolve o foco.
- Movimento reduzido respeitado.
- Lighthouse celular (servidor local): Desempenho 100, Acessibilidade 100, Boas práticas 100, SEO 100; LCP 1,6 s; CLS 0.
- **Não verificado:** contraste exato dos nomes "Archviz/Produtos" sobre as fotos da capa, aparelho celular real, e os números no Cloudflare de verdade.

### Ensaio de implantação (emulador local do Cloudflare Pages)

1. Versão boa publicada → `SAÚDE: OK`.
2. Versão quebrada (uma imagem e o `_redirects` faltando) → `SAÚDE: FALHOU`, com os erros apontados.
3. Reversão para a versão boa → `SAÚDE: OK`, arquivos idênticos ao original (sha256).

Lição do ensaio: sem `404.html`, o Cloudflare Pages devolve a página inicial para qualquer endereço errado, inclusive imagem faltando, e o erro fica invisível. Por isso existe `site/404.html`.

## 4. O que é PLANEJADO (nada disso foi feito ainda)

1. **GitHub:** repositório `vizforhever3d` na conta do Heverton, com o Vinicius como colaborador. `main` = produção; mudanças por pull request.
2. **Cloudflare Pages** ligado ao repositório, na conta do Heverton. Configuração: sem comando de build, pasta de saída `site`. Cada pull request gera um endereço de prévia.
3. **Domínio:** adicionar `vizforhever.com.br` e `www` no Cloudflare. O Cloudflare exige que o domínio principal use os servidores DNS dele, então o Heverton troca os servidores DNS no Registro.br.
4. **Teste depois da troca:** HTTPS, com e sem www, `/geral` e `/curriculo` redirecionando, 404 com a marca, prévia do link no WhatsApp.
5. **Adobe Portfolio:** só cancelar depois que o site novo estiver no ar e conferido. Decisão do Heverton.

### Como voltar atrás

- Versão do site: Cloudflare Pages → Deployments → Rollback (um clique).
- Domínio: no Registro.br, voltar para o DNS do Registro.br e recriar os dois registros A acima (151.101.0.119 e 151.101.192.119) para o domínio e para o www. O Adobe Portfolio continua funcionando enquanto a assinatura existir.

## 5. Ideias para evoluir (a confirmar com o Heverton)

Ele escolhe. Nenhuma é obrigatória.

- Página por empreendimento (Edifício Vistta, New York Residence) com antes/depois da planta para o render.
- Versão em inglês para estúdios de fora.
- Tour 3D navegável de um ambiente, a partir da planta.
- Texto e fotos novos da IMPROOV, se o contrato permitir mostrar.
- Formulário de orçamento com envio de arquivo (exige cuidado com dados pessoais: LGPD).

## 6. Decisões em aberto

- Repositório público ou privado?
- Quem cria as contas do GitHub e do Cloudflare? (recomendado: o Heverton, para o site ser dele)
- Quando trocar o domínio e quando cancelar o Adobe Portfolio?

## 7. Regras de trabalho

- O Heverton decide o conteúdo e o visual. O Claude propõe e explica em linguagem simples.
- Nunca inventar clientes, números, depoimentos ou prêmios. Separar o que EXISTE do que é PLANEJADO.
- Só mostrar trabalhos que o Heverton tem direito de mostrar; marcas e projetos pertencem aos donos.
- Nunca pedir nem digitar senhas ou códigos de 2FA. Logins (GitHub, Cloudflare, Registro.br) são feitos pelo dono da conta.
- Pedir confirmação antes de publicar, mexer no DNS, apagar algo ou gastar dinheiro.
- Antes de dizer "pronto": rodar `scripts/ensaio.sh`, olhar no navegador em 375/768/1280/1440 px e mostrar a evidência.
- Não editar `site/index.html` à mão: editar `build.py`, `style.css` ou `app.js` e rodar `python3 build.py`.
- Interface em português do Brasil; sem travessão como pontuação; botões com verbo.
