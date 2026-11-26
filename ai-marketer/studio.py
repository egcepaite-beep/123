"""Vietinis studijų serveris: Carousel Studio (redaktorius + eksportas į PNG).

Paleidimas per marketer.py:
  python3 marketer.py serve                  # http://127.0.0.1:8765
  python3 marketer.py export-carousel ID     # PNG failai į output/ID/ (reikia playwright)

Duomenys: content/carousels/ID.json. Paveikslėliai: content/media/.
Serveris klauso tik 127.0.0.1.
"""
import json
import mimetypes
import re
import threading
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote, urlparse

from i18n import get_lang

ROOT = Path(__file__).resolve().parent
CAR = ROOT / "content" / "carousels"
MEDIA = ROOT / "content" / "media"
DASH = ROOT / "dashboard"
ID_RE = re.compile(r"^[a-z0-9][a-z0-9-]{0,60}$")
MAX_BODY = 200_000

LABELS = {
    "lt": {"slides": "skaidrių", "unsaved": "(neišsaugota)", "saved": "išsaugota", "saveerr": "KLAIDA saugant",
           "add": "+ skaidrė", "del": "Ištrinti", "slide": "Skaidrė", "of": "iš", "kicker": "Viršutinė eilutė (kicker)",
           "lines": "Pagrindinės eilutės (viena eilutė = viena eilutė; pradėk * kad būtų kursyvas)", "tag": "Žymė",
           "image": "Paveikslėlis (failas iš content/media/)", "shade": "Šešėlis", "shadeh": "Šešėlio aukštis",
           "pos": "Teksto vieta", "bg": "Fonas", "fg": "Teksto spalva", "newslide": "Nauja skaidrė",
           "fit": "Telpa: nieko neišlenda už kadro", "nofit": "Tekstas neišsitenka į skaidrę",
           "studio": "Karuselių studija", "run": "Paleisk: python3 marketer.py build"},
    "en": {"slides": "slides", "unsaved": "(unsaved)", "saved": "saved", "saveerr": "ERROR saving",
           "add": "+ slide", "del": "Delete", "slide": "Slide", "of": "of", "kicker": "Top line (kicker)",
           "lines": "Main lines (one line per row; start with * for italic)", "tag": "Tag",
           "image": "Image (file from content/media/)", "shade": "Shade", "shadeh": "Shade height",
           "pos": "Text position", "bg": "Background", "fg": "Text colour", "newslide": "New slide",
           "fit": "Fits: nothing runs off the frame", "nofit": "Text does not fit on the slide",
           "studio": "Carousel Studio", "run": "Run: python3 marketer.py build"},
}

STUDIO_HTML = r"""<!doctype html><html lang="__LANG__"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>Carousel Studio</title>
<style>
:root{--bg:#f6f2ea;--card:#fffdf8;--ink:#1c1a17;--mut:#6b655c;--line:#e3dccd;--acc:#2f5bff;--ok:#2e8b57;--bad:#c0392b}
@media(prefers-color-scheme:dark){:root{--bg:#161512;--card:#1f1d19;--ink:#f1ece2;--mut:#a49d90;--line:#34312b}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:14px/1.45 system-ui,sans-serif}
header{display:flex;gap:10px;align-items:center;padding:10px 16px;border-bottom:1px solid var(--line);flex-wrap:wrap}
header b{font:600 18px Georgia,serif}header span{color:var(--mut)}
button{font:inherit;border:1px solid var(--line);background:var(--card);color:var(--ink);padding:6px 12px;border-radius:8px;cursor:pointer}
button.pri{background:var(--ink);color:var(--bg)}
main{display:grid;grid-template-columns:130px 1fr 320px;gap:14px;padding:14px;align-items:start}
#list{display:flex;flex-direction:column;gap:8px}
.thumb{border:2px solid var(--line);border-radius:6px;cursor:pointer;overflow:hidden;position:relative;width:108px;height:135px;background:var(--card)}
.thumb.on{border-color:var(--acc)}.thumb .slide{transform:scale(.1);transform-origin:0 0}
.thumb i{position:absolute;left:4px;top:2px;font-style:normal;font-size:11px;color:#fff;text-shadow:0 0 3px #000;z-index:2}
#stage{display:flex;flex-direction:column;align-items:center;gap:8px}
#frame{width:540px;height:675px;position:relative;overflow:hidden;border-radius:6px;box-shadow:0 4px 24px #0003}
#frame .slide{transform:scale(.5);transform-origin:0 0}
#fit{font-size:13px}.ok{color:var(--ok)}.bad{color:var(--bad)}
aside{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:12px}
label{display:block;font-size:12px;color:var(--mut);margin-top:10px}
input,textarea,select{width:100%;font:inherit;padding:6px 8px;border:1px solid var(--line);border-radius:6px;background:var(--bg);color:var(--ink)}
textarea{min-height:56px;resize:vertical}
.row{display:flex;gap:6px;margin-top:10px}
/* skaidrė 1080x1350 */
.slide{width:1080px;height:1350px;position:relative;overflow:hidden;background:var(--sbg,#1a1714);color:var(--sfg,#fff);font-family:var(--sans)}
.slide .img{position:absolute;inset:0;background-size:cover;background-position:center}
.slide .shade{position:absolute;left:0;right:0;bottom:0;pointer-events:none}
.slide .txt{position:absolute;left:90px;right:90px;bottom:120px;display:flex;flex-direction:column;gap:18px}
.slide.top .txt{top:120px;bottom:auto}.slide.center .txt{top:50%;bottom:auto;transform:translateY(-50%)}
.slide .kicker{font:italic 44px var(--script);letter-spacing:.5px;text-transform:uppercase;opacity:.9}
.slide .line{font:400 112px/1.02 var(--serif)}.slide .line.em{font-style:italic}
.slide .tag{font:600 34px var(--sans);letter-spacing:3px;text-transform:uppercase;opacity:.9}
:root{--serif:Georgia,'Times New Roman',serif;--script:'Segoe Script','Brush Script MT',cursive;--sans:system-ui,Helvetica,Arial,sans-serif}
body.export header,body.export aside,body.export #list,body.export #fit{display:none}
body.export main{display:block;padding:0}body.export #frame{display:none}
body.export .exp .slide{transform:none}body.export .exp{width:1080px;height:1350px;margin:0}
.exp{display:none}body.export .exp{display:block}
@media(max-width:900px){main{grid-template-columns:1fr}#list{flex-direction:row;overflow-x:auto}}
</style></head><body>
<header><b>Carousel Studio</b><span id="title"></span><span id="state"></span>
<button id="save" class="pri">Save</button><button id="add">__ADD__</button><button id="del">__DEL__</button>
<button id="up">↑</button><button id="down">↓</button></header>
<main><div id="list"></div>
<div id="stage"><div id="frame"></div><div id="fit"></div></div>
<aside id="form"></aside></main><div class="exp" id="exp"></div>
<script>
const L=__L__;const ID=location.pathname.split('/').pop();const EXPORT=location.search.includes('export=1');
if(EXPORT)document.body.classList.add('export');
let D=null,cur=0,dirty=false;
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function slideHTML(s,t){
  const shade=Math.max(0,Math.min(100,+s.shade||0))/100,h=Math.max(10,Math.min(100,+s.shadeheight||50));
  const img=s.image?`<div class="img" style="background-image:url('/media/${encodeURIComponent(s.image)}')"></div>`:'';
  const lines=(s.lines||[]).map(l=>{const em=l.startsWith('*');return `<div class="line${em?' em':''}">${esc(em?l.slice(1):l)}</div>`}).join('');
  return `<div class="slide ${esc(s.position||'bottom')}" style="--sbg:${esc(t.bg)};--sfg:${esc(t.fg)}">${img}
  <div class="shade" style="height:${h}%;background:linear-gradient(transparent,rgba(0,0,0,${shade}))"></div>
  <div class="txt">${s.kicker?`<div class="kicker">${esc(s.kicker)}</div>`:''}${lines}${s.tag?`<div class="tag">${esc(s.tag)}</div>`:''}</div></div>`}
function fits(el){const t=el.querySelector('.txt').getBoundingClientRect(),r=el.getBoundingClientRect();
  return t.top>=r.top-1&&t.bottom<=r.bottom+1&&t.left>=r.left-1&&t.right<=r.right+1}
function render(){
  const t=D.theme;$('#title').textContent=D.title+' · '+D.slides.length+' '+L.slides;
  $('#list').innerHTML=D.slides.map((s,i)=>`<div class="thumb ${i==cur?'on':''}" data-i="${i}"><i>${i+1}</i>${slideHTML(s,t)}</div>`).join('');
  document.querySelectorAll('.thumb').forEach(e=>e.onclick=()=>{cur=+e.dataset.i;render()});
  $('#frame').innerHTML=slideHTML(D.slides[cur],t);
  $('#exp').innerHTML=D.slides.map(s=>slideHTML(s,t)).join('');
  const bad=[];document.querySelectorAll('#frame .slide').forEach(e=>{const sc=e.style.transform;e.style.transform='none';
    if(!fits(e))bad.push(1);e.style.transform=sc});
  $('#fit').innerHTML=bad.length?'<span class="bad">'+L.nofit+'</span>':'<span class="ok">'+L.fit+'</span>';
  form();$('#state').textContent=dirty?L.unsaved:''}
function field(k,label,type='text'){const s=D.slides[cur];const v=k=='lines'?(s.lines||[]).join('\n'):(s[k]??'');
  if(type=='area')return `<label>${label}<textarea data-k="${k}">${esc(v)}</textarea></label>`;
  if(type=='range')return `<label>${label}: ${v||0}<input type="range" min="0" max="100" data-k="${k}" value="${v||0}"></label>`;
  return `<label>${label}<input data-k="${k}" value="${esc(v)}"></label>`}
function form(){const s=D.slides[cur];
  $('#form').innerHTML=`<b>${L.slide} ${cur+1} ${L.of} ${D.slides.length}</b>`+field('kicker',L.kicker)
  +field('lines',L.lines,'area')
  +field('tag',L.tag)+field('image',L.image)
  +field('shade',L.shade,'range')+field('shadeheight',L.shadeh,'range')
  +`<label>${L.pos}<select data-k="position">${['bottom','center','top'].map(p=>`<option ${s.position==p?'selected':''}>${p}</option>`).join('')}</select></label>`
  +`<label>${L.bg}<input data-th="bg" value="${esc(D.theme.bg)}"></label><label>${L.fg}<input data-th="fg" value="${esc(D.theme.fg)}"></label>`;
  document.querySelectorAll('[data-k]').forEach(e=>e.oninput=()=>{const k=e.dataset.k;
    D.slides[cur][k]=k=='lines'?e.value.split('\n').filter(x=>x.trim()):(['shade','shadeheight'].includes(k)?+e.value:e.value);dirty=true;
    const act=document.activeElement.dataset.k,pos=e.selectionStart;render();const n=document.querySelector(`[data-k="${act}"]`);if(n){n.focus();try{n.setSelectionRange(pos,pos)}catch(_){}}});
  document.querySelectorAll('[data-th]').forEach(e=>e.oninput=()=>{D.theme[e.dataset.th]=e.value;dirty=true;
    $('#frame').innerHTML=slideHTML(D.slides[cur],D.theme);$('#state').textContent=L.unsaved})}
$('#save').onclick=async()=>{const r=await fetch('/api/carousel/'+ID,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(D)});
  dirty=!r.ok;$('#state').textContent=r.ok?L.saved:L.saveerr};
$('#add').onclick=()=>{D.slides.splice(cur+1,0,{lines:[L.newslide],position:'bottom',shade:60,shadeheight:50});cur++;dirty=true;render()};
$('#del').onclick=()=>{if(D.slides.length>1){D.slides.splice(cur,1);cur=Math.max(0,cur-1);dirty=true;render()}};
$('#up').onclick=()=>{if(cur>0){[D.slides[cur-1],D.slides[cur]]=[D.slides[cur],D.slides[cur-1]];cur--;dirty=true;render()}};
$('#down').onclick=()=>{if(cur<D.slides.length-1){[D.slides[cur+1],D.slides[cur]]=[D.slides[cur],D.slides[cur+1]];cur++;dirty=true;render()}};
addEventListener('beforeunload',e=>{if(dirty){e.preventDefault()}});
fetch('/api/carousel/'+ID).then(r=>r.json()).then(d=>{D=d;render();if(EXPORT)document.body.dataset.ready='1'});
</script></body></html>"""


def render_studio():
    lang = get_lang()
    L = LABELS[lang]
    return (STUDIO_HTML.replace("__L__", json.dumps(L, ensure_ascii=False).replace("</", "<\\/"))
            .replace("__ADD__", L["add"]).replace("__DEL__", L["del"]).replace("__LANG__", lang))


def list_carousels():
    CAR.mkdir(parents=True, exist_ok=True)
    return sorted(p.stem for p in CAR.glob("*.json"))


def validate(d):
    """Minimali struktūros patikra prieš saugant."""
    if not isinstance(d, dict) or not isinstance(d.get("slides"), list) or not d["slides"]:
        return "reikia bent vienos skaidrės"
    if len(d["slides"]) > 20:
        return "daugiausia 20 skaidrių"
    for s in d["slides"]:
        if not isinstance(s, dict) or not isinstance(s.get("lines", []), list):
            return "neteisinga skaidrė"
        img = s.get("image", "")
        if img and (("/" in img) or (".." in img)):
            return "paveikslėlis turi būti tik failo vardas"
    th = d.get("theme", {})
    if not isinstance(th, dict) or not all(isinstance(th.get(k, ""), str) for k in ("bg", "fg")):
        return "neteisinga tema"
    return None


class Handler(BaseHTTPRequestHandler):
    def log_message(self, *a):
        pass

    def send(self, code, body, ctype="text/html; charset=utf-8"):
        if isinstance(body, str):
            body = body.encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", ctype)
        self.send_header("Content-Length", str(len(body)))
        self.send_header("X-Content-Type-Options", "nosniff")
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        path = unquote(urlparse(self.path).path)
        if path in ("/", "/index.html"):
            idx = DASH / "index.html"
            links = "".join(f'<li><a href="/carousel/{c}">{c}</a></li>' for c in list_carousels())
            extra = f'<div style="max-width:1200px;margin:0 auto;padding:0 16px 24px"><h3>{LABELS[get_lang()]["studio"]}</h3><ul>{links}</ul></div>'
            body = idx.read_text(encoding="utf-8") if idx.exists() else f"<h1>{LABELS[get_lang()]['run']}</h1>"
            return self.send(200, body.replace("</body>", extra + "</body>"))
        m = re.fullmatch(r"/carousel/([a-z0-9-]+)", path)
        if m and ID_RE.match(m.group(1)):
            return self.send(200, render_studio())
        m = re.fullmatch(r"/api/carousel/([a-z0-9-]+)", path)
        if m and ID_RE.match(m.group(1)):
            f = CAR / f"{m.group(1)}.json"
            if not f.exists():
                return self.send(404, '{"error":"nerasta"}', "application/json")
            return self.send(200, f.read_text(encoding="utf-8"), "application/json")
        m = re.fullmatch(r"/media/([^/]+)", path)
        if m:
            f = (MEDIA / m.group(1)).resolve()
            if f.parent == MEDIA.resolve() and f.is_file():
                return self.send(200, f.read_bytes(), mimetypes.guess_type(f.name)[0] or "application/octet-stream")
        self.send(404, "Nerasta")

    def do_POST(self):
        path = unquote(urlparse(self.path).path)
        m = re.fullmatch(r"/api/carousel/([a-z0-9-]+)", path)
        if not (m and ID_RE.match(m.group(1))):
            return self.send(404, "Nerasta")
        n = int(self.headers.get("Content-Length") or 0)
        if n > MAX_BODY:
            return self.send(413, '{"error":"per didelis"}', "application/json")
        try:
            d = json.loads(self.rfile.read(n))
        except ValueError:
            return self.send(400, '{"error":"neteisingas JSON"}', "application/json")
        err = validate(d)
        if err:
            return self.send(400, json.dumps({"error": err}, ensure_ascii=False), "application/json")
        CAR.mkdir(parents=True, exist_ok=True)
        (CAR / f"{m.group(1)}.json").write_text(json.dumps(d, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        self.send(200, '{"ok":true}', "application/json")


def make_server(port=8765):
    return ThreadingHTTPServer(("127.0.0.1", port), Handler)


def serve(port=8765):
    srv = make_server(port)
    print(f"Studija: http://127.0.0.1:{port}  (Ctrl+C sustabdo)")
    print("Karuselės:", ", ".join(list_carousels()) or "(nėra)")
    try:
        srv.serve_forever()
    except KeyboardInterrupt:
        pass


def export_carousel(cid, port=0):
    """Eksportuoja kiekvieną skaidrę į PNG (1080x1350). Reikia: pip install playwright."""
    if not ID_RE.match(cid) or not (CAR / f"{cid}.json").exists():
        raise SystemExit(f"Nerasta karuselė {cid}")
    try:
        from playwright.sync_api import sync_playwright
    except ImportError:
        raise SystemExit("Eksportui reikia playwright: pip install playwright && playwright install chromium")
    srv = make_server(port)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    out = ROOT / "output" / cid
    out.mkdir(parents=True, exist_ok=True)
    try:
        with sync_playwright() as p:
            b = p.chromium.launch()
            pg = b.new_page(viewport={"width": 1080, "height": 1350})
            pg.goto(f"http://127.0.0.1:{srv.server_address[1]}/carousel/{cid}?export=1")
            pg.wait_for_selector("body[data-ready='1']")
            pg.wait_for_timeout(300)
            slides = pg.query_selector_all("#exp .slide")
            for i, s in enumerate(slides, 1):
                s.screenshot(path=str(out / f"{i:02d}.png"))
            b.close()
    finally:
        srv.shutdown()
    print(f"Eksportuota {len(slides)} skaidrių į {out.relative_to(ROOT)}/")
