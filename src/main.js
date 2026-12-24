// ============================================================================
// TuH (@ElectricGoal) — Retro Y2K / Win95 Portfolio Interactive Runtime
// ============================================================================

const STORAGE_KEYS = {
  season: 'tuh_site_season',
  visits: 'tuh_site_visits',
}

// ---------------------------------------------------------------------------
// 1. Retro Toast Helper
// ---------------------------------------------------------------------------
let toastTimer = null

function showToast(message) {
  const toast = document.getElementById('retro-toast')
  const msg = document.getElementById('toast-msg')
  if (!toast || !msg) return
  msg.textContent = message
  toast.classList.remove('hidden')
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toast.classList.add('hidden')
  }, 3200)
}

document.getElementById('toast-close')?.addEventListener('click', () => {
  document.getElementById('retro-toast')?.classList.add('hidden')
})

// ---------------------------------------------------------------------------
// 2. Y2K 8-Bit Pixel 4-Season Particle Engine (Spring / Summer / Fall / Winter)
// ---------------------------------------------------------------------------
const seasonCanvas = document.getElementById('snow-canvas')
const seasonBtns = Array.from(document.querySelectorAll('[data-season-btn]'))
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

const SEASON_LABELS = {
  spring: 'Spring — Y2K Sakura Petals',
  summer: 'Summer — Y2K Sun & Sparkles',
  fall: 'Fall — Y2K Autumn Leaves',
  winter: 'Winter — Y2K Pixel Snowflakes',
  off: 'Seasons paused',
}

// Helper: compile crisp ASCII pixel art into pre-rendered offscreen canvases
function buildPixelSprite(rows, palette, pixelSize = 2) {
  const h = rows.length
  const w = rows[0].length
  const c = document.createElement('canvas')
  c.width = w * pixelSize
  c.height = h * pixelSize
  const ctx = c.getContext('2d')
  ctx.imageSmoothingEnabled = false
  for (let y = 0; y < h; y += 1) {
    const row = rows[y]
    for (let x = 0; x < w; x += 1) {
      const ch = row[x]
      const color = palette[ch]
      if (!color) continue
      ctx.fillStyle = color
      ctx.fillRect(x * pixelSize, y * pixelSize, pixelSize, pixelSize)
    }
  }
  return c
}

// Authentic Y2K pixel-art sprite sets for all 4 seasons
const SEASON_SPRITES = {
  // WINTER: Classic 1999 GeoCities crystal snowflakes (cyan outline + icy core + white sparkle)
  winter: [
    buildPixelSprite(
      [
        '....B....',
        '.B..W..B.',
        '..B.C.B..',
        '...CWC...',
        'BWCWWWCWB',
        '...CWC...',
        '..B.C.B..',
        '.B..W..B.',
        '....B....',
      ],
      { B: '#1f5fa8', C: '#8be0ff', W: '#ffffff' },
      2
    ),
    buildPixelSprite(
      [
        '...C...',
        '.C.W.C.',
        '..CWC..',
        'CWWWWWc',
        '..CWC..',
        '.C.W.C.',
        '...C...',
      ],
      { C: '#6fd3ff', c: '#6fd3ff', W: '#ffffff' },
      2
    ),
    buildPixelSprite(
      [
        '..B..',
        '.CWC.',
        'BWWWB',
        '.CWC.',
        '..B..',
      ],
      { B: '#3b82f6', C: '#9bdcff', W: '#ffffff' },
      2
    ),
    buildPixelSprite(
      [
        '..W..',
        '.CWC.',
        'WWWWW',
        '.CWC.',
        '..W..',
      ],
      { C: '#aee8ff', W: '#ffffff' },
      1.5
    ),
  ],

  // SPRING: Pixel sakura cherry blossom petals & tiny 5-petal flowers
  spring: [
    buildPixelSprite(
      [
        '..PP..',
        '.PLLP.',
        'PLWWLP',
        'PLLLPP',
        '.PPPP.',
        '..DD..',
      ],
      { D: '#e05793', P: '#ff85b8', L: '#ffc2dc', W: '#fff4f9' },
      2
    ),
    buildPixelSprite(
      [
        '.PP.PP.',
        'PLLPPLP',
        'PLWWLLP',
        '.PLLLP.',
        '..PPP..',
      ],
      { P: '#ff7eb3', L: '#ffbfd9', W: '#ffffff' },
      2
    ),
    buildPixelSprite(
      [
        '..PP..',
        '.PWWP.',
        'PPYYPP',
        '.PWWP.',
        '..PP..',
      ],
      { P: '#ff96c5', W: '#ffe4f0', Y: '#ffdf55' },
      2
    ),
    buildPixelSprite(
      [
        '.PP.',
        'PLWP',
        'PPLP',
        '.PP.',
      ],
      { P: '#ff85b8', L: '#ffc9e0', W: '#ffffff' },
      2
    ),
  ],

  // SUMMER: Classic Y2K pixel sunbeams, twinkling 4-point pixel stars & golden fireflies
  summer: [
    buildPixelSprite(
      [
        '....O....',
        '.O..Y..O.',
        '..OYYYO..',
        '.OYWWWY..',
        'OYYWWWYYO',
        '.OYWWWY..',
        '..OYYYO..',
        '.O..Y..O.',
        '....O....',
      ],
      { O: '#ff9800', Y: '#ffeb3b', W: '#fffde7' },
      2
    ),
    buildPixelSprite(
      [
        '...Y...',
        '...W...',
        '..YWY..',
        'YWWWWWY',
        '..YWY..',
        '...W...',
        '...Y...',
      ],
      { Y: '#ffd54f', W: '#ffffff' },
      2
    ),
    buildPixelSprite(
      [
        '..C..',
        '.CWC.',
        'CWWWC',
        '.CWC.',
        '..C..',
      ],
      { C: '#67e8f9', W: '#ffffff' },
      2
    ),
    buildPixelSprite(
      [
        '.Y.',
        'YWY',
        '.Y.',
      ],
      { Y: '#ffe066', W: '#ffffff' },
      2
    ),
  ],

  // FALL: Pixel autumn maple & oak leaves in fiery reds, oranges, and gold
  fall: [
    buildPixelSprite(
      [
        '...R...',
        '..ROR..',
        'R.OYO.R',
        'ROOYYOR',
        '.ROOOR.',
        '..RSR..',
        '...S...',
      ],
      { R: '#c62828', O: '#ff6d00', Y: '#ffd54f', S: '#5d2906' },
      2
    ),
    buildPixelSprite(
      [
        '..OO..',
        '.OYYO.',
        'OYGGYO',
        'OYYYYO',
        '.OOOO.',
        '..SS..',
      ],
      { O: '#e65100', Y: '#ffab00', G: '#ffe57f', S: '#6d310a' },
      2
    ),
    buildPixelSprite(
      [
        '..R..',
        '.RCR.',
        'RCCCR',
        '.RRR.',
        '..S..',
      ],
      { R: '#b71c1c', C: '#ff5252', S: '#4e2008' },
      2
    ),
    buildPixelSprite(
      [
        '.OO.',
        'OYYO',
        '.OO.',
        '..S.',
      ],
      { O: '#f57c00', Y: '#ffd740', S: '#6d310a' },
      2
    ),
  ],
}

let activeSeason = (() => {
  if (reducedMotion) return 'off'
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.season)
    if (saved && (saved === 'off' || SEASON_SPRITES[saved])) return saved
    return 'winter'
  } catch {
    return 'winter'
  }
})()

let seasonRaf = null
let particles = []
let tick = 0

function createParticle(season, canvasWidth, canvasHeight, randomY = false) {
  const sprites = SEASON_SPRITES[season] || SEASON_SPRITES.winter
  const sprite = sprites[Math.floor(Math.random() * sprites.length)]
  const depth = 0.65 + Math.random() * 0.65

  let vy = (0.55 + Math.random() * 0.95) * depth
  let vx = (Math.random() - 0.5) * 0.5
  let swayAmp = 0.35 + Math.random() * 0.75
  let swayFreq = 0.014 + Math.random() * 0.02

  if (season === 'spring') {
    vy = (0.5 + Math.random() * 0.75) * depth
    vx = 0.35 + Math.random() * 0.55 // gentle spring breeze
    swayAmp = 0.85 + Math.random() * 0.8
  } else if (season === 'summer') {
    vy = -(0.2 + Math.random() * 0.55) * depth // warm sparkles float gently upward
    vx = (Math.random() - 0.5) * 0.45
    swayAmp = 0.5 + Math.random() * 0.6
  } else if (season === 'fall') {
    vy = (0.65 + Math.random() * 0.9) * depth
    vx = 0.25 + Math.random() * 0.65
    swayAmp = 1.1 + Math.random() * 0.9
    swayFreq = 0.018 + Math.random() * 0.022
  } else if (season === 'winter') {
    vy = (0.5 + Math.random() * 0.95) * depth
    vx = (Math.random() - 0.5) * 0.35
    swayAmp = 0.45 + Math.random() * 0.55
  }

  return {
    x: Math.random() * canvasWidth,
    y: randomY ? Math.random() * canvasHeight : vy >= 0 ? -24 : canvasHeight + 24,
    vx,
    vy,
    swayAmp,
    swayFreq,
    phase: Math.random() * Math.PI * 2,
    sprite,
    scale: depth < 0.85 ? 0.75 : depth > 1.15 ? 1.15 : 1,
    alpha: 0.65 + Math.random() * 0.35,
    twinkleOffset: Math.floor(Math.random() * 60),
    rotSpeed: (Math.random() - 0.5) * 0.04,
    rot: Math.random() * Math.PI * 2,
  }
}

function initSeasons() {
  if (!seasonCanvas) return
  const ctx = seasonCanvas.getContext('2d')
  if (!ctx) return

  function populate() {
    if (activeSeason === 'off') {
      particles = []
      return
    }
    const baseCount = Math.min(54, Math.max(22, Math.floor(window.innerWidth / 28)))
    particles = Array.from({ length: baseCount }, () =>
      createParticle(activeSeason, seasonCanvas.width, seasonCanvas.height, true)
    )
  }

  function resize() {
    seasonCanvas.width = window.innerWidth
    seasonCanvas.height = window.innerHeight
    ctx.imageSmoothingEnabled = false
    populate()
  }

  resize()
  window.addEventListener('resize', resize)

  function frame() {
    if (activeSeason === 'off') {
      ctx.clearRect(0, 0, seasonCanvas.width, seasonCanvas.height)
      seasonRaf = null
      return
    }
    tick += 1
    ctx.clearRect(0, 0, seasonCanvas.width, seasonCanvas.height)
    ctx.imageSmoothingEnabled = false

    for (const p of particles) {
      p.y += p.vy
      p.x += p.vx + Math.sin(tick * p.swayFreq + p.phase) * p.swayAmp
      p.rot += p.rotSpeed

      // Wrap smoothly
      if (p.vy >= 0 && p.y > seasonCanvas.height + 24) {
        p.y = -24
        p.x = Math.random() * seasonCanvas.width
      } else if (p.vy < 0 && p.y < -24) {
        p.y = seasonCanvas.height + 24
        p.x = Math.random() * seasonCanvas.width
      }
      if (p.x < -28) p.x = seasonCanvas.width + 24
      if (p.x > seasonCanvas.width + 28) p.x = -24

      // Classic Y2K stepped twinkle for winter crystals & summer sparkles
      let drawAlpha = p.alpha
      if (activeSeason === 'summer') {
        const step = (tick + p.twinkleOffset) % 36
        drawAlpha = step < 18 ? p.alpha : p.alpha * 0.35
      } else if (activeSeason === 'winter') {
        const step = (tick + p.twinkleOffset) % 48
        drawAlpha = step < 40 ? p.alpha : p.alpha * 0.55
      }

      const drawW = Math.round(p.sprite.width * p.scale)
      const drawH = Math.round(p.sprite.height * p.scale)

      ctx.save()
      ctx.globalAlpha = drawAlpha
      ctx.translate(Math.round(p.x), Math.round(p.y))

      // Subtle quantized 90s flip/rock for petals & autumn leaves
      if (activeSeason === 'spring' || activeSeason === 'fall') {
        const quantAngle = Math.round(Math.sin(p.rot) * 4) * 0.14
        ctx.rotate(quantAngle)
      }

      ctx.drawImage(p.sprite, Math.round(-drawW / 2), Math.round(-drawH / 2), drawW, drawH)
      ctx.restore()
    }

    seasonRaf = requestAnimationFrame(frame)
  }

  function syncSeasonUI() {
    seasonBtns.forEach((btn) => {
      const s = btn.getAttribute('data-season-btn')
      const isPressed = s === activeSeason
      btn.setAttribute('aria-pressed', String(isPressed))
    })

    if (activeSeason !== 'off') {
      populate()
      if (!seasonRaf) {
        seasonRaf = requestAnimationFrame(frame)
      }
    } else {
      if (seasonRaf) cancelAnimationFrame(seasonRaf)
      seasonRaf = null
      ctx.clearRect(0, 0, seasonCanvas.width, seasonCanvas.height)
    }
  }

  window.__setSeason = (nextSeason, silent = false) => {
    if (nextSeason !== 'off' && !SEASON_SPRITES[nextSeason]) return
    activeSeason = nextSeason
    try {
      localStorage.setItem(STORAGE_KEYS.season, activeSeason)
    } catch {
      // ignore
    }
    syncSeasonUI()
    if (!silent) {
      showToast(SEASON_LABELS[activeSeason] || `Season: ${activeSeason}`)
    }
  }

  syncSeasonUI()

  seasonBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-season-btn')
      if (!target) return
      const next = activeSeason === target ? 'off' : target
      window.__setSeason(next)
    })
  })
}

initSeasons()

// ---------------------------------------------------------------------------
// 4. Live Retro Clock in Header
// ---------------------------------------------------------------------------
const liveClockEl = document.getElementById('live-clock')
function updateClock() {
  if (!liveClockEl) return
  const now = new Date()
  const hh = String(now.getHours()).padStart(2, '0')
  const mm = String(now.getMinutes()).padStart(2, '0')
  const ss = String(now.getSeconds()).padStart(2, '0')
  liveClockEl.textContent = `[LOCAL ${hh}:${mm}:${ss}]`
}
updateClock()
setInterval(updateClock, 1000)

// ---------------------------------------------------------------------------
// 5. Cheeky :trolling: Button Easter Egg
// ---------------------------------------------------------------------------
const TROLL_QUIPS = [
  '> Claude wrote the plan, Codex wrote the kernel, Gehihi approved the vibes.',
  '> "Works on my RTX 4060 8 GB & Mac mini M4 24 GB" — famous last words that actually worked.',
  '> Zero PyTorch at inference. Zero cloud uploads. Maximum random bullshit.',
  '> 2023-2024 Software/Data -> 2024 HCMUS grad -> AI Engineer breaking prod on purpose :trolling:',
  '> Best viewed in Netscape Navigator 4.7 with 56.6 kbps dial-up energy.',
]
let trollIdx = 0

document.getElementById('troll-btn')?.addEventListener('click', () => {
  const quipEl = document.getElementById('troll-quip')
  if (!quipEl) return
  quipEl.textContent = TROLL_QUIPS[trollIdx % TROLL_QUIPS.length]
  quipEl.classList.remove('hidden')
  trollIdx += 1
})

// ---------------------------------------------------------------------------
// 6. Win95 Window Chrome Controls (Minimize / Focus / Cheeky Close)
// ---------------------------------------------------------------------------
document.querySelectorAll('.win-window').forEach((win) => {
  const body = win.querySelector('.win-body')
  const title = win.querySelector('h2')?.textContent?.trim() || 'Window'
  const minBtn = win.querySelector('[data-win-min]')
  const maxBtn = win.querySelector('[data-win-max]')
  const closeBtn = win.querySelector('[data-win-close]')

  minBtn?.addEventListener('click', () => {
    if (!body) return
    const collapsed = body.classList.toggle('hidden')
    minBtn.textContent = collapsed ? '+' : '─'
    minBtn.title = collapsed ? 'Restore window' : 'Minimize window'
  })

  maxBtn?.addEventListener('click', () => {
    if (body?.classList.contains('hidden')) {
      body.classList.remove('hidden')
      if (minBtn) minBtn.textContent = '─'
    }
    win.scrollIntoView({ behavior: 'smooth', block: 'start' })
  })

  closeBtn?.addEventListener('click', () => {
    showToast(`Nice try — "${title}" cannot be closed. Still shipping :trolling:`)
  })
})

// ---------------------------------------------------------------------------
// 7. One-Click Copy Buttons (Email & Curio Install)
// ---------------------------------------------------------------------------
document.querySelectorAll('[data-copy]').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const text = btn.getAttribute('data-copy') || ''
    const originalLabel = btn.getAttribute('data-copy-label') || btn.textContent
    try {
      await navigator.clipboard.writeText(text)
      btn.textContent = 'Copied!'
      showToast(`Copied to clipboard: ${text.length > 40 ? text.slice(0, 37) + '...' : text}`)
      setTimeout(() => {
        btn.textContent = originalLabel
      }, 1600)
    } catch {
      showToast(`Copy failed — here it is: ${text}`)
    }
  })
})

// ---------------------------------------------------------------------------
// 8. Green LED Visitor Counter
// ---------------------------------------------------------------------------
const counterEl = document.getElementById('visitor-counter')

function renderCounter(val) {
  if (!counterEl) return
  const padded = String(val).padStart(6, '0')
  counterEl.setAttribute('aria-label', `${val} visitors so far`)
  counterEl.innerHTML = padded
    .split('')
    .map(
      (d) =>
        `<span aria-hidden="true" class="text-terminal font-terminal bg-[#001a08] px-[4px] py-[2px] text-[16px] leading-none font-bold">${d}</span>`
    )
    .join('')
}

let visits = 1999
try {
  const stored = Number(localStorage.getItem(STORAGE_KEYS.visits))
  visits = Number.isFinite(stored) && stored >= 1999 ? stored + 1 : 1999
  localStorage.setItem(STORAGE_KEYS.visits, String(visits))
} catch {
  visits = 1999
}
renderCounter(visits)

counterEl?.addEventListener('click', () => {
  visits += 1
  try {
    localStorage.setItem(STORAGE_KEYS.visits, String(visits))
  } catch {
    // ignore
  }
  renderCounter(visits)
  showToast(`Visitor #${visits}! 100% scientifically accurate hit counter.`)
})

// ---------------------------------------------------------------------------
// 9. Interactive Retro Terminal (tuh@ether:~$)
// ---------------------------------------------------------------------------
const termOutput = document.getElementById('term-output')
const termForm = document.getElementById('term-form')
const termInput = document.getElementById('term-input')

const COMMANDS = {
  help: () => [
    'Available commands:',
    '  whoami           - print TuH bio & status',
    '  ls builds        - list shipped builds (flung-8b-engine, curio)',
    '  git log --oss    - list merged open-source PRs',
    '  cat squad.txt    - meet Claude, Codex & Gehihi',
    '  cat sumo.txt     - a note for my childhood friend',
    '  neofetch         - display hardware & career specs',
    '  season <name>    - switch season (spring | summer | fall | winter | off)',
    '  ping contact     - email, GitHub & LinkedIn links',
    '  troll            - dispense certified :trolling: wisdom',
    '  clear            - clear screen',
  ],
  whoami: () => [
    'TuH (@ElectricGoal) — AI Engineer',
    'Bio: Build random bullshit stuffs with Claude, Codex and Gehihi :trolling:',
    'Edu: HCMUS (Class of 2024)',
    'Path: 2023–2024 Software/Data -> 2024–now AI Engineer',
    'Rig:  Mac mini M4 (24 GB) + RTX 4060 (8 GB)',
  ],
  'ls builds': () => [
    'drwxr-xr-x  flung-8b-engine/     Minimal C++/CUDA FLUNG 8B engine (4.46 GB, 232 tok/s on 8 GB RTX 4060)',
    'drwxr-xr-x  curio/               Native macOS on-device semantic photo search (~8 ms search, ~33 img/s on M4)',
  ],
  ls: () => [
    'about.txt   builds/   oss_prs.log   squad.txt   sumo.txt   contact.vcf',
    'Tip: try "ls builds", "cat squad.txt", or "cat sumo.txt"',
  ],
  'git log --oss': () => [
    '* PR #1066  [MERGED] mflux-community/mflux   Add Kandinsky ImageSR 2.0 (4B) & Flash (2B) upscalers (+3615/-2, 43 files)',
    '* PR #997   [MERGED] mflux-community/mflux   feat: add DreamLite (text-to-image and edit) (+4807/-6, 68 tests)',
    '* PR #14066 [MERGED] huggingface/diffusers   Fix DreamLite legacy block type aliases (+99/-3)',
  ],
  'cat squad.txt': () => [
    '=== THE RANDOM BULLSHIT SQUAD ===',
    '[1] Claude  - architecture debates, sharp specs & late-night refactors',
    '[2] Codex   - fast kernel hacking, unit tests & diff wrangling',
    '[3] Gehihi  - chaotic good co-pilot & moral support :trolling:',
  ],
  'cat sumo.txt': () => [
    '♥ Forever love you, Sumo — my childhood friend.',
  ],
  neofetch: () => [
    '   ⚡⚡⚡⚡    tuh@ether',
    '  ⚡⚡      ---------',
    ' ⚡⚡⚡⚡     OS: Windows 95 / macOS Apple Silicon',
    '    ⚡⚡    Role: AI Engineer (@ElectricGoal)',
    '  ⚡⚡⚡     School: HCMUS (2024)',
    '           Path: 2023-2024 SWE/Data -> 2024-now AI',
    '           HW: Mac mini M4 (24 GB) + RTX 4060 (8 GB)',
    '           Stack: C++ / CUDA / Swift / MLX / Python',
    '           Status: Building random bullshit stuffs',
  ],
  'ping contact': () => [
    'PING tuhuynh.atwork@gmail.com: 64 bytes — reply in 0.42 ms',
    'GitHub:   https://github.com/ElectricGoal',
    'LinkedIn: https://www.linkedin.com/in/electricgoal',
    'Email:    tuhuynh.atwork@gmail.com',
  ],
  troll: () => [TROLL_QUIPS[Math.floor(Math.random() * TROLL_QUIPS.length)]],
  date: () => [new Date().toString() + ' (mentally Dec 31, 1999)'],
  'rm -rf /': () => ['ACCESS DENIED: nice try, my 4.46 GB FLUNG engine stays right where it is.'],
}

function appendLine(text, colorClass = 'text-terminal') {
  if (!termOutput) return
  const line = document.createElement('div')
  line.className = `whitespace-pre-wrap break-words ${colorClass}`
  line.textContent = text
  termOutput.appendChild(line)
  termOutput.scrollTop = termOutput.scrollHeight
}

function runCommand(raw) {
  const cmd = raw.trim()
  if (!cmd) return
  appendLine(`tuh@ether:~$ ${cmd}`, 'text-[#ffff55]')

  const normalized = cmd.toLowerCase()
  if (normalized === 'clear' || normalized === 'cls') {
    if (termOutput) termOutput.innerHTML = ''
    return
  }

  if (normalized.startsWith('season ')) {
    const arg = normalized.slice(7).trim()
    if (arg === 'off' || SEASON_SPRITES[arg]) {
      window.__setSeason?.(arg)
      appendLine(`Season set to: ${SEASON_LABELS[arg] || arg}`)
    } else {
      appendLine('Usage: season spring | summer | fall | winter | off', 'text-[#ff7b72]')
    }
    return
  }

  if (normalized.startsWith('sudo ')) {
    appendLine('tuh is not in the sudoers file. This incident will be reported to Gehihi.', 'text-[#ff7b72]')
    return
  }

  const handler = COMMANDS[normalized]
  if (handler) {
    handler().forEach((line) => appendLine(line))
  } else {
    appendLine(`bash: ${cmd}: command not found. Type "help" for available commands.`, 'text-[#ff7b72]')
  }
}

// Initial boot banner
appendLine('ElectricGoal DOS v1.999 — Copyright (C) TuH', 'text-[#8affaa]')
appendLine('Type "help" or click a quick-run button above.', 'text-[#8affaa]')
appendLine('')
runCommand('whoami')

termForm?.addEventListener('submit', (e) => {
  e.preventDefault()
  if (!termInput) return
  runCommand(termInput.value)
  termInput.value = ''
})

document.querySelectorAll('[data-cmd]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const cmd = btn.getAttribute('data-cmd')
    if (cmd) runCommand(cmd)
  })
})
