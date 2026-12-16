{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calmo=matchMedia('(prefers-reduced-motion:reduce)');
const limita=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));

// Topo: fica sólido depois da abertura; o item atual do menu acompanha a seção na tela
const topo=$('.topo'),hero=$('.hero');
new IntersectionObserver(([e])=>topo.classList.toggle('solido',!e.isIntersecting),{rootMargin:'-72px 0px 0px 0px'}).observe(hero);
const links=$$('.topo nav a');
const marca=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;
  links.forEach(a=>a.hash==='#'+e.target.id?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'))}),{rootMargin:'-45% 0px -50% 0px'});
links.forEach(a=>{const s=document.getElementById(a.hash.slice(1));if(s)marca.observe(s)});

// Imagens entram com uma cortina curta quando chegam na tela
const ve=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visto');ve.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
$$('.galeria figure').forEach(f=>{f.classList.add('revela');ve.observe(f)});

// Assinatura: lupa de obra. A rolagem aproxima a câmera de três encontros de material.
const lupa=$('.lupa'),cam=$('.lupa .cam'),ponto=$('.marca-ponto');
// pontos na imagem (fração da largura e da altura): treliça, luminária, aparador
const P=[[.155,.40],[.575,.30],[.075,.70]];
// [progresso, zoom, ponto]
const K=[[0,1,0],[.10,1,0],[.27,2.5,0],[.38,2.5,0],[.47,1.25,1],[.56,2.5,1],[.66,2.5,1],[.75,1.25,2],[.84,2.4,2],[.93,2.4,2],[1,1.02,2]];
const NOTA=[[.22,.41,0],[.52,.69,1],[.80,.96,2]];
let box={};
function mede(){const w=lupa.clientWidth,h=innerHeight,iw=2560,ih=2133,s=Math.max(w/iw,h/ih);
  box={w,h,s,iw:iw*s,ih:ih*s,ox:(w-iw*s)/2,oy:(h-ih*s)/2};
  cam.style.width=box.iw+'px';cam.style.height=box.ih+'px';cam.style.left=box.ox+'px';cam.style.top=box.oy+'px'}
function quadro(p){let i=0;while(i<K.length-2&&p>K[i+1][0])i++;
  const a=K[i],b=K[i+1],t=limita((p-a[0])/((b[0]-a[0])||1)),e=t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
  const z=a[1]+(b[1]-a[1])*e,pa=P[a[2]],pb=P[b[2]],fx=pa[0]+(pb[0]-pa[0])*e,fy=pa[1]+(pb[1]-pa[1])*e;
  // quanto mais perto, mais o ponto vai para o centro da tela; a imagem nunca deixa borda vazia
  const g=limita((z-1)/1.3),nx=box.ox+fx*box.iw,ny=box.oy+fy*box.ih;
  const sx=nx+(box.w*.5-nx)*g,sy=ny+(box.h*.4-ny)*g;
  const tx=limita(sx-box.ox-z*fx*box.iw,box.w-z*box.iw-box.ox,-box.ox),ty=limita(sy-box.oy-z*fy*box.ih,box.h-z*box.ih-box.oy,-box.oy);
  cam.style.transform=`translate3d(${tx.toFixed(1)}px,${ty.toFixed(1)}px,0) scale(${z.toFixed(4)})`;
  let n=-1;for(const[x,y,k]of NOTA)if(p>=x&&p<=y)n=k;
  if(lupa.dataset.n!=String(n))lupa.dataset.n=n;
  const em=n>=0&&z>2.2;ponto.style.setProperty('--mo',em?1:0);
  if(em){ponto.style.setProperty('--mx',box.ox+tx+z*fx*box.iw+'px');ponto.style.setProperty('--my',box.oy+ty+z*fy*box.ih+'px')}}

// Um só laço de rolagem para a abertura e a lupa
let pedido=0;
function rola(){pedido=0;
  hero.style.setProperty('--p',limita(scrollY/hero.offsetHeight).toFixed(4));
  if(!calmo.matches){const r=lupa.getBoundingClientRect(),tot=lupa.offsetHeight-innerHeight;quadro(limita(-r.top/tot))}}
const agenda=()=>{if(!pedido)pedido=requestAnimationFrame(rola)};
if(!calmo.matches){mede();addEventListener('resize',()=>{mede();agenda()});addEventListener('scroll',agenda,{passive:true});rola()}

// Trilho de produtos
const trilho=$('.trilho');
$$('.seta').forEach(b=>b.addEventListener('click',()=>trilho.scrollBy({left:b.dataset.d*trilho.clientWidth*.6,behavior:calmo.matches?'auto':'smooth'})));

// Visor em alta
const visor=$('.visor:not(.cine)'),tela=$('.tela'),foto=$('.tela img'),leg=$('.barra strong'),conta=$('.barra span'),bz=$('[data-a=zoom]');
let lista=[],i=0,origem;
const economia=navigator.connection?.saveData,grande=()=>innerWidth*devicePixelRatio>1400;
const alta=(b,depois)=>{const g=new Image;g.src=`img/${b.dataset.n}-g.webp`;g.onload=()=>{if(lista[i]===b)foto.src=g.src;depois?.()}};
const perto=(on,fx=.5,fy=.5)=>{tela.classList.toggle('perto',on);bz.setAttribute('aria-pressed',on);bz.textContent=on?'Ver inteira':'Ver de perto';
  if(on){alta(lista[i]);tela.scrollLeft=fx*tela.scrollWidth-tela.clientWidth/2;tela.scrollTop=fy*tela.scrollHeight-tela.clientHeight/2}};
const mostra=k=>{i=(k+lista.length)%lista.length;perto(false);const b=lista[i],m=$('img',b);foto.src=m.currentSrc||m.src;foto.alt=m.alt;foto.width=m.width;
  // Tela grande: troca pela versão em alta (2560 px) e já baixa a próxima e a anterior.
  // Celular: a versão média já cobre a tela; a alta só vem ao ampliar (Ver de perto).
  if(grande())alta(b,()=>{if(!economia)[1,-1].forEach(d=>{const n=lista[(i+d+lista.length)%lista.length];if(n!==b)new Image().src=`img/${n.dataset.n}-g.webp`})});
  leg.textContent=b.parentNode.querySelector('figcaption').textContent;conta.textContent=`${i+1} de ${lista.length}`};
$$('.ver').forEach(b=>b.addEventListener('click',()=>{origem=b;lista=$$('.ver',b.closest('.trilho,.galeria')).filter(x=>x.dataset.g===b.dataset.g);mostra(lista.indexOf(b));visor.showModal();document.documentElement.style.overflow='hidden'}));
visor.addEventListener('close',()=>{document.documentElement.style.overflow='';origem?.focus()});
const acao={ant:()=>mostra(i-1),prox:()=>mostra(i+1),zoom:()=>perto(!tela.classList.contains('perto')),sair:()=>visor.close()};
$$('[data-a]').forEach(b=>b.addEventListener('click',()=>acao[b.dataset.a]()));
visor.addEventListener('keydown',e=>{if(tela.classList.contains('perto'))return;if(e.key==='ArrowLeft')mostra(i-1);if(e.key==='ArrowRight')mostra(i+1)});
foto.addEventListener('click',e=>{const on=tela.classList.contains('perto'),r=foto.getBoundingClientRect(),ra=foto.naturalWidth/foto.naturalHeight,w=Math.min(r.width,r.height*ra),h=w/ra;
  perto(!on,(e.clientX-r.left-(r.width-w)/2)/w,(e.clientY-r.top-(r.height-h)/2)/h)});
let x0=null;tela.addEventListener('touchstart',e=>x0=e.touches.length===1?e.touches[0].clientX:null,{passive:true});
tela.addEventListener('touchend',e=>{if(x0===null||tela.classList.contains('perto'))return;const d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>50)mostra(i+(d<0?1:-1))});

// Vídeos: tocam no próprio site; dentro do Claude o YouTube é bloqueado, então o link abre em nova aba
const cine=$('.cine');
// Celular e Safari não deixam o vídeo começar só com autoplay=1 (pedem um segundo toque).
// Nesses casos usamos a API do YouTube e mandamos tocar quando o player fica pronto.
const precisaApi=/Apple/.test(navigator.vendor)||/Mobi|Android/.test(navigator.userAgent);
let api;const carregaApi=()=>api||(api=new Promise((ok,erro)=>{if(window.YT&&YT.Player)return ok();
  const s=document.createElement('script');s.src='https://www.youtube.com/iframe_api';s.onerror=erro;
  window.onYouTubeIframeAPIReady=ok;document.head.append(s)}));
function iframe(v){const f=document.createElement('iframe');f.src=`https://www.youtube-nocookie.com/embed/${v.dataset.y}?autoplay=1&rel=0&playsinline=1`;f.title=v.dataset.t;f.allow='autoplay; fullscreen; encrypted-media; picture-in-picture';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';return f}
function player(v,tela){const d=document.createElement('div');tela.replaceChildren(d);
  carregaApi().then(()=>{if(!cine.open||tela.firstChild!==d)return;
    const p=new YT.Player(d,{videoId:v.dataset.y,host:'https://www.youtube-nocookie.com',playerVars:{autoplay:1,playsinline:1,rel:0},
      events:{onReady:e=>{const fr=e.target.getIframe();fr.title=v.dataset.t;fr.allowFullscreen=true;e.target.playVideo()}}})})
  .catch(()=>{if(cine.open&&tela.firstChild===d)tela.replaceChildren(iframe(v))})}
if(!/claude/.test(location.hostname))$$('.video').forEach(v=>{
  if(precisaApi){v.addEventListener('pointerdown',carregaApi,{once:true});v.addEventListener('focus',carregaApi,{once:true})}
  v.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey)return;e.preventDefault();const tela=$('.tela',cine);
  $('strong',cine).textContent=v.dataset.t;cine.showModal();
  if(precisaApi)player(v,tela);else tela.replaceChildren(iframe(v))})});
$('button',cine).addEventListener('click',()=>cine.close());cine.addEventListener('close',()=>$('.tela',cine).replaceChildren());
}
