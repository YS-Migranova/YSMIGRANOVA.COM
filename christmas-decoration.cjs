const fs = require('node:fs')
const path = require('node:path')
const dir = path.join('dist', 'client', 'assets')
const files = fs.readdirSync(dir)
const rules = {
  'route-BMhDyeaY.css': `.presentation-design .hero-inner{border-top:4px solid #d5ad55;box-shadow:inset 0 7px 0 #164d9c}.presentation-design .hero-inner:before{content:"✦  ❄  ✦";position:absolute;right:12px;top:8px;color:#e8cf8e;font-size:22px;letter-spacing:14px;pointer-events:none;z-index:2}`,
  'portal-B-dhi-4D.css': `.client-workspace .topbar{border-top:4px solid #d5ad55;box-shadow:inset 0 3px 0 #174da0}.client-workspace .brand:after{content:"✦ ❄ ✦";color:#e7b953;white-space:nowrap;font-size:15px;pointer-events:none}@media(max-width:680px){.client-workspace .brand:after{display:none}}`
}
for (const [name, css] of Object.entries(rules)) {
  if (!files.includes(name)) throw new Error(`No se encontró ${name}; no se modificó el portal.`)
}
for (const [name, css] of Object.entries(rules)) fs.appendFileSync(path.join(dir, name), `\n/* Decoración navideña azul y dorada */\n${css}\n`)
