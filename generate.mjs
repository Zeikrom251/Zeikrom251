// Builds the README cards in assets/, in the light art direction of
// ryanchikhi.com. Text is drawn as paths from the site's own
// fonts, so the cards look the same everywhere, GitHub mobile included.
//
//   npm install && npm run build
import fs from 'node:fs'
import opentype from 'opentype.js'

const read = (path, encoding) => fs.readFileSync(new URL(path, import.meta.url), encoding)
const loadFont = (path) => {
  const b = read(path)
  return opentype.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength))
}

const PLEX_300 = loadFont('src/fonts/plex-300.ttf')
const PLEX_400 = loadFont('src/fonts/plex-400.ttf')
const PLEX_600 = loadFont('src/fonts/plex-600.ttf')
const SERIF = loadFont('src/fonts/serif-italic.ttf')

// ---- CONTENT ---------------------------------------------------------------

const HEADLINE = [
  ["Hi, I'm ", { text: 'Ryan Chikhi', filled: true }, ','],
  ['a ', { text: 'fullstack' }, ' developer in Paris'],
]
const INTRO =
  'Almost 2 years of building web and desktop apps end to end, from the database to the interface. TypeScript everywhere: React on the client, NestJS on the server, Rust and Tauri for the desktop.'

const BUTTONS = [
  { file: 'button-projects', icon: 'grid', label: 'View projects', primary: true },
  { file: 'button-cv', icon: 'file', label: 'Download CV' },
  { file: 'button-portfolio', icon: 'globe', label: 'Portfolio' },
]

// One of these a day, in turn. Texts and covers come from the site; each slug
// has its logo and cover in src/projects and its page on ryanchikhi.com.
const PROJECTS = [
  {
    slug: 'undercut',
    name: 'Undercut',
    kind: 'Side project',
    tagline: 'Motorsport predictions between friends, across a full season.',
    techs: ['react', 'nestjs', 'prisma', 'mysql'],
  },
  {
    slug: 'pieride',
    name: 'Piéride',
    kind: 'Open source project',
    tagline: 'Your school life on your computer: PRONOTE, ÉcoleDirecte, Skolengo and more in one desktop app.',
    techs: ['tauri', 'rust', 'react', 'figma'],
  },
  {
    slug: 'stewardpad',
    name: 'StewardPad',
    kind: 'Open source project',
    tagline: 'Race control for Le Mans Ultimate leagues, on your own PC.',
    techs: ['rust', 'tauri', 'react', 'typescript'],
  },
  {
    slug: 'emeraldcast',
    name: 'EmeraldCast',
    kind: 'Side project',
    tagline: 'Several Twitch streams on one screen, with one merged chat.',
    techs: ['react', 'typescript', 'vitejs', 'sass'],
  },
]

// [icon file in src/icons, label]
const SKILLS = [
  {
    title: 'Every day',
    items: [
      ['typescript', 'TypeScript'],
      ['react', 'React'],
      ['nodejs', 'Node.js'],
      ['nestjs', 'NestJS'],
      ['prisma', 'Prisma'],
      ['mysql', 'MySQL'],
      ['postgresql', 'PostgreSQL'],
    ],
  },
  {
    title: 'Front-end',
    items: [
      ['html5', 'HTML'],
      ['css3', 'CSS'],
      ['javascript', 'JavaScript'],
      ['sass', 'Sass'],
      ['tailwindcss', 'Tailwind CSS'],
      ['vitejs', 'Vite'],
    ],
  },
  {
    title: 'Desktop, bots & more',
    items: [
      ['rust', 'Rust'],
      ['tauri', 'Tauri'],
      ['discordjs', 'discord.js'],
      ['graphql', 'GraphQL'],
      ['cplusplus', 'C++'],
      ['arduino', 'Arduino'],
    ],
  },
  {
    title: 'DevOps & tools',
    items: [
      ['railway', 'Railway'],
      ['docker', 'Docker'],
      ['githubactions', 'GitHub Actions'],
      ['git', 'Git'],
      ['github', 'GitHub'],
      ['gitlab', 'GitLab'],
      ['figma', 'Figma'],
      ['vscode', 'VS Code'],
      ['ubuntu', 'Ubuntu'],
      ['linux', 'Linux'],
      ['fedora', 'Fedora'],
      ['discord', 'Discord'],
    ],
  },
  {
    title: 'AI',
    items: [
      ['claude', 'Claude'],
      ['githubcopilot', 'GitHub Copilot'],
      ['mistral', 'Mistral'],
    ],
  },
]

// The hero's floating marks, copied from the site's Portrait.tsx: x and y are
// percentages of the orbit box.
const MARKS = [
  { name: 'typescript', x: 30, y: 6 },
  { name: 'react', x: 60, y: 4 },
  { name: 'nextjs', x: 71, y: 26, small: true },
  { name: 'nestjs', x: 24, y: 26, small: true },
  { name: 'nodejs', x: 18, y: 50 },
  { name: 'postgresql', x: 76, y: 52 },
  { name: 'prisma', x: 26, y: 74, small: true },
  { name: 'graphql', x: 68, y: 76, small: true },
  { name: 'sass', x: 7, y: 22, small: true },
  { name: 'tailwindcss', x: 85, y: 18, small: true },
  { name: 'git', x: 4, y: 70, small: true },
  { name: 'docker', x: 86, y: 72, small: true },
]

// Logos redrawn in one colour: 'ink' for black glyphs, a hex colour for
// single-colour glyphs that ship without one.
const RECOLOUR = {
  github: 'ink',
  rust: 'ink',
  prisma: 'ink',
  railway: 'ink',
  linux: 'ink',
  githubcopilot: 'ink',
  discord: '#5865F2',
}

// ---- THEME (src/styles/_variables.scss, light) -----------------------------

const THEME = {
  page: '#efe6d6',
  sheet: '#fffcf5',
  card: '#ffffff',
  ink: '#0e2418',
  line: '#e8dcc6',
  primary: '#0e2418',
  primaryHover: '#1d4430',
  onPrimary: '#ffffff',
  primarySoft: 'rgba(14,36,24,0.09)',
  glow: '#f5dcaa',
  glowMid: '#f6e8cc',
  zellige: { ink: '#0e2418', saffron: '#d49a2a', terracotta: '#c0532e', ground: '#efe6d6' },
  zelligeOpacity: 0.055,
  shadow: 'rgba(14,36,24,0.08)',
  lift: 'rgba(14,36,24,0.12)',
}

const MUTED = 0.62
const MUTED_STRONG = 0.72

// The README swaps in the mobile cards under 600px: GitHub scales a card down
// to the screen, so the desktop ones would be unreadable on a phone.
const DESKTOP = {
  w: 880,
  orbit: { x: 120, y: 28, w: 640, h: 288 },
  ring: 96,
  markScale: 1,
  headline: { size: 40, leading: 56, gap: 46 },
  intro: { size: 16.5, leading: 26.5, width: 560 },
  pad: 44,
  title: 44,
  chipX: 212, // group titles in a left column
  projectPad: 24,
  coverW: 420,
}
const MOBILE = {
  w: 360,
  orbit: { x: 0, y: 20, w: 360, h: 230 },
  ring: 66,
  markScale: 0.83,
  headline: { size: 26, leading: 42, gap: 38 },
  intro: { size: 15.5, leading: 25, width: 316 },
  pad: 22,
  title: 34,
  chipX: 22, // group titles above their chips
  projectPad: 18,
  coverW: 324,
}

// ---- HELPERS ---------------------------------------------------------------

const measure = (str, font, size, ls = 0) => font.getAdvanceWidth(str, size, { letterSpacing: ls })

// Text as a path. `x` is the start, middle or end of the run depending on `anchor`.
function text(str, { font, size, x, y, ls = 0, anchor = 'start', fill, opacity }) {
  const w = measure(str, font, size, ls)
  const x0 = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x
  const d = font.getPath(str, x0, y, size, { letterSpacing: ls }).toPathData(1)
  return `<path d="${d}" fill="${fill}"${opacity ? ` fill-opacity="${opacity}"` : ''}/>`
}

// Greedy wrap on measured widths.
function wrap(str, font, size, maxWidth) {
  const lines = []
  let line = ''
  for (const word of str.split(' ')) {
    const next = line ? `${line} ${word}` : word
    if (line && measure(next, font, size) > maxWidth) {
      lines.push(line)
      line = word
    } else line = next
  }
  return [...lines, line]
}

const dataUri = (mime, data) => `data:${mime};base64,${Buffer.from(data).toString('base64')}`

function logo(name, t, x, y, size) {
  let svg = read(`src/icons/${name}.svg`, 'utf8')
  const rule = RECOLOUR[name]
  const tint = rule === 'ink' ? t.ink : rule
  if (tint) svg = svg.replace(/\sfill="(?!none|url)[^"]*"/g, '').replace('<svg', `<svg fill="${tint}"`)
  return `<image href="${dataUri('image/svg+xml', svg)}" x="${x}" y="${y}" width="${size}" height="${size}"/>`
}

// Lucide glyphs used by the site's buttons.
const GLYPHS = {
  grid: '<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
  file: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>',
  globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
}

// The site's Zellige.tsx tile, as a <pattern>.
const STAR =
  '0,-26 7.6,-18.4 18.4,-18.4 18.4,-7.6 26,0 18.4,7.6 18.4,18.4 7.6,18.4 0,26 -7.6,18.4 -18.4,18.4 -18.4,7.6 -26,0 -18.4,-7.6 -18.4,-18.4 -7.6,-18.4'
const ROSETTE =
  '0,-11 3.2,-7.8 7.8,-7.8 7.8,-3.2 11,0 7.8,3.2 7.8,7.8 3.2,7.8 0,11 -3.2,7.8 -7.8,7.8 -7.8,3.2 -11,0 -7.8,-3.2 -7.8,-7.8 -3.2,-7.8'
const STRAPS = 'M48 0 96 48 48 96 0 48Z M48 0V22 M48 74V96 M0 48H22 M74 48H96'
const diamond = (r) => `M0 ${-r} ${r} 0 0 ${r} ${-r} 0Z`

function zelligePattern(id, size, c, y = 0) {
  const strap = (width, colour, fill = 'none') =>
    `fill="${fill}" stroke="${colour}" stroke-width="${width}" stroke-linejoin="round"`
  const rings = [
    [34, c.saffron],
    [27, c.ground],
    [20, c.terracotta],
    [13, c.ground],
    [7, c.ink],
  ]
  const lozenges = [
    [0, 0],
    [96, 0],
    [0, 96],
    [96, 96],
  ]
    .map(([x, y]) => `<g transform="translate(${x} ${y})">${rings.map(([r, colour]) => `<path d="${diamond(r)}" fill="${colour}"/>`).join('')}</g>`)
    .join('')
  return `<pattern id="${id}" width="${size}" height="${size}" y="${y}" viewBox="0 0 96 96" patternUnits="userSpaceOnUse">${lozenges}<path d="${STRAPS}" ${strap(5.5, c.ink)}/><path d="${STRAPS}" ${strap(2, c.ground)}/><g transform="translate(48 48)"><polygon points="${STAR}" ${strap(5.5, c.ink, c.ink)}/><polygon points="${STAR}" ${strap(2, c.ground)}/><polygon points="${ROSETTE}" fill="${c.saffron}"/><path d="${diamond(4)}" fill="${c.ground}"/></g></pattern>`
}

const CSS = `
.pop,.rise,.blob-a,.blob-b,.float{transform-box:fill-box;transform-origin:center}
.pop{animation:pop .8s cubic-bezier(.55,-.03,.15,1.41) both}
.rise{animation:rise .9s cubic-bezier(.22,1,.36,1) both}
.float{animation:float 8s ease-in-out infinite}
.blob-a{animation:drift-a 26s ease-in-out infinite}
.blob-b{animation:drift-b 32s ease-in-out infinite}
@keyframes pop{from{opacity:0;transform:scale(.5)}}
@keyframes rise{from{opacity:0;transform:translateY(24px)}}
@keyframes float{50%{transform:translateY(var(--shift,-8px))}}
@keyframes drift-a{50%{transform:translate(48px,12px) scale(1.12)}}
@keyframes drift-b{0%,100%{transform:scale(1.08)}50%{transform:translate(-40px,16px) scale(1)}}
@media (prefers-reduced-motion:reduce){*{animation:none!important}}`

function svg(w, h, body, defs = '') {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" fill="none"><style>${CSS}</style><defs>${defs}</defs>${body}</svg>\n`
}

// ---- HERO ------------------------------------------------------------------

function hero(t, avatar, l) {
  const { w: W, orbit } = l
  // Orbit box with the photo in a gradient ring at its centre, as on the site
  // at md when the portrait is not a cutout.
  const ring = { cx: W / 2, cy: orbit.y + orbit.h / 2, r: l.ring }
  const inner = ring.r - 3
  const photo = `<g class="pop"><circle cx="${ring.cx}" cy="${ring.cy}" r="${ring.r}" fill="url(#ring)" filter="url(#lift)"/><image href="${avatar}" x="${ring.cx - inner}" y="${ring.cy - inner}" width="${inner * 2}" height="${inner * 2}" clip-path="url(#photo)"/></g>`

  const marks = MARKS.map((m, i) => {
    const size = m.small ? 38 : 48
    const glyph = m.small ? 20 : 26
    const x = orbit.x + (orbit.w * m.x) / 100
    const y = orbit.y + (orbit.h * m.y) / 100
    const delay = `animation-delay:${0.4 + i * 0.05}s`
    const float = `animation-delay:${(i % 5) * 0.9}s;--shift:${i % 2 ? 7 : -9}px`
    return `<g transform="translate(${x} ${y}) scale(${l.markScale})"${m.small ? ' opacity=".75"' : ''}><g class="pop" style="${delay}"><g class="float" style="${float}"><rect width="${size}" height="${size}" rx="12" fill="${t.card}" stroke="${t.line}" filter="url(#shadow)"/>${logo(m.name, t, (size - glyph) / 2, (size - glyph) / 2, glyph)}</g></g></g>`
  }).join('')

  // Headline: Plex runs with serif-italic highlight pills, centred per line.
  const { size, leading } = l.headline
  const ls = -0.025
  const hlLs = -0.03
  const upm = SERIF.unitsPerEm
  const asc = (SERIF.ascender / upm) * size
  const desc = (-SERIF.descender / upm) * size
  const boxTop = asc + (size - asc - desc) / 2 // baseline to the top of a line-height:1 box
  // The site's Highlight.module.scss, in px: padding .28rem .6rem .34rem, margin 0 .3rem.
  const padX = 9.6
  const gap = 4.8
  let y = orbit.y + orbit.h + 50
  const headline = HEADLINE.map((parts, li) => {
    const baseline = y + li * leading
    const widths = parts.map((p) =>
      typeof p === 'string' ? measure(p, PLEX_400, size, ls) : gap * 2 + padX * 2 + measure(p.text, SERIF, size, hlLs)
    )
    let x = W / 2 - widths.reduce((a, b) => a + b) / 2
    return parts
      .map((p, i) => {
        const start = x
        x += widths[i]
        if (typeof p === 'string') return text(p, { font: PLEX_400, size, x: start, y: baseline, ls, fill: t.ink })
        const px = start + gap
        const pw = widths[i] - gap * 2
        const py = baseline - boxTop - 4.5
        const ph = size + 9.9
        const fill = p.filled ? 'url(#highlight)' : t.primarySoft
        const ink = p.filled ? t.onPrimary : t.primary
        const tilt = p.filled ? -1.6 : 1.2
        return `<g transform="rotate(${tilt} ${px + pw / 2} ${py + ph / 2})"><g class="pop" style="animation-delay:${0.25 + li * 0.15}s"><rect x="${px}" y="${py}" width="${pw}" height="${ph}" rx="7" fill="${fill}"/>${text(p.text, { font: SERIF, size, x: px + padX, y: baseline, ls: hlLs, fill: ink })}</g></g>`
      })
      .join('')
  }).join('')

  // Intro paragraph.
  y += leading + l.headline.gap
  const lines = wrap(INTRO, PLEX_400, l.intro.size, l.intro.width)
  const intro = lines
    .map((line, i) => text(line, { font: PLEX_400, size: l.intro.size, x: W / 2, y: y + i * l.intro.leading, anchor: 'middle', fill: t.ink, opacity: MUTED_STRONG }))
    .join('')
  const H = Math.round(y + (lines.length - 1) * l.intro.leading + 40)

  const defs = `
<clipPath id="card"><rect width="${W}" height="${H}" rx="24"/></clipPath>
<clipPath id="photo"><circle cx="${ring.cx}" cy="${ring.cy}" r="${inner}"/></clipPath>
<linearGradient id="ring" x1=".2" x2=".8" y2="1"><stop offset="0" stop-color="${t.primary}"/><stop offset="1" stop-color="${t.glow}"/></linearGradient>
<filter id="lift" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dy="12" stdDeviation="14" flood-color="${t.lift}"/></filter>
<linearGradient id="page" x2="0" y2="1"><stop offset="0" stop-color="${t.glow}"/><stop offset=".3" stop-color="${t.glowMid}"/><stop offset=".75" stop-color="${t.page}"/></linearGradient>
<radialGradient id="blob-a"><stop offset="0" stop-color="${t.primary}"/><stop offset=".68" stop-color="${t.primary}" stop-opacity="0"/></radialGradient>
<radialGradient id="blob-b"><stop offset="0" stop-color="${t.glow}"/><stop offset=".7" stop-color="${t.glow}" stop-opacity="0"/></radialGradient>
<radialGradient id="glow"><stop offset="0" stop-color="${t.primary}"/><stop offset=".62" stop-color="${t.primary}" stop-opacity="0"/></radialGradient>
<linearGradient id="highlight" x2="1" y2=".03"><stop offset=".5" stop-color="${t.primary}"/><stop offset="1" stop-color="${t.primaryHover}"/></linearGradient>
<linearGradient id="fade" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".4" stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity=".45"/></linearGradient>
<mask id="zellige-fade"><rect width="${W}" height="${H}" fill="url(#fade)"/></mask>
<filter id="shadow" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dy="2" stdDeviation="4" flood-color="${t.shadow}"/></filter>
${zelligePattern('zellige', 96, t.zellige)}`

  const body = `<g clip-path="url(#card)">
<rect width="${W}" height="${H}" fill="url(#page)"/>
<rect width="${W}" height="${H}" fill="url(#zellige)" opacity="${t.zelligeOpacity}" mask="url(#zellige-fade)"/>
<ellipse class="blob-a" cx="${W * 0.17}" cy="90" rx="${W * 0.3}" ry="${W * 0.3}" fill="url(#blob-a)" opacity=".2"/>
<ellipse class="blob-b" cx="${W * 0.86}" cy="150" rx="${W * 0.26}" ry="${W * 0.26}" fill="url(#blob-b)" opacity=".55"/>
<ellipse cx="${ring.cx}" cy="${ring.cy}" rx="${ring.r * 2}" ry="${ring.r * 1.6}" fill="url(#glow)" opacity=".2"/>
${photo}
${marks}${headline}${intro}
</g><rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="23.5" stroke="${t.line}"/>`
  return svg(W, H, body, defs)
}

// ---- BUTTONS ---------------------------------------------------------------

function button({ icon, label, primary }, t) {
  const w = Math.round(16 + 16 + 8 + measure(label, PLEX_600, 15) + 16)
  const fg = primary ? t.onPrimary : t.ink
  // A pale edge on the primary and the sheet colour behind the others, so they
  // all stand out on GitHub's dark theme.
  const bg = primary
    ? `<rect width="${w}" height="40" rx="20" fill="${t.primary}"/><rect x=".5" y=".5" width="${w - 1}" height="39" rx="19.5" stroke="${t.sheet}" stroke-opacity=".35"/>`
    : `<rect x=".5" y=".5" width="${w - 1}" height="39" rx="19.5" fill="${t.sheet}" stroke="${fg}" stroke-opacity="${MUTED}"/>`
  const glyph = `<g transform="translate(16 12) scale(${16 / 24})" stroke="${fg}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${GLYPHS[icon]}</g>`
  return svg(w, 40, `${bg}<g${primary ? '' : ` opacity="${MUTED}"`}>${glyph}${text(label, { font: PLEX_600, size: 15, x: 40, y: 25.5, fill: fg })}</g>`)
}

// ---- SKILLS ----------------------------------------------------------------

function skills(t, l) {
  const { w: W, pad, chipX } = l
  const stacked = chipX === pad
  const chipMax = W - pad
  const chipH = 34
  const rowGap = 8
  let y = pad + l.title * 0.9
  let body = text('Technical skills', { font: PLEX_300, size: l.title, x: pad, y, ls: -0.025, fill: t.ink })
  y += 36

  SKILLS.forEach((group, gi) => {
    if (gi) {
      body += `<path d="M${pad} ${y + 0.5}H${W - pad}" stroke="${t.line}"/>`
      y += 20
    } else y += 4
    let x = chipX
    let rowY = stacked ? y + 26 : y
    const chips = group.items.map(([name, label]) => {
      const w = 10 + 18 + 8 + measure(label, PLEX_600, 14) + 14
      if (x + w > chipMax) {
        x = chipX
        rowY += chipH + rowGap
      }
      const chip = `<rect x="${x}" y="${rowY}" width="${w}" height="${chipH}" rx="${chipH / 2}" ${gi ? `fill="${t.card}" stroke="${t.line}"` : `fill="${t.primarySoft}"`}/>${logo(name, t, x + 10, rowY + 8, 18)}${text(label, { font: PLEX_600, size: 14, x: x + 36, y: rowY + 22, fill: t.ink })}`
      x += w + 8
      return chip
    })
    body += `<g class="rise" style="animation-delay:${0.1 + gi * 0.1}s">${text(group.title, { font: PLEX_600, size: 14, x: pad, y: stacked ? y + 12 : y + 22, fill: t.ink, opacity: MUTED })}${chips.join('')}</g>`
    y = rowY + chipH + 20
  })

  const H = Math.round(y + pad - 20)
  return svg(W, H, `<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="23.5" fill="${t.sheet}" stroke="${t.line}"/>${body}`)
}

// ---- PROJECT OF THE DAY -----------------------------------------------------

// Cover beside the text on desktop, above it on mobile.
function projectCard({ slug, name, kind, tagline, techs }, t, l) {
  const { w: W } = l
  const pad = l.projectPad
  const cover = { w: l.coverW, h: (l.coverW * 630) / 1200 }
  const stacked = cover.w === W - pad * 2
  const x = stacked ? pad : pad + cover.w + 32
  const right = stacked ? W - pad : W - 32
  let y = stacked ? pad + cover.h + 30 : pad + 16

  let body = text('Project of the day', { font: PLEX_600, size: 13.5, x, y, fill: t.ink, opacity: MUTED })
  body += text(kind, { font: PLEX_400, size: 13.5, x: right, y, anchor: 'end', fill: t.ink, opacity: MUTED })
  y += 18
  body += `<image href="${dataUri('image/svg+xml', read(`src/projects/${slug}.svg`))}" x="${x}" y="${y}" width="32" height="32" clip-path="url(#logo)"/>`
  body += text(name, { font: PLEX_300, size: 32, x: x + 44, y: y + 27, ls: -0.025, fill: t.ink })
  const logoClip = `<clipPath id="logo"><rect x="${x}" y="${y}" width="32" height="32" rx="8"/></clipPath>`
  y += 62
  for (const line of wrap(tagline, PLEX_600, 16.5, right - x)) {
    body += text(line, { font: PLEX_600, size: 16.5, x, y, fill: t.ink })
    y += 23
  }

  // Chips sit on the cover's bottom edge on desktop.
  const labels = Object.fromEntries(SKILLS.flatMap((group) => group.items))
  y = stacked ? y : pad + cover.h - 30
  let chipX = x
  for (const tech of techs) {
    const w = 9 + 16 + 6 + measure(labels[tech], PLEX_600, 13) + 11
    if (chipX + w > right) {
      chipX = x
      y += 36
    }
    body += `<rect x="${chipX}" y="${y}" width="${w}" height="30" rx="15" fill="${t.primarySoft}"/>${logo(tech, t, chipX + 9, y + 7, 16)}${text(labels[tech], { font: PLEX_600, size: 13, x: chipX + 31, y: y + 19.5, fill: t.ink })}`
    chipX += w + 6
  }

  const H = Math.round(stacked ? y + 30 + pad + 6 : pad * 2 + cover.h)
  const image = `<image href="${dataUri('image/webp', read(`src/projects/${slug}.webp`))}" x="${pad}" y="${pad}" width="${cover.w}" height="${cover.h}" preserveAspectRatio="xMidYMid slice" clip-path="url(#cover)"/>`
  const defs = `${logoClip}<clipPath id="cover"><rect x="${pad}" y="${pad}" width="${cover.w}" height="${cover.h}" rx="12"/></clipPath>`
  return svg(W, H, `<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="23.5" fill="${t.sheet}" stroke="${t.line}"/>${image}<g class="rise" style="animation-delay:.1s">${body}</g>`, defs)
}

// Points the README at today's project, between its two marker comments.
function writeProjectOfTheDay() {
  const day = Math.floor(Date.now() / 86_400_000)
  const { slug, name, tagline } = PROJECTS[day % PROJECTS.length]
  const block = `<a href="https://www.ryanchikhi.com/en/projects/${slug}"><picture><source media="(max-width: 600px)" srcset="assets/project-${slug}-mobile.svg"><img src="assets/project-${slug}.svg" width="100%" alt="Project of the day: ${name}. ${tagline}"></picture></a>`
  const readme = read('README.md', 'utf8')
  const markers = /(<!-- project-of-the-day -->\n).*?(\n<!-- \/project-of-the-day -->)/s
  if (!markers.test(readme)) throw new Error('README.md: project-of-the-day markers not found')
  fs.writeFileSync(new URL('README.md', import.meta.url), readme.replace(markers, (_, open, close) => open + block + close))
}

// ---- ZELLIGE BAND ----------------------------------------------------------

function band(t) {
  const { w: W } = DESKTOP
  const h = 48
  const defs = `${zelligePattern('band', h, t.zellige)}
<linearGradient id="edges"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".2" stop-color="#fff"/><stop offset=".8" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<mask id="band-fade"><rect width="${W}" height="${h}" fill="url(#edges)"/></mask>`
  return svg(W, h, `<rect width="${W}" height="${h}" rx="${h / 2}" fill="url(#band)" mask="url(#band-fade)"/>`, defs)
}

// ---- WRITE -----------------------------------------------------------------

// Fetched on every build, so the hero follows the GitHub profile picture.
const res = await fetch('https://github.com/Zeikrom251.png?size=400')
if (!res.ok) throw new Error(`GitHub avatar: HTTP ${res.status}`)
const avatar = dataUri(res.headers.get('content-type'), Buffer.from(await res.arrayBuffer()))

fs.mkdirSync(new URL('assets/', import.meta.url), { recursive: true })
const out = (name, content) => fs.writeFileSync(new URL(`assets/${name}.svg`, import.meta.url), content)
for (const [suffix, layout] of [['', DESKTOP], ['-mobile', MOBILE]]) {
  out(`hero${suffix}`, hero(THEME, avatar, layout))
  for (const p of PROJECTS) out(`project-${p.slug}${suffix}`, projectCard(p, THEME, layout))
  out(`skills${suffix}`, skills(THEME, layout))
}
for (const b of BUTTONS) out(b.file, button(b, THEME))
out('band', band(THEME))
writeProjectOfTheDay()
console.log('assets/ and README.md written')
