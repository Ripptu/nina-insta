// Stil „Berg“ (Nina, 12.12.2026): wie ihre alten Beiträge und ihre Homepage. Ruhige Farben statt Neon:
// Hellgrau-Grün #d7dfde, Creme #f9f7f4, Salbei #6d7965, Schrift dunkles Grün. Ninas Foto nur auf dem Cover,
// darunter die runde Fläche („Berg“) mit der Überschrift. Innenseiten ohne Foto, mit Blumenzeichnung und Logo.
import fs from 'node:fs'
import path from 'node:path'
import { ranked, CAT, fotoUrl } from './engine.mjs'
import { benutzteCoverFotos, registriereCover } from './covers.mjs'
import { esc } from './typo.mjs'

const HERE = new URL('.', import.meta.url).pathname
const A = (n) => `file://${HERE}../assets/${n}`
export const F = { grau: '#d7dfde', creme: '#f9f7f4', salbei: '#6d7965', tinte: '#36412f' }

const FONTS = `@font-face{font-family:'Inter Tight';font-weight:400;src:url('file://${HERE}fonts/InterTight-400.woff2')}
@font-face{font-family:'Inter Tight';font-weight:500;src:url('file://${HERE}fonts/InterTight-500.woff2')}
@font-face{font-family:'Inter Tight';font-weight:600;src:url('file://${HERE}fonts/InterTight-600.woff2')}
@font-face{font-family:'Playfair';font-style:italic;font-weight:400;src:url('file://${HERE}fonts/PlayfairDisplay-400i.woff2')}`

const html = (PH, bg, body) => `<!doctype html><html><head><meta charset="utf-8"><style>${FONTS}
html,body{margin:0;height:${PH}px}
.page{position:relative;width:1080px;height:${PH}px;overflow:hidden;background:${bg};font-family:'Inter Tight',sans-serif;color:${F.tinte}}
.photo{position:absolute;left:0;top:0;width:1080px;background-size:cover;background-repeat:no-repeat}
.shade{position:absolute}
.hd{position:absolute;font-weight:600;letter-spacing:-.01em;line-height:1.18}
.tx{position:absolute;font-weight:500;letter-spacing:-.005em;line-height:1.36}
.sub{position:absolute;font-weight:400;letter-spacing:.01em;line-height:1.4;color:${F.salbei}}
.akz{position:absolute;font-family:'Playfair';font-style:italic;color:${F.salbei}}
img{position:absolute}
</style></head><body><div class="page">${body}</div></body></html>`

/** Schriftgröße nach Textlänge, damit kurze Sätze groß und lange ruhig lesbar sind. */
const groesse = (t, stufen) => { const n = t.length; for (const [max, px] of stufen) if (n <= max) return px; return stufen[stufen.length - 1][1] }

const linie = (x, y, farbe = F.salbei) => `<div class="shade" style="left:${x}px;top:${y}px;width:120px;height:3px;background:${farbe};opacity:.7"></div>`
const marke = (PH, logo = 'logo-sage.png') => `<img src="${A(logo)}" style="width:150px;right:60px;top:${PH - 150}px;opacity:.95">`
const blume = (x, y, w = 150, n = 'doodle-sage.png') => `<img src="${A(n)}" style="width:${w}px;left:${x}px;top:${y}px;opacity:.85">`

function coverMitFoto(pg, p, PH) {
  const fy = PH - 470 // Beginn der runden Fläche
  const head = esc(pg.head || '')
  const fs1 = groesse(pg.head || '', [[40, 80], [70, 70], [100, 62], [999, 56]])
  const sub = pg.sub ? `<div class="sub" style="left:100px;top:${fy + 300}px;width:700px;font-size:34px">${esc(pg.sub)}</div>` : ''
  return html(PH, F.grau,
    `<div class="photo" style="height:${fy + 120}px;background-image:url('${fotoUrl(p)}');background-position:center 22%;filter:saturate(.9)"></div>` +
    `<div class="shade" style="left:-260px;top:${fy}px;width:1600px;height:1400px;border-radius:50%;background:${F.grau}"></div>` +
    `<div class="hd" style="left:100px;top:${fy + 90}px;width:840px;font-size:${fs1}px">${head}</div>` + sub +
    blume(90, PH - 230, 130) + marke(PH))
}

function coverText(pg, PH) {
  const fs1 = groesse(pg.head || '', [[40, 104], [60, 94], [90, 84], [999, 72]])
  const hill = PH - 330
  return html(PH, F.grau,
    `<div style="position:absolute;left:110px;right:110px;top:120px;bottom:${PH - hill + 40}px;display:flex;flex-direction:column;justify-content:center">` +
    `<div style="width:120px;height:3px;background:${F.salbei};opacity:.7;margin-bottom:48px"></div>` +
    `<div style="font-weight:600;letter-spacing:-.015em;line-height:1.14;font-size:${fs1}px">${esc(pg.head || '')}</div>` +
    (pg.sub ? `<div style="margin-top:40px;font-size:36px;line-height:1.4;color:${F.salbei}">${esc(pg.sub)}</div>` : '') + `</div>` +
    `<div class="shade" style="left:-260px;top:${hill}px;width:1600px;height:1400px;border-radius:50%;background:${F.creme}"></div>` +
    `<div class="sub" style="left:0;width:1080px;text-align:center;top:${hill + 120}px;font-size:30px;letter-spacing:.12em">NINA HÖMMEN · BEZIEHUNGSCOACHING</div>` +
    blume(80, hill - 190, 170) + marke(PH))
}

function textSeite(pg, PH, i, nPages) {
  const t = pg.text || ''
  const close = pg.role === 'close' || pg.role === 'buch'
  const bg = close ? F.grau : i % 2 ? F.creme : '#eef1ee'
  const px = groesse(t, [[50, 86], [80, 78], [110, 70], [999, 62]])
  const quote = pg.role === 'quote'
  const inner = quote
    ? `<div style="font-family:'Playfair';font-style:italic;font-size:180px;line-height:.6;color:${F.salbei}">„</div><div style="font-family:'Playfair';font-style:italic;font-size:${px}px;line-height:1.3">${esc(t)}</div>`
    : `<div style="width:120px;height:3px;background:${F.salbei};opacity:.7;margin-bottom:48px"></div><div style="font-weight:500;letter-spacing:-.01em;line-height:1.3;font-size:${px}px">${esc(t)}</div>`
  return html(PH, bg,
    `<div style="position:absolute;left:110px;right:110px;top:140px;bottom:300px;display:flex;flex-direction:column;justify-content:center">${inner}</div>` +
    blume(90, PH - 250, 140) + `<div class="sub" style="right:64px;top:64px;font-size:28px">${i} / ${nPages}</div>` + marke(PH))
}

export async function buildBerg(eng, post, outDir, { seed = post.nr, PH = 1350 } = {}) {
  fs.mkdirSync(outDir, { recursive: true })
  const files = [], log = []
  const ohneFoto = /ohne foto/i.test(post.stil || '')
  const n = post.pages.length
  for (const pg of post.pages) {
    const file = path.join(outDir, `${String(pg.n).padStart(2, '0')}.jpg`)
    let ok = false
    if (pg.role === 'cover' && !ohneFoto) {
      const gesperrt = benutzteCoverFotos(`k${post.nr}`)
      const fest = post.coverFoto ? CAT.filter((x) => x.id === +post.coverFoto) : []
      const cands = [...fest, ...ranked('portrait', new Set(), seed, true).filter((x) => !gesperrt.has(x.id))].slice(0, 20)
      for (const p of cands) {
        const problems = await eng.renderHtml(coverMitFoto(pg, p, PH), file, PH)
        if (problems.length) { log.push(`  Cover: Foto ${p.id} verworfen (${problems[0]})`); continue }
        registriereCover(`k${post.nr}`, p.id); log.push(`  Seite 1: Berg-Cover, Foto ${p.id}`); ok = true; break
      }
    }
    if (!ok) {
      const h = pg.role === 'cover' ? coverText(pg, PH) : textSeite(pg, PH, pg.n, n)
      const problems = await eng.renderHtml(h, file, PH, false)
      if (problems.length) throw new Error(`Berg ${post.nr} Seite ${pg.n}: ${problems[0]}`)
      if (pg.role === 'cover') registriereCover(`k${post.nr}`, 'text')
      log.push(`  Seite ${pg.n}: ${pg.role} (Berg)`)
    }
    files.push(file)
  }
  return { files, log }
}
