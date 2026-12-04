"""Lámina para el usuario: original, vector por piezas, echado y de pie."""
import json
P=json.load(open('piezas.json'))
COL={'claro':'#F7B2D8','medio':'#E28BC0','fucsia':'#EA4A9B','tinta':'#211912'}
def capas(c): return ''.join(f'<path fill="{COL[k]}" fill-rule="evenodd" d="{c[k]}"/>' for k in ['claro','medio','fucsia','tinta'] if c.get(k))
def cab(t): return (f'<g transform="{t}">'+capas(P['oreja-lejana'])+'</g>', f'<g transform="{t}">'+''.join(capas(P[n]) for n in ['cabeza','ojo-lejano','ojo-cercano','ceja-lejana','ceja-cercana','oreja-cercana','pecho'])+'</g>')
def pz(f, t=''):
    J=json.load(open(f)); return f'<g transform="{t} translate({-J["ox"]} 0)">'+capas(J['capas'])+'</g>'
a,b=cab('')
sentado=capas(P['cola'])+a+capas(P['cuerpo'])+b
a,b=cab('translate(-30 450)')
echado='<g transform="translate(90 0)">'+capas(P['cola'])+'</g>'+a+pz('pose-echado.json')+b
a,b=cab('translate(-40 170)')
d=lambda n: pz(f'pose-depie-{n}.json')
depie=d('pata-tl')+d('pata-dl')+d('cola')+a+d('torso')+d('pata-dc')+d('pata-tc')+b
def panel(t, s): return f'<figure><svg viewBox="-450 -20 2100 1450"><line x1="-450" x2="1650" y1="1408" y2="1408" stroke="#e5e5e5" stroke-width="4"/>{s}</svg><figcaption>{t}</figcaption></figure>'
html='''<!doctype html><meta charset="utf-8"><title>Cocker por piezas</title><style>
body{margin:0;padding:24px;font:15px/1.4 system-ui,sans-serif;background:#fff;color:#211912}
.g{display:grid;grid-template-columns:repeat(2,1fr);gap:18px}figure{margin:0;border:1px solid #eee;border-radius:12px;padding:8px}
svg{width:100%;height:auto;display:block}figcaption{text-align:center;padding-top:4px}
img{display:block;margin:0 auto;height:100%;max-height:330px}.o{display:flex;align-items:flex-end;justify-content:center;aspect-ratio:2100/1450}</style>
<div class="g"><figure><div class="o"><img src="ORIG"></div><figcaption>Original (imagen oficial)</figcaption></figure>'''
html+=panel('Vector por piezas (reposo = original)',sentado)+panel('Echado (borrador)',echado)+panel('De pie, para caminar (borrador)',depie)+'</div>'
html=html.replace('ORIG','file:///C:/Users/Usiario/Desktop/Projects/integradogs/integrados-page/public/img/personaje/sentado-magenta-solo.webp')
open('poses.html','w',encoding='utf-8').write(html)
