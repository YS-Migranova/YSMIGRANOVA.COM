const fs = require('node:fs')
const path = require('node:path')
const dir = path.join('dist', 'client', 'assets')
const files = fs.readdirSync(dir)
const rules = {
  'route-BMhDyeaY.css': `.presentation-design .hero-inner{border-top:4px solid #d5ad55;box-shadow:inset 0 7px 0 #164d9c}.presentation-design .hero-inner:before{content:"";position:absolute;inset:0 0 auto;height:clamp(100px,16vw,180px);background:url('/img/guirnalda-navidad.png') center top / 100% auto no-repeat;pointer-events:none;z-index:2}`,
  'portal-B-dhi-4D.css': `.client-workspace .topbar{border-top:4px solid #d5ad55;box-shadow:inset 0 3px 0 #174da0}.client-workspace .content{position:relative}.client-workspace .content:before{content:"";display:block;height:clamp(70px,12vw,130px);background:url('/img/guirnalda-navidad.png') center top / 100% auto no-repeat;pointer-events:none;margin-bottom:8px}`
}
for (const [name, css] of Object.entries(rules)) {
  if (!files.includes(name)) throw new Error(`No se encontró ${name}; no se modificó el portal.`)
}
for (const [name, css] of Object.entries(rules)) fs.appendFileSync(path.join(dir, name), `\n/* Decoración navideña azul y dorada */\n${css}\n`)
fs.copyFileSync('guirnalda-navidad.png', path.join('dist', 'client', 'img', 'guirnalda-navidad.png'))
