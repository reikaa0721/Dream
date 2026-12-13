from build import rows,Path
s="""<!doctype html><meta charset=utf-8><meta name="viewport" content="width=device-width,initial-scale=1"><title>展览图录 · DREAM</title><style>body{margin:auto;padding:5vw;max-width:1100px;background:#080d21;color:#faf4e4;font:16px/2 serif}a{color:#baceff}img{width:100%}div{display:grid;grid-template-columns:3fr 1fr;gap:2%;align-items:center}h2{margin-top:3em;border-top:1px solid #67718c;padding-top:1em}p{max-width:42em}pre{font:inherit;white-space:pre-wrap}</style><a href="/">← 展馆</a>　<a href="#tests">测试与迭代</a><h1>DREAM · 展览图录</h1><p>点击截图查看原尺寸。左侧为桌面，右侧为手机尺寸。</p>"""
for i,(a,b,c,d) in enumerate([('入口','DREAM','','')]+rows):
 s+=f'<h2>{i:02}　{a}　{b}</h2><p>{d}</p><p>{c}</p><div>'
 for w in (1440,390):
  u=f'/shots/{w}-{i:02}.jpg'
  s+=f'<a href="{u}"><img loading="lazy" alt="{a} {w}" src="{u}"></a>'
 s+='</div>'
Path('catalog/index.html').write_text(s+'<pre id="tests">'+Path('REPORT.md').read_text()+'</pre>')
