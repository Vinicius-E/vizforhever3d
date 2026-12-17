# Teste de saúde do site Vizforhever. Uso: python3 health.py URL_BASE
import sys, asyncio, re, urllib.request, urllib.error
from playwright.async_api import async_playwright
B=sys.argv[1].rstrip('/'); falhas=[]
class NoRedir(urllib.request.HTTPRedirectHandler):
    def redirect_request(self,*a,**k): return None
op=urllib.request.build_opener(NoRedir)
# O Cloudflare barra o identificador padrão do Python (403); o teste se apresenta como navegador.
op.addheaders=[("User-Agent","Mozilla/5.0 (vizforhever-saude)")]
def get(p):
    try: r=op.open(B+p,timeout=10); return r.status, r.headers, r.read()
    except urllib.error.HTTPError as e: return e.code, e.headers, e.read()
s,h,body=get('/')
if s!=200: falhas.append(f'/ respondeu {s}')
html=body.decode('utf-8','ignore')
if '<title>Vizforhever 3D</title>' not in html: falhas.append('título ausente')
if 'og:image' not in html: falhas.append('og:image ausente')
refs=sorted(set(re.findall(r'img/[a-z0-9-]+\.(?:webp|jpg)',html))|{'archivo.woff2','img/og.jpg'})
for f in refs:
    s,h,_=get('/'+f); ct=(h.get('Content-Type') if h else '') or ''
    if s!=200 or 'html' in ct: falhas.append(f'{f} -> {s} {ct}')
s404,_,b404=get('/pagina-que-nao-existe')
if s404!=404 or b'Ver o portf' not in b404: falhas.append(f'404 com a marca -> {s404}')
for de,para in [('/geral','/#archviz'),('/curriculo','/#sobre'),('/empreendimentos','/#archviz'),('/produtos','/#produtos'),('/videos','/#videos'),('/portfolio-2025','/')]:
    s,h,_=get(de); loc=(h.get('Location') if h else '') or ''
    if s not in (301,308) or not loc.endswith(para): falhas.append(f'redirect {de} -> {s} {loc}')
async def nav():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        pg=await b.new_page(); erros=[]
        pg.on('console',lambda m: m.type=='error' and erros.append(m.text))
        pg.on('pageerror',lambda e: erros.append(str(e)))
        await pg.goto(B+'/',wait_until='networkidle')
        for v in ['#archviz','#produtos','#sobre','#contato']:
            await pg.goto(B+'/'+v,wait_until='networkidle')
        q=await pg.evaluate("[...document.images].filter(i=>i.getAttribute('src')&&i.complete&&i.naturalWidth===0).map(i=>i.getAttribute('src'))")
        if q: falhas.append(f'imagens quebradas no navegador: {q}')
        falhas.extend(f'console: {e}' for e in erros if 'accounts.google' not in e)
        await b.close()
asyncio.run(nav())
print(f'Arquivos checados: {len(refs)}')
print('SAÚDE: OK' if not falhas else 'SAÚDE: FALHOU\n- '+'\n- '.join(falhas))
sys.exit(1 if falhas else 0)
