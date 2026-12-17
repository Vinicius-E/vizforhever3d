# Vizforhever 3D: instruções para o Claude

Este é o site de portfólio do Heverton Salvador, artista 3D e engenheiro civil. Leia isto antes de qualquer mudança.

## Quem decide
- O Heverton decide o conteúdo e o visual. O Claude propõe, faz, testa e explica.
- Explique em linguagem simples, sem jargão. Interface e respostas em português do Brasil.
- Antes de começar uma mudança, mostre um plano curto e espere o ok.

## Regras que não mudam
- Nunca inventar clientes, números, depoimentos ou prêmios. Separar o que EXISTE do que é PLANEJADO.
- Só mostrar trabalhos que o Heverton tem direito de mostrar. Marcas e projetos pertencem aos donos.
- Nenhuma imagem gerada por IA no portfólio: só renders do Heverton.
- Nunca pedir nem digitar senhas ou códigos de 2FA. Logins são feitos pelo dono da conta.
- Pedir confirmação antes de publicar, mexer no domínio ou no DNS, apagar algo ou gastar dinheiro.
- Sem travessão como pontuação nos textos do site. Botões com verbo ("Pedir orçamento", "Ver os trabalhos").
- Nunca colocar senha, token ou chave no repositório. Ele é público.

## Como o site é feito
- Site estático. A pasta `site/` é o que vai para o ar.
- **Não edite `site/index.html` à mão.** Edite `build.py` (textos, ordem das imagens, estrutura), `style.css` (visual) ou `app.js` (comportamento) e rode `python build.py` (no Linux ou Mac: `python3 build.py`).
- Imagens em `site/img/`, cada uma em três tamanhos WebP: `-s` (720 px), `-m` (1400 px) e `-g` (até 2560 px). Como gerar está no `README.md`.
- A página tem abas: Início, Archviz (galeria e vídeos de empreendimentos), Produtos (carrossel e vídeo de produto) e Sobre (currículo e contato).

## Antes de dizer "pronto"
1. `python build.py` sem erro.
2. `bash scripts/ensaio.sh` com `SAÚDE: OK` (no Windows, rode pelo Git Bash).
3. Olhar o site no navegador em 375, 768, 1280 e 1440 px de largura.
4. Mostrar a evidência (saída dos comandos e capturas). Se algo falhou, dizer o que falhou.

## Fluxo de trabalho
- `main` é o que está no ar. Nada vai direto para a `main`.
- Cada mudança: criar um ramo, fazer a mudança, testar, enviar o ramo e abrir um pull request.
- O Cloudflare Pages cria uma prévia para cada ramo em `https://<nome-do-ramo>.vizforhever3d.pages.dev`.
- O Heverton olha a prévia no celular e no computador e aprova. Só então o pull request entra na `main`.
- Para voltar uma versão: Cloudflare Pages, Deployments, versão anterior, Rollback.

## Skills deste projeto (em `skills/`)
Cada pasta em `skills/` tem um `SKILL.md`. Leia o da skill certa antes de agir e siga os passos dela, sem esperar que peçam. Se a pessoa já copiou a pasta para `.claude/skills/`, elas também aparecem como comandos (`/nome-da-skill`).
- **paired-engineering**: o método. Etapas com portão de aprovação, modo Produção.
- **frontend-paired**: em qualquer mudança no site. Coordena visual, textos, acessibilidade, velocidade e capturas.
- **brainstorming**: quando o Heverton trouxer uma ideia, para entender o que ele quer antes de construir.
- **elevate**: quando algo parecer genérico ou "sem graça", para melhorar sem encher de enfeite.
- **ux-copy**: textos de botões, títulos e mensagens.
- **accessibility-review**: contraste, teclado e leitor de tela.
- **responsive-screenshots**: capturas nas quatro larguras como prova.
- **verification-before-completion**: nunca dizer "pronto" sem rodar os testes e mostrar a saída.
- **deploy-checklist**: antes de cada publicação, com caminho de volta anotado.
- **gestao-de-segredos**: antes de enviar qualquer coisa ao GitHub, para não vazar senha ou chave.
- **https-hardening**: depois que o domínio vizforhever.com.br apontar para o Cloudflare.
- **privacidade-lgpd**: só se surgir um formulário que receba dados de clientes.
