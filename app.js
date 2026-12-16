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

// Carrossel de produtos em loop: sempre uma imagem de cada lado, arrastar ou deslizar troca
const trilho=$('.trilho'),itens=$$('figure',trilho),cont=$('.conta-carrossel'),setas=$$('.carrossel .seta'),n=itens.length;
let atual=0,arr=0,dx0=null,moveu=false;
const pos=()=>{const L=itens[0].offsetWidth,G=window.innerWidth<700?12:28;
  itens.forEach((f,k)=>{let d=((k-atual)%n+n)%n;if(d>n/2)d-=n;const a=Math.abs(d);
    f.style.transform=`translate3d(calc(-50% + ${d*(L+G)+arr}px),0,0) scale(${d?.88:1})`;
    f.style.opacity=d===0?1:a===1?.42:0;f.style.zIndex=d===0?2:1;f.style.visibility=a<=2?'visible':'hidden';
    f.classList.toggle('ativo',d===0);f.setAttribute('aria-hidden',d?'true':'false');$('.ver',f).tabIndex=d?-1:0})};
const ir=k=>{atual=((k%n)+n)%n;arr=0;pos();cont.textContent=`${atual+1} de ${n}`};
setas.forEach(b=>b.addEventListener('click',()=>ir(atual+ +b.dataset.d)));
trilho.addEventListener('click',e=>{const f=e.target.closest('figure');
  if(moveu){e.stopPropagation();e.preventDefault();moveu=false;return}
  if(f&&!f.classList.contains('ativo')){e.stopPropagation();e.preventDefault();let d=((itens.indexOf(f)-atual)%n+n)%n;if(d>n/2)d-=n;ir(atual+d)}},true);
trilho.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();ir(atual-1)}if(e.key==='ArrowRight'){e.preventDefault();ir(atual+1)}});
trilho.addEventListener('dragstart',e=>e.preventDefault());
trilho.addEventListener('pointerdown',e=>{if(e.button)return;dx0=e.clientX;moveu=false});
addEventListener('pointermove',e=>{if(dx0===null)return;const d=e.clientX-dx0;if(Math.abs(d)>8){moveu=true;trilho.classList.add('arrastando');arr=d;pos()}});
addEventListener('pointerup',e=>{if(dx0===null)return;const d=e.clientX-dx0;dx0=null;trilho.classList.remove('arrastando');
  if(d<-60)ir(atual+1);else if(d>60)ir(atual-1);else{arr=0;pos()}});
addEventListener('pointercancel',()=>{dx0=null;arr=0;trilho.classList.remove('arrastando');pos()});
addEventListener('resize',pos);
ir(0);

// Visor em alta com zoom livre: roda do mouse, pinça, dois toques, arrastar e botões
const visor=$('.visor:not(.cine)'),tela=$('.tela',visor),foto=$('img',tela),leg=$('.barra strong',visor),conta=$('.barra span',visor),bz=$('[data-a=zoom]',visor),nivel=$('.nivel',visor);
let lista=[],i=0,origem,z=1,x=0,y=0,temAlta=false;
const economia=navigator.connection?.saveData,grande=()=>innerWidth*devicePixelRatio>1400;
const alta=(b,depois)=>{const g=new Image;g.src=`img/${b.dataset.n}-g.webp`;g.onload=()=>{if(lista[i]===b){foto.src=g.src;temAlta=true}depois?.()}};
const caixa=()=>{const W=tela.clientWidth,H=tela.clientHeight,iw=foto.naturalWidth||W,ih=foto.naturalHeight||H,s=Math.min(W/iw,H/ih);return{W,H,w0:iw*s,h0:ih*s}};
const maxZ=()=>limita(3*2560/caixa().w0,6,10);
function aplica(suave){const{W,H,w0,h0}=caixa(),mx=Math.max(0,(z*w0-W)/2),my=Math.max(0,(z*h0-H)/2);
  x=limita(x,-mx,mx);y=limita(y,-my,my);
  foto.classList.toggle('suave',!!suave&&!calmo.matches);
  foto.style.transform=`translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) scale(${z.toFixed(3)})`;
  const perto=z>1.01;tela.classList.toggle('perto',perto);bz.disabled=!perto;nivel.textContent=Math.round(z*100)+'%';
  if(z>1.15&&!temAlta)alta(lista[i])}
function zoomEm(nz,px=0,py=0,suave){nz=limita(nz,1,maxZ());x=px-(px-x)*(nz/z);y=py-(py-y)*(nz/z);z=nz;aplica(suave)}
const noVisor=e=>{const r=tela.getBoundingClientRect();return[e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2]};
const zera=()=>{z=1;x=0;y=0;aplica(true)};
const mostra=k=>{i=(k+lista.length)%lista.length;const b=lista[i],m=$('img',b);temAlta=false;z=1;x=0;y=0;
  foto.src=m.currentSrc||m.src;foto.alt=m.alt;aplica();
  // Tela grande: já mostra a versão em alta e baixa a próxima e a anterior.
  if(grande())alta(b,()=>{if(!economia)[1,-1].forEach(d=>{const n=lista[(i+d+lista.length)%lista.length];if(n!==b)new Image().src=`img/${n.dataset.n}-g.webp`})});
  leg.textContent=b.parentNode.querySelector('figcaption').textContent;conta.textContent=`${i+1} de ${lista.length}`};
$$('.ver').forEach(b=>b.addEventListener('click',()=>{origem=b;lista=$$('.ver',b.closest('.trilho,.galeria')).filter(x=>x.dataset.g===b.dataset.g);visor.showModal();document.documentElement.style.overflow='hidden';mostra(lista.indexOf(b))}));
visor.addEventListener('close',()=>{document.documentElement.style.overflow='';origem?.focus()});
const acao={ant:()=>mostra(i-1),prox:()=>mostra(i+1),mais:()=>zoomEm(z*1.6,0,0,true),menos:()=>zoomEm(z/1.6,0,0,true),zoom:zera,sair:()=>visor.close()};
$$('[data-a]',visor).forEach(b=>b.addEventListener('click',()=>acao[b.dataset.a]()));
foto.addEventListener('load',()=>aplica());addEventListener('resize',()=>visor.open&&aplica());
visor.addEventListener('keydown',e=>{const k=e.key;
  if(k==='+'||k==='='){zoomEm(z*1.4,0,0,true);return}if(k==='-'){zoomEm(z/1.4,0,0,true);return}if(k==='0'){zera();return}
  if(z>1.01&&k.startsWith('Arrow')){e.preventDefault();x+=k==='ArrowLeft'?80:k==='ArrowRight'?-80:0;y+=k==='ArrowUp'?80:k==='ArrowDown'?-80:0;aplica(true);return}
  if(k==='ArrowLeft')mostra(i-1);if(k==='ArrowRight')mostra(i+1)});
tela.addEventListener('wheel',e=>{e.preventDefault();const[px,py]=noVisor(e);zoomEm(z*Math.exp(-e.deltaY*(e.ctrlKey?.01:.0022)),px,py)},{passive:false});
let tipo='mouse';tela.addEventListener('dblclick',e=>{e.preventDefault();if(tipo!=='mouse')return;const[px,py]=noVisor(e);z>1.01?zera():zoomEm(3,px,py,true)});
// Toque e mouse: arrastar move, dois dedos aproximam, dois toques alternam, deslizar troca de imagem
const ptr=new Map();let pinca=null,ini=null,ultimoToque=0;
tela.addEventListener('pointerdown',e=>{tela.setPointerCapture(e.pointerId);tipo=e.pointerType;ptr.set(e.pointerId,[e.clientX,e.clientY]);
  if(ptr.size===1)ini={x:e.clientX,y:e.clientY,t:Date.now(),mov:0};
  if(ptr.size===2){const[a,b]=[...ptr.values()];pinca={d:Math.hypot(a[0]-b[0],a[1]-b[1]),z,m:[(a[0]+b[0])/2,(a[1]+b[1])/2]};ini=null}});
tela.addEventListener('pointermove',e=>{if(!ptr.has(e.pointerId))return;const[ox,oy]=ptr.get(e.pointerId);ptr.set(e.pointerId,[e.clientX,e.clientY]);
  if(ptr.size===2&&pinca){const[a,b]=[...ptr.values()],m=[(a[0]+b[0])/2,(a[1]+b[1])/2],r=tela.getBoundingClientRect();
    x+=m[0]-pinca.m[0];y+=m[1]-pinca.m[1];pinca.m=m;zoomEm(pinca.z*Math.hypot(a[0]-b[0],a[1]-b[1])/pinca.d,m[0]-r.left-r.width/2,m[1]-r.top-r.height/2);return}
  if(ini)ini.mov+=Math.abs(e.clientX-ox)+Math.abs(e.clientY-oy);
  if(z>1.01){x+=e.clientX-ox;y+=e.clientY-oy;aplica()}});
const solta=e=>{if(!ptr.has(e.pointerId))return;ptr.delete(e.pointerId);if(ptr.size<2)pinca=null;
  if(!ini||ptr.size)return;const dx=e.clientX-ini.x,rapido=Date.now()-ini.t<450;
  if(z<=1.01&&rapido&&Math.abs(dx)>60&&Math.abs(e.clientY-ini.y)<80){mostra(i+(dx<0?1:-1))}
  else if(e.pointerType!=='mouse'&&ini.mov<12){const agora=Date.now();if(agora-ultimoToque<320){const[px,py]=noVisor(e);z>1.01?zera():zoomEm(3,px,py,true);ultimoToque=0}else ultimoToque=agora}
  ini=null};
tela.addEventListener('pointerup',solta);tela.addEventListener('pointercancel',solta);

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
