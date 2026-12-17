# Guia do Heverton: como mexer no seu site

Este guia é para você continuar o site sozinho, com o Claude ajudando do mesmo jeito que ajudou até aqui. Tudo que o Claude precisa saber já está dentro do projeto: as regras (`CLAUDE.md`) e as habilidades, que chamamos de skills (pasta `skills`).

## 1. Aceitar o convite
O Vinicius convidou a sua conta **Vizforhever** para o repositório `Vinicius-E/vizforhever3d`. Abra o e-mail do GitHub ou entre em https://github.com/Vinicius-E/vizforhever3d/invitations e aceite.

## 2. Instalar o que precisa (uma vez só, no Windows)
1. **Git para Windows**: https://git-scm.com/download/win (vem junto o "Git Bash", que vamos usar).
2. **Python 3.12 ou mais novo**: https://www.python.org/downloads/ (na instalação, marque "Add Python to PATH").
3. **ImageMagick**: https://imagemagick.org/script/download.php#windows (serve para preparar as imagens).
4. **Node.js 20 ou mais novo**: https://nodejs.org/ (serve para o teste que imita o Cloudflare).
5. **Claude Code**: siga as instruções em https://docs.claude.com (procure por "Claude Code").

Depois, no Git Bash, uma vez só:

    pip install playwright
    python -m playwright install chromium

## 3. Baixar o projeto
No Git Bash:

    cd ~/Documents
    git clone https://github.com/Vinicius-E/vizforhever3d.git
    cd vizforhever3d
    git checkout redesign

O ramo `redesign` é a versão nova que está em aprovação. O `main` é o que está no ar.

Para as skills aparecerem como comandos no Claude Code (por exemplo `/paired-engineering`), copie a pasta uma vez:

    mkdir -p .claude && cp -r skills .claude/skills

Mesmo sem esse passo o Claude usa as skills, porque o `CLAUDE.md` manda ele ler a pasta `skills`.

## 4. Trabalhar com o Claude
1. Abra a pasta `vizforhever3d` no Claude Code.
2. Peça do seu jeito, por exemplo: `/paired-engineering quero trocar a foto da capa pela imagem nova do lobby`.
3. O Claude mostra um plano curto. Você diz ok, ou pede ajustes.
4. Ele faz a mudança, roda os testes e mostra as capturas no computador e no celular.

Sempre que voltar a mexer, puxe as novidades antes:

    git pull

## 5. Ver a prévia e publicar
1. Peça ao Claude para enviar a mudança num ramo novo (ele cria o ramo, envia e abre um pull request).
2. Em 1 ou 2 minutos aparece a prévia em `https://NOME-DO-RAMO.vizforhever3d.pages.dev`. A versão em aprovação de hoje está em https://redesign.vizforhever3d.pages.dev
3. Olhe no celular e no computador. Gostou? Aprove o pull request no GitHub e ele entra na `main`, que é o site no ar.
4. Deu errado depois de publicar? No Cloudflare Pages: Deployments, versão anterior, Rollback. Volta em um clique.

## 6. As skills: o que cada uma faz
Você não precisa decorar. O Claude usa sozinho na hora certa, mas pode chamar pelo nome com `/nome-da-skill`.

| Skill | Para que serve, em uma frase |
| --- | --- |
| paired-engineering | O método: o Claude entende o pedido, planeja, espera seu ok, faz, revisa e explica. Nada acontece sem sua aprovação. |
| frontend-paired | Cuida de qualquer mudança no site: visual, textos, acessibilidade, velocidade e capturas em 4 tamanhos de tela. |
| brainstorming | Quando você tem uma ideia solta, ele faz perguntas e propõe opções antes de construir. |
| elevate | Quando algo parece "sem graça" ou genérico, ele melhora cortando o que sobra, sem encher de enfeite. |
| ux-copy | Escreve os textos de botões, títulos e avisos em bom português, curtos e claros. |
| accessibility-review | Confere se todo mundo consegue usar o site: contraste, teclado e leitor de tela. |
| responsive-screenshots | Tira fotos da tela em celular, tablet e computador para provar que ficou bom em todos. |
| verification-before-completion | Proíbe o Claude de dizer "pronto" sem testar e mostrar a prova. |
| deploy-checklist | Lista de conferência antes de publicar, sempre com o caminho para voltar atrás. |
| gestao-de-segredos | Garante que nenhuma senha ou chave vá parar no GitHub (o repositório é público). |
| https-hardening | Confere a segurança do endereço depois que o domínio vizforhever.com.br for ligado. |
| privacidade-lgpd | Só se um dia tiver formulário que recebe dados de clientes: cuida da lei de proteção de dados. |

O Vinicius também usou uma skill de SEO (para aparecer no Google) que vem de um plugin do Claude e não pode ser copiada para cá. Se quiser, dá para instalar o plugin "searchfit-seo" na sua conta do Claude.

## 7. Regras do projeto (o Claude já segue, mas é bom você saber)
- Você decide o conteúdo e o visual.
- Nada de clientes, números, depoimentos ou prêmios inventados.
- Só trabalhos que você pode mostrar.
- Nenhuma imagem gerada por IA no portfólio.
- Senhas e códigos você digita, nunca o Claude.
- Publicar, mexer no domínio, apagar algo ou gastar dinheiro só com a sua confirmação.

## 8. O que está pronto e o que falta
**Pronto:**
- Site novo em abas (Início, Archviz, Produtos, Sobre).
- Carrossel automático, zoom livre nas imagens e cursor próprio.
- Prévia no ar em https://redesign.vizforhever3d.pages.dev

**Falta:**
- Sua aprovação final para colocar a versão nova no `main`.
- Testar a pinça com dois dedos num celular de verdade.
- Ligar o domínio vizforhever.com.br (hoje ainda mostra o Adobe Portfolio).
- Decidir se o vídeo da lava-louças Elettromec fica na aba Produtos.
