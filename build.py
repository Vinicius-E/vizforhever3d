import subprocess,shutil,urllib.parse as U
# ImageMagick 7 (Windows e Mac) usa "magick"; o 6 (Linux) usa "identify" e "convert".
# No Windows, "convert" sozinho é outro programa do sistema, por isso o "magick" vem primeiro.
IM=["magick"] if shutil.which("magick") else []
IDENTIFY=IM+["identify"] if IM else ["identify"]
CONVERT=IM if IM else ["convert"]
D={}
def dim(n):
    if n not in D: D[n]=tuple(map(int,subprocess.check_output(IDENTIFY+["-format","%w %h",f"site/img/{n}-m.webp"]).split()))
    return D[n]
Q={}
def q(arq):
    # Prévia desfocada de ~170 bytes, embutida no HTML: aparece na hora e some quando a foto chega.
    if arq not in Q:
        b=subprocess.check_output(CONVERT+[f"site/img/{arq}","-resize","32x","-blur","0x1","-strip","-quality","40","webp:-"])
        Q[arq]=' class="q" style="background-image:url(data:image/webp;base64,'+__import__("base64").b64encode(b).decode()+')"'
    return Q[arq]
C={
"a01":("Lobby com pé-direito alto","Painéis de madeira, treliça e luminária em anel de um lobby com sofá curvo e três poltronas"),
"a02":("Hall dos elevadores","Estante iluminada com vasos de barro, duas poltronas de couro e jardim atrás da fachada de vidro"),
"a03":("Lobby do New York Residence","Lobby com forro curvo de madeira, sofás orgânicos claros e letreiro New York Residence na parede de pedra"),
"a04":("Salão de jogos e bar","Mesa de bilhar verde em primeiro plano, bar com prateleiras iluminadas e mesa redonda ao fundo"),
"a05":("Academia","Academia com janelas altas, forro ripado preto, pesos, bicicleta e esteira sob luz de fim de tarde"),
"a06":("Sauna com ducha","Sauna em revestimento escuro com ducha aberta, ripas de madeira e luz quente indireta"),
"a07":("Cozinha integrada ao estar","Apartamento com ilha de pedra, marcenaria de madeira, sofá claro e varanda ao fundo"),
"a08":("Sala de estar","Sala com painel de TV claro, sofá bege, mesas redondas e cozinha ao fundo"),
"a09":("Estar e jantar em verde","Sala de jantar com parede verde escura, mesa de madeira e painel de TV em mármore"),
"p01":("Torre de fornos Fulgor Milano","Torre de fornos de inox embutida em marcenaria clara ao lado de uma janela com jardim de outono"),
"p02":("Cooktop Fulgor Milano","Cooktop de inox com seis queimadores acesos sobre bancada de mármore"),
"p03":("Cozinha com linha Fischer","Cozinha cinza com fogão de embutir, coifa e forno, bancada de mármore e porta para o jardim"),
"p04":("Fogão e coifa Fischer","Vista frontal de fogão de embutir preto e coifa em cozinha cinza com mármore"),
"p05":("Grill de embutir Fischer","Grill de inox aberto com peixe na grelha, em bancada de pedra com piscina desfocada ao fundo"),
"p06":("Cooktop a gás Fischer","Cooktop de inox com chama acesa em bancada escura, azulejos verdes e duas tigelas de moqueca"),
"p07":("Cozinha externa","Cozinha aberta com coifa, fornos e cooktop na ilha, com vista para uma baía"),
"p08":("Cozinha de conceito aberto","Cozinha clara com mesa oval de pedra, ilha curva e eletrodomésticos embutidos"),
"p09":("Coifa e cooktop Elettromec","Coifa de ilha sobre cooktop de indução em bancada de pedra, com sala de madeira ao fundo"),
"p10":("Cuba Manplex vista de cima","Cuba branca de apoio sobre bancada de pedra com flores secas e difusor"),
"p11":("Bancada com cubas Manplex","Duas cubas brancas sobre bancada de pedra em banheiro verde acinzentado"),
"p12":("Cuba Manplex em detalhe","Cuba branca em primeiro plano com torneira cromada e luz vinda de cima"),
}
def img(n,sizes,eager=False,alt=True):
    # eager=True: primeira tela (baixa já, prioridade alta).
    # eager="vista": topo de uma galeria escondida; só baixa quando a galeria abre, e aí com prioridade alta.
    w,h=dim(n); a=C[n][1] if alt else ""
    pr={True:' fetchpriority="high"',"vista":' loading="lazy" fetchpriority="high"'}.get(eager,' loading="lazy" decoding="async"')
    return f'<img src="img/{n}-m.webp" srcset="img/{n}-s.webp 720w, img/{n}-m.webp 1400w, img/{n}-g.webp 2560w" sizes="{sizes}" width="{w}" height="{h}" alt="{a}"'+pr+q(f"{n}-s.webp")+'>'
def foto(n,g,sizes,eager=False):
    w,h=dim(n)
    return f'<figure style="--r:{w/h:.3f}"><button class="ver" data-g="{g}" data-n="{n}" aria-label="Ampliar: {C[n][0]}">{img(n,sizes,eager)}</button><figcaption>{C[n][0]}</figcaption></figure>'
def linha(ns,g,first=False):
    s="(max-width:700px) 100vw, "+("96vw" if len(ns)==1 else "55vw")
    return f'<div class="linha">'+"".join(foto(n,g,s,first) for n in ns)+'</div>'
def wa(t): return "https://wa.me/5547996597152?text="+U.quote(t)
WC=wa("Olá, Heverton! Vi seu portfólio e quero um orçamento de imagens 3D.")
def video(f,y,t,s): return f'<a class="video" data-y="{y}" data-t="{t}" href="https://www.youtube.com/watch?v={y}" target="_blank" rel="noopener"><span class="capa"><img src="img/v-{f}.webp" width="1280" height="720" loading="lazy" alt=""{q(f"v-{f}.webp")}><svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="24"/><path d="M19 15l15 9-15 9z"/></svg></span><strong>{t}</strong><span>{s}</span><span class="lk">Assistir ao vídeo</span></a>'
VV=video("vistta","XugLXcxaxKg","Edifício Vistta","RCosta Construtora")
VN=video("newyork","6ucxLlRUfUw","New York Residence","Koski Construtora")
VE=video("elettromec","7ayEYF6_qeQ","Lava-louças 14 serviços","Elettromec")
import json
# Dados estruturados para o Google: só fatos que já estão no site.
LD=json.dumps({"@context":"https://schema.org","@type":"Person","name":"Heverton Salvador","alternateName":"Heverton Rodrigo Salvador",
 "jobTitle":"Artista 3D","url":"https://vizforhever.com.br/","image":"https://vizforhever.com.br/img/og.jpg",
 "email":"mailto:heverton.rs.oficial@gmail.com","telephone":"+55 47 99659-7152",
 "address":{"@type":"PostalAddress","addressLocality":"Rio dos Cedros","addressRegion":"SC","addressCountry":"BR"},
 "worksFor":{"@type":"Organization","name":"IMPROOV"},
 "alumniOf":[{"@type":"CollegeOrUniversity","name":"UNIASSELVI"},{"@type":"EducationalOrganization","name":"SENAI"}],
 "knowsAbout":["Visualização arquitetônica 3D","Renderização de produtos","3ds Max","Corona Renderer","Photoshop","Revit","AutoCAD"],
 "sameAs":["https://www.instagram.com/vizforhever.3d/","https://www.behance.net/hevertorodrigo","https://www.linkedin.com/in/hevertonsalvador/"]},ensure_ascii=False)
CSS=open("style.css").read(); JS=open("app.js").read()
html=f'''<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Vizforhever 3D</title>
<meta name="claude:search" content="Site de portfólio de visualização 3D, em português, com duas galerias separadas: archviz (interiores) e produtos (eletrodomésticos e cubas). A capa é dividida ao meio e abre para o lado do cursor. Traz vídeos, currículo e contato para clientes e estúdios.">
<meta name="description" content="Heverton Salvador, artista 3D e engenheiro civil. Imagens de interiores para lançamentos imobiliários e cenas de produto com 3ds Max e Corona Renderer.">
<meta property="og:title" content="Vizforhever 3D: archviz e produtos">
<meta property="og:description" content="Imagens 3D de arquitetura e de produto por Heverton Salvador, artista 3D e engenheiro civil.">
<meta property="og:image" content="https://vizforhever.com.br/img/og.jpg">
<meta property="og:locale" content="pt_BR">
<meta property="og:type" content="website">
<meta property="og:url" content="https://vizforhever.com.br/">
<meta name="twitter:card" content="summary_large_image">
<link rel="canonical" href="https://vizforhever.com.br/">
<script type="application/ld+json">{LD}</script>
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Cpath fill='%23e9ebe8' d='M0 0h16v32H0z'/%3E%3Cpath fill='%23222824' d='M16 0h16v32H16z'/%3E%3Cpath d='M6 9l10 15L26 9' fill='none' stroke='%239a6238' stroke-width='4'/%3E%3C/svg%3E">
<link rel="preload" href="archivo.woff2" as="font" type="font/woff2" crossorigin>
<script>document.documentElement.classList.add('js')</script>
<style>{CSS}</style>
</head>
<body>
<a class="pular" href="#conteudo">Pular para o conteúdo</a>
<header class="topo">
<a class="marca" href="#inicio" aria-label="Vizforhever 3D, início">vizforhever<b>.3d</b></a>
<nav aria-label="Principal"><a href="#archviz">Archviz</a><a href="#produtos">Produtos</a><a href="#sobre">Sobre</a></nav>
<a class="bt" href="#contato">Pedir orçamento</a>
</header>
<main id="conteudo" tabindex="-1">

<div class="vista" data-vista="inicio">
<section class="hero" id="inicio">
<div class="fundo">{img("a03","100vw",True,False)}</div>
<div class="txt">
<h1>O empreendimento pronto, antes da obra.</h1>
<p>Sou Heverton Salvador, artista 3D e engenheiro civil. Crio interiores para lançamentos imobiliários e cenas para marcas de eletrodomésticos e louças, com 3ds Max e Corona Renderer.</p>
<p class="acoes"><a class="bt" href="{WC}" target="_blank" rel="noopener">Pedir orçamento no WhatsApp</a><a class="lk" href="#archviz">Ver os trabalhos</a></p>
</div>
</section>

<section class="tese">
<h2>Leio o projeto como engenheiro. Entrego a imagem como artista.</h2>
<div>
<p>Antes de renderizar paredes, acompanhei obra. Leio planta, corte e detalhe construtivo, e isso aparece no encontro dos materiais, na proporção dos ambientes e na conversa com quem projetou.</p>
<p class="nomes">No portfólio: Edifício Vistta (RCosta Construtora), New York Residence (Koski Construtora), Elettromec, Fulgor Milano, Fischer e Manplex.</p>
</div>
</section>

<section class="caminhos" aria-label="Escolha uma parte do portfólio">
<a class="caminho" href="#archviz"><span class="foto">{img("a04","(max-width:900px) 100vw, 50vw",False,False)}</span><span class="rotulo"><strong>Archviz</strong><span>Nove interiores para lançamentos e dois vídeos de empreendimentos</span></span></a>
<a class="caminho" href="#produtos"><span class="foto">{img("p06","(max-width:900px) 100vw, 50vw",False,False)}</span><span class="rotulo"><strong>Produtos</strong><span>Doze imagens de eletrodomésticos, cubas e metais</span></span></a>
</section>

<section class="chamada">
<h2 class="gigante">Mande o projeto. Eu devolvo a imagem.</h2>
<p class="acoes"><a class="bt" href="{WC}" target="_blank" rel="noopener">Pedir orçamento no WhatsApp</a><a class="lk" href="#contato">Ver todas as formas de contato</a></p>
</section>
</div>

<div class="vista" data-vista="archviz">
<section class="galeria" aria-labelledby="t-archviz">
<div class="abertura"><h1 id="t-archviz" class="gigante">Archviz</h1><p>Nove interiores para empreendimentos residenciais. Abra uma imagem para ver em alta e conferir os materiais de perto.</p></div>
<h3>Áreas comuns</h3>
{linha(["a04"],"a")}{linha(["a02","a05"],"a")}{linha(["a06","a03"],"a")}
<h3>Apartamentos</h3>
{linha(["a07"],"a")}{linha(["a08","a09"],"a")}
</section>
<section class="filmes" id="videos" aria-labelledby="t-videos">
<div class="abertura"><h2 id="t-videos">Vídeos de empreendimentos</h2><p>Produzidos na Pimentel 3D, onde trabalhei de 2024 a 2025.</p></div>
<div class="videos par">{VV}{VN}</div>
<p class="outra"><a class="lk" href="#produtos">Ver também a parte de produtos</a></p>
</section>
</div>

<div class="vista escuro" data-vista="produtos">
<section class="produtos" aria-labelledby="t-produtos">
<div class="abertura"><h1 id="t-produtos" class="gigante">Produtos</h1><p>Doze imagens de eletrodomésticos e cubas, da cena completa ao detalhe do acabamento. O produto em uso, antes da sessão de fotos.</p></div>
<div class="carrossel"><div class="trilho" tabindex="0" role="group" aria-roledescription="carrossel" aria-label="Imagens de produtos. Use as setas do teclado para passar">{"".join(foto(n,"p","(max-width:700px) 82vw, 46vw") for n in ["p02","p06","p05","p07","p09","p01","p08","p03","p04","p11","p12","p10"])}</div>
<button class="seta ant" data-d="-1" aria-label="Imagem anterior"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><button class="seta prox" data-d="1" aria-label="Próxima imagem"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button></div>
<div class="controle-carrossel"><p class="conta-carrossel" aria-live="polite">1 de 12</p><div class="progresso" aria-hidden="true"><i></i></div><button class="pausa" type="button" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="p1" d="M8 5v14M16 5v14"/><path class="p2" d="M7 5l12 7-12 7z"/></svg><span>Pausar</span></button></div>
</section>
<section class="filmes" aria-labelledby="t-video-produto">
<div class="abertura"><h2 id="t-video-produto">Vídeo de produto</h2><p>Lançamento de produto produzido na Pimentel 3D.</p></div>
<div class="videos um">{VE}</div>
<p class="outra"><a class="lk" href="#archviz">Ver também a parte de archviz</a></p>
</section>
</div>

<div class="vista" data-vista="sobre">
<section class="sobre">
<div class="retrato"><img src="img/heverton.webp" width="1100" height="1033" loading="lazy"{q("heverton.webp")} alt="Retrato em preto e branco de Heverton Salvador"></div>
<div class="texto">
<h1>Antes de renderizar paredes, acompanhei obra.</h1>
<p>Sou engenheiro civil e técnico em Edificações. Desde 2023 trabalho com visualização 3D, como autônomo e em estúdio.</p>
<dl class="exp">
<div><dt>Artista 3D finalizador, IMPROOV</dt><dd class="q">Jan 2026 até hoje</dd><dd>Finalização de ambientes externos e internos para lançamentos imobiliários.</dd></div>
<div><dt>Artista 3D generalista, Pimentel 3D</dt><dd class="q">Nov 2024 a dez 2025</dd><dd>Imagens de empreendimentos e produtos, animação de cenas e objetos, pós-produção.</dd></div>
<div><dt>Autônomo</dt><dd class="q">Engenharia desde 2018, 3D desde 2023</dd><dd>Projetos arquitetônicos e executivos, acompanhamento e execução de obras, visualização 3D.</dd></div>
</dl>
<div class="duas"><div><h3>Programas</h3><p>3ds Max, Corona Renderer, Photoshop, Revit e AutoCAD</p></div><div><h3>Formação</h3><p>Engenharia Civil, UNIASSELVI<br>Técnico em Edificações, SENAI</p></div></div>
</div>
</section>

<section class="contato" id="contato" aria-labelledby="t-contato">
<h2 id="t-contato" class="gigante">Mande o projeto. Eu devolvo a imagem.</h2>
<div class="portas">
<div><h3>Tenho um projeto ou produto</h3>
<p>Para receber um orçamento, mande:</p>
<ul><li>projeto em DWG, Revit ou PDF, ou o modelo 3D do produto</li><li>referências de estilo, se tiver</li><li>quantas imagens precisa e para quando</li></ul>
<p class="acoes"><a class="bt" href="{WC}" target="_blank" rel="noopener">Pedir orçamento no WhatsApp</a></p><p class="dado">47 99659 7152</p></div>
<div><h3>Tenho uma vaga no estúdio</h3>
<p>Trabalho remoto, para o Brasil ou o exterior, ou híbrido em Santa Catarina. Moro em Rio dos Cedros.</p>
<p class="acoes"><a class="bt vazado" href="mailto:heverton.rs.oficial@gmail.com?subject=Vaga%20de%20artista%203D">Falar sobre a vaga por e-mail</a></p><p class="dado">heverton.rs.oficial@gmail.com</p>
<p><a class="lk" href="https://www.linkedin.com/in/hevertonsalvador/" target="_blank" rel="noopener">Abrir meu LinkedIn</a></p></div>
</div>
</section>
</div>
</main>
<footer><p>Heverton Salvador, artista 3D. Parte das imagens e dos vídeos foi produzida em estúdio. Marcas e projetos pertencem aos seus donos.</p>
<nav aria-label="Redes"><a href="https://www.instagram.com/vizforhever.3d/" target="_blank" rel="noopener">Instagram</a><a href="https://www.behance.net/hevertorodrigo" target="_blank" rel="noopener">Behance</a><a href="https://www.linkedin.com/in/hevertonsalvador/" target="_blank" rel="noopener">LinkedIn</a></nav></footer>

<dialog class="visor" aria-label="Imagem ampliada">
<div class="tela"><img alt=""></div>
<div class="barra"><p aria-live="polite"><strong></strong> <span></span><small class="dica">Use a roda do mouse, dois dedos ou dois toques para aproximar. Arraste para mover.</small></p>
<button data-a="ant" aria-label="Imagem anterior"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><button data-a="prox" aria-label="Próxima imagem"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button><button data-a="menos" aria-label="Afastar">−</button><span class="nivel" aria-hidden="true">100%</span><button data-a="mais" aria-label="Aproximar">+</button><button data-a="zoom" disabled>Ver inteira</button><button data-a="sair">Fechar</button></div>
</dialog>
<dialog class="visor cine" aria-label="Vídeo"><div class="tela"></div><div class="barra"><p><strong></strong></p><button autofocus>Fechar</button></div></dialog>
<script>{JS}</script>
</body></html>'''
open("site/index.html","w").write(html); print(len(html))
