const fs = require('node:fs')
const path = require('node:path')
const dir = path.join('dist', 'client', 'assets')
const files = fs.readdirSync(dir)
const rules = {
  'route-BMhDyeaY.css': `.presentation-design .hero-inner{border-top:3px solid #d5ad55;padding-top:clamp(220px,33vw,440px)}.presentation-design .hero-inner:before{content:"";position:absolute;top:0;left:0;width:100%;aspect-ratio:3 / 1;background:url('/img/adorno-navidad.png') center / contain no-repeat;pointer-events:none}.presentation-design footer:before{content:"";display:block;width:min(100%,1160px);aspect-ratio:3 / 1;margin:0 auto 24px;background:url('/img/adorno-navidad.png') center / contain no-repeat;pointer-events:none}@media(max-width:620px){.presentation-design .hero-inner{padding-top:clamp(150px,39vw,240px)}}`,
  'portal-B-dhi-4D.css': `.client-workspace .topbar{border-top:3px solid #d5ad55}.client-workspace .content:before{content:"";display:block;width:100%;aspect-ratio:3 / 1;background:url('/img/adorno-navidad.png') center / contain no-repeat;pointer-events:none;margin-bottom:20px}`
}
for (const [name, css] of Object.entries(rules)) {
  if (!files.includes(name)) throw new Error(`No se encontró ${name}; no se modificó el portal.`)
}
for (const [name, css] of Object.entries(rules)) fs.appendFileSync(path.join(dir, name), `\n/* Decoración navideña azul y dorada */\n${css}\n`)
fs.copyFileSync('adorno-navidad.png', path.join('dist', 'client', 'img', 'adorno-navidad.png'))
