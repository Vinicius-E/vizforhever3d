{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calmo=matchMedia('(prefers-reduced-motion:reduce)');

// Vistas: #archviz e #produtos têm link próprio; as outras âncoras vivem na página inicial
const vistas=$$('.vista'),nomes={inicio:'Vizforhever 3D',archviz:'Archviz | Vizforhever 3D',produtos:'Produtos | Vizforhever 3D'};
let atual='',pos={};
function rota(e){
  const h=location.hash.slice(1),fixo=h==='contato'||h==='conteudo';
  const v=nomes[h]?h:fixo&&atual?atual:'inicio',mudou=v!==atual;
  if(mudou){vistas.forEach(x=>x.classList.toggle('on',x.dataset.vista===v));atual=v;document.title=nomes[v]}
  $$('.topo nav a').forEach(a=>a.hash==='#'+(h==='sobre'||h==='videos'?h:v)?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  const alvo=h&&!nomes[h]&&document.getElementById(h);
  if(alvo)alvo.scrollIntoView();
  else if(e){scrollTo(0,0);const t=$('.vista.on h1');t.tabIndex=-1;t.focus({preventScroll:true})}
}
addEventListener('hashchange',rota);
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a&&a.hash===location.hash){e.preventDefault();rota(e)}});
rota();

// Assinatura: a divisa da capa se afasta do cursor e abre o lado em que ele está
const palco=$('.palco');let s=50,meta=50,roda=0;
const passo=()=>{s+=(meta-s)*.085;if(Math.abs(meta-s)<.05)s=meta;palco.style.setProperty('--s',s.toFixed(2));roda=s===meta?0:requestAnimationFrame(passo)};
const ir=m=>{meta=m;if(calmo.matches){s=m;palco.style.setProperty('--s',m);return}if(!roda)roda=requestAnimationFrame(passo)};
palco.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;const r=palco.getBoundingClientRect();ir(70-40*(e.clientX-r.left)/r.width)});
palco.addEventListener('pointerleave',()=>ir(50));
$$('.lado').forEach((l,i)=>{l.addEventListener('focus',()=>l.matches(':focus-visible')&&ir(i?30:70));l.addEventListener('blur',()=>ir(50))});
if(!calmo.matches){s=70;palco.style.setProperty('--s',70);setTimeout(()=>ir(50),350)}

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
$$('.ver').forEach(b=>b.addEventListener('click',()=>{origem=b;lista=$$('.ver',b.closest('.trilho,.vista')).filter(x=>x.dataset.g===b.dataset.g);mostra(lista.indexOf(b));visor.showModal();document.documentElement.style.overflow='hidden'}));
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
