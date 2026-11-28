const fs = require('node:fs')
const path = require('node:path')
const dir = path.join('dist', 'client', 'assets')
const files = fs.readdirSync(dir)
const rules = {
  'route-BMhDyeaY.css': `.presentation-design header{height:145px;background-image:url('/img/ys-migranova-logo-oficial.jpg'),url('/img/adorno-navidad.png');background-position:center top,center;background-size:auto 88px,100% 100%;background-repeat:no-repeat;border-bottom:2px solid #d5ad55}.presentation-design .nav{align-items:flex-end;padding-bottom:7px}.presentation-design header .links{background:#fffffff2;border-radius:8px;padding:8px 12px}@media(max-width:620px){.presentation-design header{height:120px;background-size:auto 65px,100% 100%}.presentation-design .links{top:120px}}`,
  'portal-B-dhi-4D.css': `.client-workspace .topbar{border-top:3px solid #d5ad55;height:105px;background-image:url('/img/ys-migranova-logo-oficial.jpg'),url('/img/adorno-navidad.png');background-position:center,center;background-size:auto 75px,100% 100%;background-repeat:no-repeat}.client-workspace .topbar>*{position:relative;z-index:1}`,
  'admin-67AmayOC.css': `.admin-workspace .top{border-top:3px solid #d5ad55;height:105px;background-image:url('/img/ys-migranova-logo-oficial.jpg'),url('/img/adorno-navidad.png');background-position:center,center;background-size:auto 75px,100% 100%;background-repeat:no-repeat}.admin-workspace .top>*{position:relative;z-index:1}`
}
for (const [name, css] of Object.entries(rules)) {
  if (!files.includes(name)) throw new Error(`No se encontró ${name}; no se modificó el portal.`)
}
for (const [name, css] of Object.entries(rules)) fs.appendFileSync(path.join(dir, name), `\n/* Decoración navideña azul y dorada */\n${css}\n`)
fs.copyFileSync('adorno-navidad.png', path.join('dist', 'client', 'img', 'adorno-navidad.png'))
