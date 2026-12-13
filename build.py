from pathlib import Path
data="""瑞士国际主义|REM Index|拖动红色圆盘，校准睡眠周期|用瑞士海报的左对齐网格记录无法精确计量的睡眠。圆盘每偏移一格，时间和眼动频率一起变化。
日式侘寂|山眠|轻点雾面，落下一滴雨|一株松与未干的墨之间留着一段空白。雨纹短暂地替山补上倒影，消失时，纸面重新完整。
新艺术运动|Lilium|沿花环移动，唤醒花粉|把穆夏海报的装饰边框延展为花的生长路径。沉睡者静止，金色花粉替她呼吸。
包豪斯|Spiel|拖动几何积木，搭建梦境|把舞台工坊搬到方格纸上。三原色各有一份重量，观众亲手决定一座不稳定建筑的重心。
巴洛克|Vigilia|移动烛光，寻找守夜者|明暗对照把雕像藏进帷幕。手中的光只照亮局部，凝视也因此有了方向。
孟菲斯主义|Pop!|点击图形，打乱节拍|层压板花纹、糖果色和故意失衡的斜线组成一组玩具。每一次碰撞都会改写下一个梦的节奏。
Y2K 未来主义|Soft Core|滑动频率条，调制液态核心|千禧年的透明塑料与镀铬外壳封存了一颗模拟心脏。频率越高，它越接近失真。
数字粗野主义|DUMP|按住清除键，抹掉梦境缓存|把浏览器当成裸露的内存。按住清除时文字逐行瓦解，放手后残片重新写入。
超现实主义|Elsewhere|点击门扉，穿越海平线|门本应分隔两个房间，却立在水上。跨过它，天空与倒影交换位置。
装饰艺术|Nocturne|转动表冠，拨动午夜的光|以放射状金线与阶梯式建筑造一座钟。指针扫过的角度，同时决定城市的光泽。
日系亚文化|ねむい！|点击对话框，翻阅深夜短信|把耳机里的独白剪成漫画分镜。网点、贴纸和手机消息挤在一起，像睡前停不下来的念头。
潮忆谱|Tidal Script|按住并游移，织出记忆|我把这种语言称作潮忆谱。触点是记忆的结，停留越久，结上长出的丝越长。每根丝按自己的潮期退去，空白记录遗忘。作品没有固定笔画，只有时间留下的字。"""
rows=[s.split('|') for s in data.splitlines()]
head='<!doctype html><html lang="zh"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="stylesheet" href="/style.css">'
links=''
for n,(a,b,c,d) in enumerate(rows,1):
 i='%02d'%n
 links+=f'<a href="/{i}/"><div class="p p{n}"></div><small>{i}</small>{a}</a>'
 Path(i).mkdir(exist_ok=True)
 Path(i+'/index.html').write_text(head+f'<title>{b} · {a}</title><body class="r{n}"><main></main><nav><a href="/">← 展馆</a><button onclick="info.showModal()">{i} / {a}　ⓘ</button><a href="/{n%12+1:02}/">下一梦 →</a></nav><footer>{c}</footer><dialog id="info"><button onclick="info.close()">关闭 ×</button><h2>{b}</h2>{d}</dialog><script src="/works.js"></script>')
Path('index.html').write_text(head+f"""<title>DREAM · 十二种美</title><body class="home"><header><strong><svg viewBox="-24 -24 48 48" width="42">{''.join(f'<ellipse rx="8" ry="22" transform="rotate({j*30})"/>' for j in range(6))}</svg> TWELVE AESTHETICS</strong><button id="music"><span>╷╽┃╽╷</span> 声音 OFF</button><button onclick="info.showModal()">关于展览　＋</button></header>
<section><div>✦　 数 字 艺 术 展　 ✦</div><h1>DREAM</h1><div class="sub">梦 · 十二种美</div><a class="go" href="/01/">进入展览　　 ⟶</a></section>
<article><aside>十二件作品　 /　 12 WORKS</aside><div class="list">{links}</div></article>
<dialog id="info"><button onclick="info.close()">关闭 ×</button><h2>梦 · 十二种美</h2>同一个梦，醒来后可以有多少种讲法？<p>从精确到分钟的睡眠记录出发，穿过山雾、花园、舞台与一座午夜城市，最后抵达一片会遗忘笔迹的海。</p>可依次进入，或任选一扇门。每件作品顶部的 ⓘ 收录创作手记。</dialog>
<script>
let ctx;music.onclick=async()=>{{
if(!ctx){{ctx=new AudioContext();[146.83,220,293.66,369.99,440.3].forEach((f,i)=>{{let o=ctx.createOscillator(),g=ctx.createGain();o.frequency.value=f;g.gain.value=.024/(1+i);o.connect(g).connect(ctx.destination);o.start()}})}}else await(ctx.state=='running'?ctx.suspend():ctx.resume());music.lastChild.nodeValue=ctx.state=='running'?' 声音 ON':' 声音 OFF'}}
</script>""")
Path('README.md').write_text('# DREAM · 十二种美\n\npython build.py 生成静态页面，python -m http.server 本地运行。\n\n'+'\n\n'.join(' · '.join(r) for r in rows)+'\n\n视觉素材由本项目 AI 生成和程序绘制。字体来自 Google Fonts，OFL 许可见 art。研究参考 Wikipedia 的 International Typographic Style、Art Nouveau、Bauhaus 条目。')
