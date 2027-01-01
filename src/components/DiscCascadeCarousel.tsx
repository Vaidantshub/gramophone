"use client"

import * as React from "react"

/**
 * Disc Cascade Carousel — adapted as a heritage vinyl record showcase for
 * New Gramophone House. Each title is a vinyl record on a slanted line that
 * climbs out of the page toward you: the one in the middle is the chosen
 * record, the ones before it shrink away down to the left, the next one looms
 * large and half off the top right. Moving through them, the line slides,
 * every record rolls like a wheel and swings into its new pose a moment behind,
 * and an editorial details block (title, artist, year, format, condition,
 * price) changes over with it alongside an accessible Add to cart action.
 *
 * Built on the Tilt Cascade engine: one number, the position, chased by two
 * springs — a stiff one for the slide and a looser one for depth, turn and
 * roll. Drag, flick, sideways trackpad swipes, arrow keys, the All records menu
 * and the buttons all just move the target. Frames are written straight to the
 * DOM and stop when the springs settle.
 *
 * Centre paper labels are either your image (`src`) or generated here as SVG
 * — seven patterns, a palette, and a short title printed cleanly on the label
 * — so the component needs no assets at all. React is the only import.
 */

export type DiscCredit = {
  /** Small caps on the left, e.g. "Artist". */
  label: string
  /** Right-aligned. An array stacks one per line. */
  value: string | string[]
}

export type DiscReview = {
  /** Who said it, e.g. "The Evening Ledger". */
  source: string
  quote: string
  /** 0–5. Default 5. */
  stars?: number
}

export type DiscPattern = "sunburst" | "rings" | "halftone" | "horizon" | "stripes" | "eclipse" | "mosaic"

export type DiscCascadeItem = {
  /** The record's title: the big serif headline, and the label print unless `label` says otherwise. */
  title: string
  credits?: DiscCredit[]
  reviews?: DiscReview[]
  /** One-line note displayed under the active record disc. */
  note?: string
  /** Numeric price passed to the demo cart callback (display price lives in `credits`). */
  price?: number
  /** Label art. Without one the paper label is generated from `pattern` and `palette`. */
  src?: string
  alt?: string
  /** Generated label pattern. Defaults by position. */
  pattern?: DiscPattern
  /** Generated label colours: background, figure, accent. */
  palette?: [string, string, string]
  /** Text printed inside the centre paper label. Defaults to `title`; "" prints nothing. */
  label?: string
  /** Kept for API compatibility; paper labels always stack cleanly inside the circle. */
  labelStyle?: "arc" | "block"
  /** Print colour on the paper label. Defaults to high-contrast ink against the label background. */
  ink?: string
  /** Fine print reserved for API compatibility (not printed on the black groove area). */
  fine?: string
}

export type DiscNavLink = { label: string; href?: string }

export type DiscCascadeCarouselProps = {
  items: DiscCascadeItem[]
  /** Root height. **Must be a definite length.** */
  height?: string
  /** Diameter of the chosen record, any CSS length. */
  discSize?: string
  /** Step along the line, as a fraction of the disc. */
  spacing?: number
  /** How far each step climbs, as a fraction of the disc. */
  rise?: number
  /** How far each step comes toward you, as a fraction of the disc. */
  depth?: number
  /** Turn of the chosen disc about its vertical axis, degrees. */
  yaw?: number
  /** Extra turn per step along the line, degrees. */
  fan?: number
  /** Lean of every disc, degrees. */
  tilt?: number
  /** Degrees a disc rolls per step travelled. */
  roll?: number
  /** Seconds per idle revolution of the chosen record. 0 stops it. */
  spin?: number
  /** Strength of the soft warm light reflection, 0–1. */
  sheen?: number
  bounce?: number
  duration?: number
  loop?: boolean
  /** Milliseconds between automatic moves. 0 (default) is off. */
  autoplay?: number
  /** Wordmark at the top centre. "" hides it. Also printed small on generated labels. */
  brand?: string
  nav?: DiscNavLink[]
  /** Which nav link is current. */
  navActive?: number
  /** Label of the jump-to menu after the nav. "" hides it. */
  indexLabel?: string
  /** The editorial details block. */
  details?: boolean
  /** Optional press quotes. Default false for the listening room. */
  reviews?: boolean
  /** Prev / counter / next. */
  controls?: boolean
  /** Bottom-left hint. "" hides it. */
  hint?: string
  /** A thin brass frame inset from the edge. */
  frame?: boolean
  /** Root background, any CSS colour or gradient. */
  background?: string
  /** Text and hairlines. */
  color?: string
  /** Accent brass colour for rules, frame and controls. */
  accent?: string
  /** Headline and quotes. */
  serif?: string
  /** Nav, details and controls. */
  sans?: string
  /** Label print. */
  display?: string
  /** A stylesheet to load for the fonts, e.g. a Google Fonts URL. */
  fontHref?: string | null
  /** Demo callback rendered outside the aria-hidden info block. */
  onAddToCart?: (item: DiscCascadeItem, index: number) => void
  /** Text for the add-to-cart button. */
  addToCartLabel?: string
  /** Optional confirmation text shown briefly after adding. */
  addedId?: string | null
  index?: number
  defaultIndex?: number
  onIndexChange?: (index: number) => void
  /** Clicking (or Enter on) the record that's already chosen. */
  onSelect?: (item: DiscCascadeItem, index: number) => void
  ariaLabel?: string
  className?: string
}

// #region motion
export function wrapIndex(i: number, n: number): number {
  if (n <= 0) return 0
  return ((i % n) + n) % n
}

/** The slide showing at a position. Without looping, a drag past an end still means the end slide. */
export function indexAt(pos: number, n: number, loop: boolean): number {
  if (n <= 0) return 0
  const i = Math.round(pos)
  return loop ? wrapIndex(i, n) : Math.min(Math.max(i, 0), n - 1)
}

/** Signed distance from the position to slide i, in slides. Looping takes the short way round. */
export function offsetOf(i: number, pos: number, n: number, loop: boolean): number {
  const d = i - pos
  return loop && n > 0 ? d - n * Math.round(d / n) : d
}

/** Past either end the line still follows a drag, at a third of the speed. */
export function rubber(pos: number, n: number): number {
  if (pos < 0) return pos / 3
  if (pos > n - 1) return n - 1 + (pos - (n - 1)) / 3
  return pos
}

/** Natural frequency and damping ratios from a framer-style bounce and duration. */
export function springOf(bounce: number, duration: number): { omega: number; slide: number; tilt: number } {
  const b = Math.min(Math.max(bounce, 0), 0.9)
  return { omega: (2 * Math.PI) / Math.max(duration, 0.1), slide: 1 - b / 2, tilt: 1 - b }
}

/** One semi-implicit Euler step, sub-stepped so a long frame can't blow it up. */
export function springStep(x: number, v: number, target: number, omega: number, zeta: number, dt: number): number[] {
  const steps = Math.max(1, Math.ceil(dt / (1 / 240)))
  const h = dt / steps
  for (let k = 0; k < steps; k++) {
    v += (-omega * omega * (x - target) - 2 * zeta * omega * v) * h
    x += v * h
  }
  return [x, v]
}

/** Where a released drag comes to rest: about a fifth of a second of the flick, at most three slides on. */
export function releaseTarget(pos: number, velocity: number, n: number, loop: boolean): number {
  const here = Math.round(pos)
  let t = Math.round(pos + velocity * 0.2)
  t = Math.min(Math.max(t, here - 3), here + 3)
  return loop ? t : Math.min(Math.max(t, 0), n - 1)
}

/** The nearest position showing slide i, from where the target is now. */
export function targetFor(i: number, target: number, n: number, loop: boolean): number {
  if (!loop) return Math.min(Math.max(i, 0), n - 1)
  const here = Math.round(target)
  let d = i - wrapIndex(here, n)
  d -= n * Math.round(d / n)
  return here + d
}

export type PoseConfig = { spacing: number; rise: number; depth: number; yaw: number; fan: number; roll: number }

/**
 * A record's pose. `dx` is its distance from the sliding line, `d` from the
 * trailing spring. Position follows the line; depth, turn and roll follow the
 * trailing spring, which is what makes the records swing. Records coming toward
 * the viewer stop approaching three steps out so perspective can't explode.
 */
export function poseOf(dx: number, d: number, c: PoseConfig) {
  const near = Math.min(d, 2.2)
  return {
    x: dx * c.spacing,
    y: -dx * c.rise,
    z: near * c.depth,
    yaw: c.yaw + d * c.fan,
    roll: d * c.roll,
    zIndex: 100 + Math.round(d * 10),
    opacity: d < -2.5 ? Math.max(0, 1 - (-d - 2.5) / 1.2) : 1,
    hidden: dx < -4 || dx > 2.8,
  }
}
// #endregion

// #region art
/** Small deterministic PRNG, so a label is the same on every render and every server. */
export function rng(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** High-contrast print ink against a hex label background. */
export function inkFor(bg: string): string {
  const m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(bg.trim())
  if (!m) return "#F5EBD8"
  const h = m[1].length === 3 ? m[1].replace(/./g, (c) => c + c) : m[1]
  const lin = (i: number) => {
    const v = parseInt(h.slice(i, i + 2), 16) / 255
    return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)
  }
  const L = 0.2126 * lin(0) + 0.7152 * lin(2) + 0.0722 * lin(4)
  return L > 0.36 ? "#1C1917" : "#F5EBD8"
}

/** Greedy word wrap for the paper label. */
export function wrapLabel(text: string, max: number): string[] {
  const lines: string[] = []
  let cur = ""
  for (const w of text.trim().split(/\s+/)) {
    if (!w) continue
    if (cur && (cur + " " + w).length > max) {
      lines.push(cur)
      cur = w
    } else cur = cur ? cur + " " + w : w
  }
  if (cur) lines.push(cur)
  return lines
}

/** Font size (in the 200-unit label) for `chars` across `room` units, capped at `max`. */
export function fitSize(chars: number, room: number, max: number): number {
  return Math.max(8, Math.min(max, room / (Math.max(chars, 1) * 0.58)))
}

export function textWidth(chars: number, fs: number): number {
  return Math.max(chars, 1) * fs * 0.58
}
// #endregion

const PATTERNS: DiscPattern[] = ["horizon", "mosaic", "eclipse", "sunburst", "halftone", "rings", "stripes"]
const PALETTES: [string, string, string][] = [
  ["#5A1A1A", "#F5EBD8", "#B08D45"],
  ["#F5EBD8", "#5A1A1A", "#B08D45"],
  ["#2D2118", "#E6D3B3", "#B08D45"],
  ["#4A2E1A", "#F5EBD8", "#C8A24A"],
  ["#E8D9BE", "#2B1810", "#8B2626"],
  ["#3B1919", "#E9DBC4", "#B08D45"],
  ["#C9AE74", "#2B1810", "#5A1A1A"],
]

const CSS =
  ".dcc-root{position:relative;overflow:hidden;width:100%;container-type:inline-size;isolation:isolate;" +
  "color:#F5EBD8;--dcc-accent:#B08D45;user-select:none;-webkit-user-select:none;touch-action:pan-y;" +
  "outline:none;-webkit-tap-highlight-color:transparent;--dcc-pad:clamp(16px,3.6cqw,44px)}" +
  ".dcc-root::before{content:\"\";position:absolute;inset:0;z-index:0;pointer-events:none;" +
  "background:repeating-conic-gradient(from -3deg at 50% 62%,rgba(244,228,198,.24) 0deg 8.5deg,rgba(80,54,30,.2) 8.5deg 17deg)}" +
  ".dcc-root::after{content:\"\";position:absolute;inset:0;z-index:0;pointer-events:none;opacity:.32;" +
  "mix-blend-mode:multiply;background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='320' viewBox='0 0 320 320'%3E%3Cfilter id='p'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.78' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0.35'/%3E%3C/filter%3E%3Crect width='320' height='320' filter='url(%23p)' opacity='0.55'/%3E%3Cpath d='M0 112 L94 98 L192 126 L320 104' stroke='%23f5ebd8' stroke-width='0.7' fill='none' opacity='0.38'/%3E%3Cpath d='M42 0 L68 128 L52 248 L74 320' stroke='%233d2815' stroke-width='0.6' fill='none' opacity='0.28'/%3E%3C/svg%3E\")}" +
  ".dcc-root:focus-visible{box-shadow:inset 0 0 0 2px #262938}" +
  ".dcc-root[data-dragging],.dcc-root[data-dragging] .dcc-slide{cursor:grabbing}" +
  ".dcc-frame{position:absolute;inset:calc(var(--dcc-pad) * .45);pointer-events:none;z-index:1;" +
  "border:1px solid rgba(38,41,56,.42)}" +
  ".dcc-stage{position:absolute;left:56%;top:49%;width:var(--dcc-s);aspect-ratio:1/1;z-index:2;" +
  "transform:translate(-50%,-50%);perspective:calc(var(--dcc-s) * 3.2)}" +
  ".dcc-slide{position:absolute;inset:0;margin:0;padding:0;border:0;background:none;color:inherit;font:inherit;" +
  "border-radius:50%;cursor:pointer;will-change:transform;transform-style:preserve-3d;" +
  "-webkit-tap-highlight-color:transparent;outline:none}" +
  ".dcc-tilt{position:absolute;inset:0;transform-style:preserve-3d;transition:transform .6s cubic-bezier(.2,.7,.2,1)}" +
  ".dcc-slide[data-active] .dcc-tilt{transform:translateZ(var(--dcc-lift,0px)) " +
  "rotateX(calc(var(--dcc-py,0) * -10deg)) rotateY(calc(var(--dcc-px,0) * 10deg))}" +
  ".dcc-slide[data-active]:hover{--dcc-lift:calc(var(--dcc-s) * .04)}" +
  ".dcc-shade{position:absolute;inset:0;border-radius:50%;pointer-events:none;" +
  "transform:translate3d(0,7%,-18px) scale(.97);" +
  "background:radial-gradient(circle closest-side,rgba(0,0,0,.38) 0%,rgba(0,0,0,.28) 65%,rgba(0,0,0,.14) 84%,transparent 100%)}" +
  /* Tiny centre spindle hole instead of a wide CD cutout */
  ".dcc-edge,.dcc-disc{position:absolute;inset:0;border-radius:50%;" +
  "-webkit-mask:radial-gradient(circle closest-side,transparent 1.4%,#000 1.8%);" +
  "mask:radial-gradient(circle closest-side,transparent 1.4%,#000 1.8%)}" +
  ".dcc-edge{transform:translateZ(-4px);background:linear-gradient(160deg,#312b26,#12100e 55%,#27211d)}" +
  ".dcc-disc{overflow:hidden;background:#171412;" +
  "box-shadow:inset 0 0 0 1px rgba(245,235,216,.12),inset 0 0 0 3px rgba(0,0,0,.45)}" +
  ".dcc-roll,.dcc-idle{position:absolute;inset:0;border-radius:50%}" +
  ".dcc-roll{transform:rotate(var(--dcc-roll,0deg))}" +
  ".dcc-root[data-spin] .dcc-idle{animation:dcc-spin var(--dcc-spin) linear infinite;animation-play-state:paused}" +
  ".dcc-root[data-spin] .dcc-slide[data-active] .dcc-idle{animation-play-state:running}" +
  ".dcc-root[data-dragging] .dcc-slide .dcc-idle{animation-play-state:paused}" +
  "@keyframes dcc-spin{to{transform:rotate(1turn)}}" +
  /* Fine concentric vinyl grooves + lead-in & dead-wax ring */
  ".dcc-vinyl-grooves{position:absolute;inset:0;border-radius:50%;background:" +
  "radial-gradient(circle closest-side,transparent 0%,transparent 35.8%,rgba(12,10,9,.92) 36.4%,rgba(34,29,25,.55) 37.8%,rgba(14,12,11,.9) 40%,transparent 40.6%)," +
  "repeating-radial-gradient(circle closest-side,#161311 0px,#161311 1.5px,#29231f 2px,#161311 2.7px)}" +
  /* Round paper centre label (~36% diameter) rotating inside the disc */
  ".dcc-label{position:absolute;inset:32%;border-radius:50%;overflow:hidden;background:#5A1A1A;" +
  "box-shadow:0 0 0 1.5px color-mix(in oklab,var(--dcc-accent) 76%,transparent),0 0 0 3px rgba(10,8,7,.75)}" +
  ".dcc-label>img,.dcc-label>svg{position:absolute;inset:0;width:100%;height:100%;max-width:none;display:block;object-fit:cover}" +
  /* One soft warm listening-room light reflection (no rainbow sheen) */
  ".dcc-sheen{position:absolute;inset:0;border-radius:50%;pointer-events:none;opacity:var(--dcc-sheen);" +
  "background:" +
  "linear-gradient(calc(126deg + var(--dcc-px,0) * 18deg)," +
  "transparent 34%,rgba(255,234,196,.16) 45%,rgba(255,244,222,.05) 51%,transparent 62%)," +
  "radial-gradient(circle at 30% 22%,rgba(255,236,204,.16),transparent 42%)}" +
  ".dcc-slide:focus-visible .dcc-disc{box-shadow:inset 0 0 0 3px #2A1210,inset 0 0 0 5px var(--dcc-accent)}" +
  ".dcc-nav{position:absolute;top:calc(var(--dcc-pad) * .95);left:50%;transform:translateX(-50%);z-index:5;" +
  "display:flex;align-items:center;gap:clamp(10px,1.8cqw,22px);font-size:12px;white-space:nowrap;max-width:calc(100% - var(--dcc-pad) * 2);" +
  "background:rgba(244,231,204,.9);border:1px solid rgba(38,41,56,.65);padding:6px 14px;box-shadow:2px 2px 0 rgba(38,41,56,.24)}" +
  ".dcc-brand{font-weight:400;font-size:clamp(14px,1.5cqw,18px);letter-spacing:.05em;text-transform:uppercase;color:#1C120B}" +
  ".dcc-link{position:relative;color:inherit;text-decoration:none;opacity:.75;transition:opacity .2s;padding:4px 0}" +
  ".dcc-link:hover,.dcc-link[aria-current]{opacity:1}" +
  ".dcc-link[aria-current]::after{content:\"\";position:absolute;left:50%;bottom:-5px;width:3px;height:3px;margin-left:-1.5px;" +
  "border-radius:50%;background:var(--dcc-accent)}" +
  ".dcc-menu{position:relative}" +
  ".dcc-menubtn{display:inline-flex;align-items:center;gap:5px;margin:0;padding:4px 0;border:0;background:none;" +
  "color:#9E2E1D;font:inherit;font-size:11px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;cursor:pointer;opacity:.95;transition:opacity .2s}" +
  ".dcc-menubtn:hover,.dcc-menubtn[aria-expanded=true]{opacity:1;color:#1C120B}" +
  ".dcc-menubtn svg{transition:transform .25s}.dcc-menubtn[aria-expanded=true] svg{transform:rotate(180deg)}" +
  ".dcc-list{position:absolute;top:calc(100% + 12px);right:0;min-width:250px;max-height:320px;overflow-y:auto;margin:0;" +
  "padding:6px;list-style:none;border-radius:2px;" +
  "background:#F4E7CC;" +
  "border:1px solid #262938;" +
  "box-shadow:4px 4px 0 rgba(38,41,56,.35);" +
  "animation:dcc-drop .22s cubic-bezier(.2,.7,.2,1) both}" +
  "@keyframes dcc-drop{from{opacity:0;transform:translateY(-6px)}}" +
  ".dcc-opt{display:flex;align-items:baseline;gap:10px;width:100%;margin:0;padding:8px 10px;border:0;border-radius:2px;" +
  "background:none;color:#1C120B;font:inherit;font-size:12px;text-align:left;cursor:pointer}" +
  ".dcc-opt:hover,.dcc-opt:focus-visible{outline:none;background:rgba(158,46,29,.14)}" +
  ".dcc-opt[aria-current] .dcc-optt{color:#9E2E1D;font-weight:700}" +
  ".dcc-optn{font-size:10px;color:#9E2E1D;font-variant-numeric:tabular-nums}" +
  ".dcc-opty{margin-left:auto;font-size:10px;opacity:.65;font-variant-numeric:tabular-nums}" +
  /* Sidebar wraps aria-hidden details and sibling interactive Add to cart button */
  ".dcc-sidebar{position:absolute;top:calc(var(--dcc-pad) * 1.15);left:var(--dcc-pad);z-index:4;width:clamp(198px,23cqw,305px);pointer-events:none;" +
  "background:rgba(244,231,204,.9);border:1px solid rgba(38,41,56,.72);padding:16px 18px;box-shadow:3px 3px 0 rgba(38,41,56,.26)}" +
  ".dcc-head{pointer-events:none}" +
  ".dcc-title{margin:0 0 12px;font-weight:400;font-size:clamp(28px,3.1cqw,42px);line-height:.96;" +
  "letter-spacing:.03em;text-transform:uppercase;text-wrap:balance;color:#B83B26;" +
  "-webkit-text-stroke:1px #F5EBD8;paint-order:stroke fill;" +
  "text-shadow:1.5px 1.5px 0 #F5EBD8,3px 3px 0 #262938,4.5px 4.5px 6px rgba(24,14,8,.28)}" +
  ".dcc-dl{margin:0}" +
  ".dcc-row{display:flex;justify-content:space-between;align-items:baseline;gap:12px;padding:6px 0 7px;" +
  "border-top:1px solid rgba(38,41,56,.28)}" +
  ".dcc-row:last-child{border-bottom:1px solid rgba(38,41,56,.28)}" +
  ".dcc-row dt{font-size:9px;line-height:13px;font-weight:600;letter-spacing:.15em;text-transform:uppercase;color:#9E2E1D;flex-shrink:0}" +
  ".dcc-row dd{margin:0;font-size:12px;line-height:15px;text-align:right;color:#1C120B;font-variant-numeric:tabular-nums}" +
  ".dcc-row dd span{display:block}" +
  ".dcc-action{margin-top:14px;pointer-events:auto}" +
  ".dcc-cartbtn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:42px;padding:10px 20px;" +
  "border:1px solid #262938;background:#9E2E1D;color:#F5EBD8;font:inherit;font-size:11px;font-weight:600;" +
  "letter-spacing:.16em;text-transform:uppercase;cursor:pointer;box-shadow:3px 3px 0 #262938;transition:background .2s}" +
  ".dcc-cartbtn:hover{background:#7E2215}" +
  ".dcc-cartbtn:focus-visible{outline:2px solid #262938;outline-offset:3px}" +
  ".dcc-cartnote{margin:7px 0 0;font-size:10px;line-height:1.4;letter-spacing:.04em;color:#52453A}" +
  ".dcc-in{animation:dcc-in .85s cubic-bezier(.2,.7,.1,1) both;animation-delay:calc(var(--i,0) * 60ms)}" +
  "@keyframes dcc-in{from{opacity:0;transform:translateY(10px)}}" +
  /* One-line record note centred beneath the disc */
  ".dcc-note{position:absolute;bottom:calc(var(--dcc-pad) * .95);left:50%;transform:translateX(-50%);z-index:5;" +
  "width:min(48cqw,460px);text-align:center;pointer-events:none;font-style:italic;" +
  "font-size:clamp(12px,1.2cqw,14px);line-height:1.45;color:#1C120B;" +
  "background:rgba(244,231,204,.88);border:1px solid rgba(38,41,56,.5);padding:6px 14px}" +
  ".dcc-revs{position:absolute;bottom:calc(var(--dcc-pad) * 1.1);left:50%;transform:translateX(-50%);z-index:4;" +
  "display:flex;gap:clamp(24px,7cqw,96px);pointer-events:none}" +
  ".dcc-rev{width:clamp(130px,15cqw,200px);text-align:center}" +
  ".dcc-stars{font-size:8px;letter-spacing:3px;margin-bottom:6px;color:var(--dcc-accent)}" +
  ".dcc-src{font-size:7px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;margin-bottom:4px}" +
  ".dcc-quote{margin:0;font-size:clamp(13px,1.35cqw,17px);line-height:1.15;text-wrap:balance}" +
  ".dcc-ctl{position:absolute;right:var(--dcc-pad);bottom:var(--dcc-pad);z-index:5;display:flex;align-items:center;gap:10px}" +
  ".dcc-btn{display:grid;place-items:center;width:36px;height:36px;margin:0;padding:0;border-radius:999px;" +
  "border:1px solid #262938;background:#F4E7CC;color:#1C120B;cursor:pointer;box-shadow:2px 2px 0 #262938;" +
  "transition:background .2s,opacity .2s,transform .2s}" +
  ".dcc-btn:hover:not(:disabled){background:#E6D3B3}" +
  ".dcc-btn:active:not(:disabled){transform:scale(.92)}" +
  ".dcc-btn:disabled{opacity:.4;cursor:default}" +
  ".dcc-btn:focus-visible,.dcc-menubtn:focus-visible,.dcc-link:focus-visible{outline:2px solid #262938;outline-offset:3px}" +
  ".dcc-count{font-size:11px;letter-spacing:.08em;font-variant-numeric:tabular-nums;min-width:56px;text-align:center;" +
  "color:#1C120B;background:rgba(244,231,204,.88);border:1px solid rgba(38,41,56,.45);padding:4px 8px}" +
  ".dcc-count b{font-weight:700;color:#9E2E1D}" +
  ".dcc-hint{position:absolute;left:var(--dcc-pad);bottom:var(--dcc-pad);z-index:4;font-size:9px;font-weight:600;letter-spacing:.18em;" +
  "text-transform:uppercase;color:#1C120B;background:rgba(244,231,204,.82);padding:0 10px;border:1px solid rgba(38,41,56,.4);pointer-events:none;line-height:32px}" +
  ".dcc-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}" +
  /* Mobile layout: keep every row (including Price) and Add to cart fully visible */
  "@container (max-width:720px){" +
  ".dcc-root{min-height:860px !important;height:auto !important}" +
  ".dcc-link,.dcc-rev+.dcc-rev,.dcc-hint{display:none}" +
  ".dcc-nav{left:var(--dcc-pad);right:var(--dcc-pad);transform:none;justify-content:space-between;max-width:none}" +
  ".dcc-stage{left:50%;top:198px;width:min(58cqw,224px)}" +
  ".dcc-note{top:328px;bottom:auto;left:var(--dcc-pad);right:var(--dcc-pad);width:auto;transform:none;font-size:12px}" +
  ".dcc-sidebar{top:384px;left:var(--dcc-pad);right:var(--dcc-pad);width:auto;padding:14px 16px}" +
  ".dcc-title{font-size:30px;margin-bottom:10px;text-align:center}" +
  ".dcc-row{padding:6px 0}" +
  ".dcc-row dt{font-size:9px}" +
  ".dcc-row dd{font-size:12px}" +
  ".dcc-action{margin-top:14px;display:flex;flex-direction:column;align-items:stretch}" +
  ".dcc-cartbtn{width:100%;min-height:46px}" +
  ".dcc-cartnote{text-align:center}" +
  ".dcc-ctl{left:50%;right:auto;transform:translateX(-50%);bottom:24px}" +
  ".dcc-revs{bottom:76px}" +
  "}" +
  "@media (prefers-reduced-motion:reduce){.dcc-root .dcc-idle{animation:none}.dcc-in,.dcc-list{animation:none}" +
  ".dcc-tilt,.dcc-btn,.dcc-link,.dcc-menubtn svg,.dcc-cartbtn{transition:none}}"

// ---- icons ---------------------------------------------------------------------------
function Arrow({ dir }: { dir: -1 | 1 }) {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ maxWidth: "none" }}>
      <path d={dir < 0 ? "M19 12H5m6-6-6 6 6 6" : "M5 12h14m-6-6 6 6-6 6"} />
    </svg>
  )
}

function Caret() {
  return (
    <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ maxWidth: "none" }}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  )
}

const pad = (n: number) => (n < 10 ? "0" + n : "" + n)
const lines = (v: string | string[]) => (Array.isArray(v) ? v : [v])

// ---- generated centre paper label art ------------------------------------------------
function wedge(a0: number, a1: number, r: number) {
  const p = (a: number) => (100 + r * Math.cos(a)).toFixed(2) + " " + (100 + r * Math.sin(a)).toFixed(2)
  return "M100 100L" + p(a0) + "A" + r + " " + r + " 0 0 1 " + p(a1) + "Z"
}

function Art({ pattern, pal, seed, uid }: { pattern: DiscPattern; pal: [string, string, string]; seed: number; uid: string }) {
  const [bg, fg, ac] = pal
  const r = rng(seed * 9973 + 17)
  const out: React.ReactNode[] = [<rect key="bg" width="200" height="200" fill={bg} />]
  if (pattern === "sunburst") {
    const k = 24
    for (let i = 0; i < k; i += 2) out.push(<path key={"w" + i} d={wedge((i / k) * Math.PI * 2, ((i + 1) / k) * Math.PI * 2, 142)} fill={fg} opacity=".22" />)
    out.push(<circle key="c" cx="100" cy="100" r="78" fill="none" stroke={ac} strokeWidth="2.2" />)
    out.push(<circle key="c2" cx="100" cy="100" r="68" fill="none" stroke={fg} strokeWidth="1.1" opacity=".55" strokeDasharray="3 4" />)
  } else if (pattern === "rings") {
    for (let rr = 96, i = 0; rr > 36; rr -= 10, i++)
      out.push(<circle key={"r" + i} cx="100" cy="100" r={rr} fill="none" stroke={i % 2 ? ac : fg} strokeWidth="1.6" opacity={i % 2 ? ".75" : ".32"} />)
  } else if (pattern === "halftone") {
    const fx = 50 + r() * 100
    const fy = 40 + r() * 50
    for (let y = 14; y < 190; y += 14)
      for (let x = 14 + ((y / 14) % 2) * 7; x < 190; x += 14) {
        const d = Math.hypot(x - fx, y - fy)
        const rad = Math.max(0, 3.6 - d / 42)
        if (rad > 0.6) out.push(<circle key={x + "-" + y} cx={x} cy={y} r={rad.toFixed(2)} fill={ac} opacity=".35" />)
      }
    out.push(<circle key="b" cx="100" cy="100" r="88" fill="none" stroke={ac} strokeWidth="2" />)
  } else if (pattern === "horizon") {
    out.push(
      <linearGradient key="g" id={uid + "sky"} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={bg} />
        <stop offset=".7" stopColor={bg} />
        <stop offset="1" stopColor={ac} stopOpacity=".5" />
      </linearGradient>,
      <rect key="sky" width="200" height="200" fill={"url(#" + uid + "sky)"} />,
      <line key="h1" x1="12" y1="100" x2="188" y2="100" stroke={ac} strokeWidth="1.5" opacity=".7" />,
      <circle key="ring" cx="100" cy="100" r="88" fill="none" stroke={ac} strokeWidth="2" />,
    )
  } else if (pattern === "stripes") {
    out.push(<rect key="band" x="0" y="76" width="200" height="48" fill={ac} opacity=".22" />)
    out.push(<line key="l1" x1="0" y1="76" x2="200" y2="76" stroke={ac} strokeWidth="2" />)
    out.push(<line key="l2" x1="0" y1="124" x2="200" y2="124" stroke={ac} strokeWidth="2" />)
    out.push(<circle key="ring" cx="100" cy="100" r="88" fill="none" stroke={fg} strokeWidth="1.4" opacity=".6" />)
  } else if (pattern === "eclipse") {
    out.push(
      <circle key="halo" cx="100" cy="100" r="86" fill="none" stroke={ac} strokeWidth="2" opacity=".8" />,
      <circle key="inner" cx="100" cy="100" r="72" fill="none" stroke={fg} strokeWidth="1" opacity=".4" strokeDasharray="2 4" />,
      <path key="arc" d="M36 100a64 64 0 0 1 128 0" fill="none" stroke={ac} strokeWidth="1.6" opacity=".65" />,
    )
  } else {
    out.push(
      <rect key="sq" x="34" y="34" width="132" height="132" fill="none" stroke={ac} strokeWidth="1.2" opacity=".45" transform="rotate(45 100 100)" />,
      <circle key="ring" cx="100" cy="100" r="88" fill="none" stroke={ac} strokeWidth="2" />,
      <circle key="ring2" cx="100" cy="100" r="78" fill="none" stroke={fg} strokeWidth="0.9" opacity=".45" />,
    )
  }
  return <>{out}</>
}

// Title & small house mark kept strictly inside the 36% round paper label (skipped over real album photos)
function LabelPrint({ item, mark, ink, halo }: { item: DiscCascadeItem; mark: string; ink: string; halo: string }) {
  if (item.src) {
    return (
      <svg viewBox="0 0 200 200" aria-hidden="true" style={{ maxWidth: "none" }}>
        <circle cx="100" cy="100" r="95" fill="none" stroke="#F5EBD8" strokeWidth="2.4" opacity=".82" />
        <circle cx="100" cy="100" r="10" fill="none" stroke="#F5EBD8" strokeWidth="1.6" opacity=".9" />
      </svg>
    )
  }
  const label = (item.label ?? item.title).toUpperCase()
  const ls = label ? wrapLabel(label, 12).slice(0, 3) : []
  const maxLen = ls.length ? Math.max(...ls.map((l) => l.length)) : 1
  const fs = Math.min(fitSize(maxLen, 128, 19), 50 / Math.max(ls.length, 1))
  const lh = fs * 1.08
  const startY = 58 - ((ls.length - 1) * lh) / 2
  const ring = { stroke: halo, strokeWidth: item.src ? 1.5 : 3.2, strokeLinejoin: "round" as const, paintOrder: "stroke" as const }

  return (
    <svg viewBox="0 0 200 200" aria-hidden="true" style={{ maxWidth: "none" }}>
      <circle cx="100" cy="100" r="94" fill="none" stroke={ink} strokeWidth="1.2" opacity=".45" />
      {ls.length ? (
        <g fill={ink} fontSize={fs.toFixed(1)} fontWeight="600" textAnchor="middle" {...ring}>
          {ls.map((line, idx) => (
            <text
              key={idx}
              x="100"
              y={(startY + idx * lh).toFixed(1)}
              textLength={line.length > 10 ? "128" : undefined}
              lengthAdjust={line.length > 10 ? "spacingAndGlyphs" : undefined}
            >
              {line}
            </text>
          ))}
        </g>
      ) : null}
      {mark ? (
        <text x="100" y="148" fill={ink} fontSize="8.8" fontWeight="600" letterSpacing=".9" textAnchor="middle" opacity=".9" {...ring}>
          {mark.length > 18 ? "NGH · 1930" : mark.toUpperCase()}
        </text>
      ) : null}
      <text x="100" y="164" fill={ink} fontSize="7" letterSpacing="1.4" textAnchor="middle" opacity=".72" {...ring}>
        EST. 1930
      </text>
      {/* Delicate collar right around the tiny centre spindle hole */}
      <circle cx="100" cy="100" r="10" fill="none" stroke={ink} strokeWidth="1.1" opacity=".6" />
    </svg>
  )
}

// ---- component ----------------------------------------------------------------------
export default function DiscCascadeCarousel({
  items,
  height = "clamp(660px, 88svh, 800px)",
  discSize = "clamp(190px, min(50vmin, 36vw), 410px)",
  spacing = 1.02,
  rise = 0.24,
  depth = 0.42,
  yaw = 22,
  fan = -10,
  tilt = -6,
  roll = 100,
  spin = 30,
  sheen = 0.55,
  bounce = 0.1,
  duration = 1.2,
  loop = false,
  autoplay = 0,
  brand = "New Gramophone House",
  nav = [],
  navActive = 0,
  indexLabel = "All records",
  details = true,
  reviews = false,
  controls = true,
  hint = "Drag to browse records",
  frame = true,
  color = "#F5EBD8",
  accent = "#B08D45",
  background = "radial-gradient(circle at 52% 44%, #5A1A1A 0%, #2A1210 78%)",
  serif = '"Playfair Display", Georgia, "Times New Roman", serif',
  sans = '"Lora", Georgia, "Times New Roman", serif',
  display = '"Playfair Display", Georgia, "Times New Roman", serif',
  fontHref = "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400&family=Lora:ital,wght@0,400;0,500;0,600;1,400&display=swap",
  onAddToCart,
  addToCartLabel = "Add to cart",
  addedId = null,
  index,
  defaultIndex = 2,
  onIndexChange,
  onSelect,
  ariaLabel = "Featured records catalogue",
  className = "",
}: DiscCascadeCarouselProps) {
  const n = items.length
  const start = Math.min(Math.max(Math.round(index ?? defaultIndex), 0), Math.max(n - 1, 0))
  const [active, setActive] = React.useState(start)
  const [dragging, setDragging] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)
  const [focused, setFocused] = React.useState(false)
  const [visible, setVisible] = React.useState(true)
  const [menu, setMenu] = React.useState(false)

  const uid = "dcc" + React.useId().replace(/[^a-zA-Z0-9]/g, "")
  const rootRef = React.useRef(null as HTMLDivElement | null)
  const stageRef = React.useRef(null as HTMLDivElement | null)
  const menuRef = React.useRef(null as HTMLDivElement | null)
  const slideRefs = React.useRef([] as (HTMLButtonElement | null)[])

  // Everything the frame loop reads, kept off React state so a frame costs no render.
  const E = React.useRef({
    a: start, va: 0, b: start, vb: 0, target: start,
    raf: 0, last: 0, size: 300, reduced: false,
    drag: null as null | { id: number; x0: number; pos0: number; moved: boolean; samples: { t: number; x: number }[] },
    clickBlock: false, wheel: 0, wheelAt: 0, stepAt: 0,
  }).current
  const cfg = React.useRef({ n, loop, spacing, rise, depth, yaw, fan, tilt, roll, bounce, duration })
  cfg.current = { n, loop, spacing, rise, depth, yaw, fan, tilt, roll, bounce, duration }
  const cb = React.useRef({ onIndexChange, active })
  cb.current = { onIndexChange, active }

  const styleFor = (i: number, a: number, b: number) => {
    const c = cfg.current
    const p = poseOf(offsetOf(i, a, c.n, c.loop), offsetOf(i, b, c.n, c.loop), c)
    return {
      transform:
        "translate3d(calc(" + p.x.toFixed(4) + " * var(--dcc-s)), calc(" + p.y.toFixed(4) + " * var(--dcc-s)), calc(" +
        p.z.toFixed(4) + " * var(--dcc-s))) rotateZ(" + c.tilt + "deg) rotateY(" + p.yaw.toFixed(3) + "deg) rotateX(8deg)",
      roll: p.roll.toFixed(2) + "deg",
      glint: (p.yaw * 2 + p.x * 24).toFixed(1) + "deg",
      zIndex: p.zIndex,
      opacity: p.opacity,
      hidden: p.hidden || p.opacity <= 0,
    }
  }

  const paint = () => {
    for (let i = 0; i < slideRefs.current.length; i++) {
      const el = slideRefs.current[i]
      if (!el) continue
      const t = styleFor(i, E.a, E.b)
      el.style.transform = t.transform
      el.style.zIndex = "" + t.zIndex
      el.style.opacity = t.opacity < 1 ? t.opacity.toFixed(3) : ""
      el.style.visibility = t.hidden ? "hidden" : ""
      el.style.setProperty("--dcc-roll", t.roll)
      el.style.setProperty("--dcc-glint", t.glint)
    }
  }

  const frame_ = (now: number) => {
    const dt = Math.min((now - (E.last || now)) / 1000, 1 / 20)
    E.last = now
    const c = cfg.current
    const s = springOf(c.bounce, c.duration)
    if (E.reduced && !E.drag) {
      E.a = E.b = E.target
      E.va = E.vb = 0
    } else {
      // While dragging the line is under the finger and only the swing chases it.
      if (!E.drag) [E.a, E.va] = springStep(E.a, E.va, E.target, s.omega, s.slide, dt)
      ;[E.b, E.vb] = springStep(E.b, E.vb, E.a, s.omega * 1.05, s.tilt, dt)
    }
    paint()
    const settled =
      !E.drag && Math.abs(E.a - E.target) < 1e-3 && Math.abs(E.va) < 1e-2 && Math.abs(E.b - E.a) < 1e-3 && Math.abs(E.vb) < 1e-2
    if (settled) {
      E.a = E.b = E.target
      E.va = E.vb = 0
      paint()
      E.raf = 0
      E.last = 0
      return
    }
    E.raf = requestAnimationFrame(frame_)
  }

  const kick = () => {
    if (!E.raf) E.raf = requestAnimationFrame(frame_)
  }

  const setTarget = (t: number) => {
    const c = cfg.current
    if (!c.n) return
    E.target = c.loop ? t : Math.min(Math.max(t, 0), c.n - 1)
    const i = indexAt(E.target, c.n, c.loop)
    if (i !== cb.current.active) {
      setActive(i)
      cb.current.onIndexChange?.(i)
    }
    kick()
  }

  const goTo = (i: number) => setTarget(targetFor(i, E.target, cfg.current.n, cfg.current.loop))
  const step = (by: number) => setTarget(Math.round(E.target) + by)

  // controlled index
  React.useEffect(() => {
    if (index == null || !n) return
    if (wrapIndex(Math.round(E.target), n) !== wrapIndex(index, n)) goTo(wrapIndex(index, n))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, n])

  // a shorter list mustn't leave the position past its end
  React.useEffect(() => {
    if (n && !loop && E.target > n - 1) setTarget(n - 1)
    paint()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [n, loop, spacing, rise, depth, yaw, fan, tilt, roll])

  // reduced motion
  React.useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    const on = () => {
      E.reduced = mq.matches
    }
    on()
    mq.addEventListener("change", on)
    return () => mq.removeEventListener("change", on)
  }, [E])

  // the disc size in px, for turning drag distance into slides
  React.useEffect(() => {
    const el = stageRef.current
    if (!el) return
    const measure = () => {
      E.size = el.offsetWidth || 300
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [E])

  React.useEffect(() => () => cancelAnimationFrame(E.raf), [E])

  // fonts arrive by <link>, and only when asked for
  React.useEffect(() => {
    if (!fontHref) return
    const exists = Array.from(document.querySelectorAll("link[rel=stylesheet]")).some(
      (l) => (l as HTMLLinkElement).href === fontHref,
    )
    if (exists) return
    const link = document.createElement("link")
    link.rel = "stylesheet"
    link.href = fontHref
    link.setAttribute("data-disc-cascade-font", "")
    document.head.appendChild(link)
  }, [fontHref])

  // Horizontal trackpad swipes step through; vertical wheel is left to the page.
  React.useEffect(() => {
    const el = rootRef.current
    if (!el) return
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return
      e.preventDefault()
      const now = performance.now()
      if (now - E.wheelAt > 160) E.wheel = 0
      E.wheelAt = now
      E.wheel += e.deltaX
      if (Math.abs(E.wheel) > 50 && now - E.stepAt > 320) {
        setStopped(true)
        step(Math.sign(E.wheel))
        E.wheel = 0
        E.stepAt = now
      }
    }
    el.addEventListener("wheel", onWheel, { passive: false })
    return () => el.removeEventListener("wheel", onWheel)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [E])

  // the All records menu closes on an outside press
  React.useEffect(() => {
    if (!menu) return
    const onDown = (e: PointerEvent) => {
      if (!menuRef.current?.contains(e.target as Node)) setMenu(false)
    }
    document.addEventListener("pointerdown", onDown)
    return () => document.removeEventListener("pointerdown", onDown)
  }, [menu])

  // autoplay pauses off-screen and in a hidden tab
  React.useEffect(() => {
    const el = rootRef.current
    if (!el || !autoplay) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting && !document.hidden))
    io.observe(el)
    const onVis = () => setVisible(!document.hidden)
    document.addEventListener("visibilitychange", onVis)
    return () => {
      io.disconnect()
      document.removeEventListener("visibilitychange", onVis)
    }
  }, [autoplay])

  const playing = autoplay > 0 && n > 1 && !stopped && !focused && !dragging && !menu && visible
  React.useEffect(() => {
    if (!playing || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const t = window.setTimeout(() => {
      const c = cfg.current
      if (!c.loop && Math.round(E.target) >= c.n - 1) goTo(0)
      else step(1)
    }, autoplay)
    return () => window.clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing, active, autoplay])

  // ---- pointer ------------------------------------------------------------------------
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0 || !n) return
    if ((e.target as Element).closest("[data-dcc-ui]")) return
    E.drag = { id: e.pointerId, x0: e.clientX, pos0: E.a, moved: false, samples: [{ t: e.timeStamp, x: e.clientX }] }
  }
  const onPointerMove = (e: React.PointerEvent) => {
    // The light reflection and the chosen record's lean follow a mouse, never a finger.
    if (e.pointerType === "mouse" && !E.drag?.moved) {
      const st = stageRef.current?.getBoundingClientRect()
      const root = rootRef.current
      if (st && root) {
        const cx = Math.max(-1, Math.min(1, (e.clientX - (st.left + st.width / 2)) / st.width))
        const cy = Math.max(-1, Math.min(1, (e.clientY - (st.top + st.height / 2)) / st.height))
        root.style.setProperty("--dcc-px", cx.toFixed(3))
        root.style.setProperty("--dcc-py", cy.toFixed(3))
      }
    }
    const d = E.drag
    if (!d || d.id !== e.pointerId) return
    const dx = e.clientX - d.x0
    if (!d.moved) {
      if (Math.abs(dx) < 6) return
      d.moved = true
      d.x0 = e.clientX
      d.pos0 = E.a
      E.va = 0
      rootRef.current?.setPointerCapture(e.pointerId)
      setDragging(true)
      setStopped(true)
    }
    const c = cfg.current
    const raw = d.pos0 - (e.clientX - d.x0) / (E.size * c.spacing)
    E.a = c.loop ? raw : rubber(raw, c.n)
    d.samples.push({ t: e.timeStamp, x: e.clientX })
    if (d.samples.length > 6) d.samples.shift()
    const i = indexAt(E.a, c.n, c.loop)
    if (i !== cb.current.active) {
      setActive(i)
      cb.current.onIndexChange?.(i)
    }
    kick()
  }
  const onPointerUp = (e: React.PointerEvent) => {
    const d = E.drag
    if (!d || d.id !== e.pointerId) return
    E.drag = null
    if (!d.moved) return
    setDragging(false)
    E.clickBlock = true
    window.setTimeout(() => {
      E.clickBlock = false
    }, 0)
    const first = d.samples[0]
    const last = d.samples[d.samples.length - 1]
    const ms = Math.max(last.t - first.t, 1)
    // px per ms → slides per second, against the drag direction
    const v = e.type === "pointercancel" ? 0 : (-(last.x - first.x) / ms / (E.size * cfg.current.spacing)) * 1000
    E.va = v
    setTarget(releaseTarget(E.a, v, cfg.current.n, cfg.current.loop))
  }
  const onPointerLeave = () => {
    rootRef.current?.style.setProperty("--dcc-px", "0")
    rootRef.current?.style.setProperty("--dcc-py", "0")
  }

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape" && menu) {
      setMenu(false)
      return
    }
    if ((e.target as Element).closest("[data-dcc-menu]")) return
    let handled = true
    if (e.key === "ArrowRight" || e.key === "ArrowDown") step(1)
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") step(-1)
    else if (e.key === "Home") goTo(0)
    else if (e.key === "End") goTo(n - 1)
    else handled = false
    if (handled) {
      e.preventDefault()
      setStopped(true)
    }
  }

  const onSlideClick = (i: number) => {
    if (E.clickBlock) return
    setStopped(true)
    if (i === active) onSelect?.(items[i], i)
    else goTo(i)
  }

  const atStart = !loop && active <= 0
  const atEnd = !loop && active >= n - 1
  const current = items[active]
  const quotes = (current?.reviews ?? []).slice(0, 2)
  const year = current?.credits?.find((c) => /year/i.test(c.label))
  const isAdded = addedId != null && addedId === current?.title

  return (
    <div
      ref={rootRef}
      className={"dcc-root " + className}
      style={
        {
          height,
          background,
          color,
          fontFamily: sans,
          ["--dcc-accent" as string]: accent,
          ["--dcc-s" as string]: discSize,
          ["--dcc-sheen" as string]: "" + sheen,
          ["--dcc-spin" as string]: spin + "s",
        } as React.CSSProperties
      }
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      tabIndex={0}
      data-dragging={dragging ? "" : undefined}
      data-spin={spin > 0 ? "" : undefined}
      onKeyDown={onKeyDown}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onPointerLeave={onPointerLeave}
      onFocus={() => setFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocused(false)
      }}
    >
      <style>{CSS}</style>
      {frame ? <div className="dcc-frame" aria-hidden="true" /> : null}

      {brand || nav.length || (indexLabel && n > 1) ? (
        <nav className="dcc-nav" data-dcc-ui="" aria-label="Record catalogue">
          {brand ? <span className="dcc-brand" style={{ fontFamily: serif }}>{brand}</span> : null}
          {nav.map((l, k) =>
            l.href ? (
              <a key={k} className="dcc-link" href={l.href} aria-current={k === navActive ? "page" : undefined}>
                {l.label}
              </a>
            ) : (
              <span key={k} className="dcc-link" aria-current={k === navActive ? "true" : undefined}>
                {l.label}
              </span>
            ),
          )}
          {indexLabel && n > 1 ? (
            <div className="dcc-menu" ref={menuRef} data-dcc-menu="">
              <button
                type="button"
                className="dcc-menubtn"
                aria-haspopup="true"
                aria-expanded={menu}
                aria-controls={uid + "list"}
                onClick={() => setMenu((m) => !m)}
              >
                {indexLabel} <Caret />
              </button>
              {menu ? (
                <ul className="dcc-list" id={uid + "list"} style={{ fontFamily: sans }}>
                  {items.map((it, k) => {
                    const y = it.credits?.find((c) => /year/i.test(c.label))
                    return (
                      <li key={k}>
                        <button
                          type="button"
                          className="dcc-opt"
                          aria-current={k === active ? "true" : undefined}
                          onClick={() => {
                            setStopped(true)
                            setMenu(false)
                            goTo(k)
                          }}
                        >
                          <span className="dcc-optn">{pad(k + 1)}</span>
                          <span className="dcc-optt">{it.title}</span>
                          {y ? <span className="dcc-opty">{lines(y.value)[0]}</span> : null}
                        </button>
                      </li>
                    )
                  })}
                </ul>
              ) : null}
            </div>
          ) : null}
        </nav>
      ) : null}

      {current && (details || onAddToCart) ? (
        <div className="dcc-sidebar">
          {details ? (
            <div className="dcc-head" key={"h" + active} aria-hidden="true">
              <h2 className="dcc-title dcc-in" style={{ fontFamily: serif }}>
                {current.title}
              </h2>
              {current.credits?.length ? (
                <dl className="dcc-dl">
                  {current.credits.map((c, k) => (
                    <div className="dcc-row dcc-in" key={k} style={{ ["--i" as string]: k + 1 } as React.CSSProperties}>
                      <dt>{c.label}</dt>
                      <dd>
                        {lines(c.value).map((v, j) => (
                          <span key={j}>{v}</span>
                        ))}
                      </dd>
                    </div>
                  ))}
                </dl>
              ) : null}
            </div>
          ) : null}

          {/* Outside the aria-hidden info block so clicks and keyboard focus work */}
          {onAddToCart ? (
            <div className="dcc-action" data-dcc-ui="">
              <button
                type="button"
                className="dcc-cartbtn"
                onClick={() => {
                  setStopped(true)
                  onAddToCart(current, active)
                }}
              >
                {isAdded ? "Added to bag" : addToCartLabel}
              </button>
              <p className="dcc-cartnote">Demo only — no real payment</p>
            </div>
          ) : null}
        </div>
      ) : null}

      <div ref={stageRef} className="dcc-stage">
        {items.map((item, i) => {
          const t = styleFor(i, E.a, E.b)
          const isActive = i === active
          const pal = item.palette ?? PALETTES[i % PALETTES.length]
          const ink = item.ink ?? (item.src ? "#F5EBD8" : inkFor(pal[0]))
          const id = uid + "d" + i
          return (
            <button
              key={i}
              ref={(el) => {
                slideRefs.current[i] = el
              }}
              type="button"
              className="dcc-slide"
              data-active={isActive ? "" : undefined}
              tabIndex={isActive ? 0 : -1}
              aria-roledescription="record"
              aria-label={i + 1 + " of " + n + ": " + item.title}
              aria-current={isActive ? "true" : undefined}
              onClick={() => onSlideClick(i)}
              style={
                {
                  transform: t.transform,
                  zIndex: t.zIndex,
                  opacity: t.opacity < 1 ? t.opacity : undefined,
                  visibility: t.hidden ? "hidden" : undefined,
                  ["--dcc-roll" as string]: t.roll,
                  ["--dcc-glint" as string]: t.glint,
                } as React.CSSProperties
              }
            >
              <span className="dcc-tilt">
                <span className="dcc-shade" />
                <span className="dcc-edge" />
                <span className="dcc-disc">
                  <span className="dcc-roll">
                    <span className="dcc-idle" style={{ fontFamily: display }}>
                      <span className="dcc-vinyl-grooves" aria-hidden="true" />
                      {/* Round paper centre label (~36% of disc), rotating with the grooves */}
                      <span className="dcc-label">
                        {item.src ? (
                          <img
                            src={item.src}
                            alt={item.alt ?? item.title}
                            draggable={false}
                            loading={Math.abs(i - start) > 3 ? "lazy" : undefined}
                            decoding="async"
                            width={300}
                            height={300}
                            style={{ maxWidth: "none" }}
                          />
                        ) : (
                          <svg viewBox="0 0 200 200" role="img" aria-label={item.alt ?? item.title} style={{ maxWidth: "none" }}>
                            <Art pattern={item.pattern ?? PATTERNS[i % PATTERNS.length]} pal={pal} seed={i + 1} uid={id} />
                          </svg>
                        )}
                        <LabelPrint item={item} mark={brand} ink={ink} halo={item.src ? "rgba(28,25,23,.55)" : pal[0]} />
                      </span>
                    </span>
                  </span>
                  <span className="dcc-sheen" aria-hidden="true" />
                </span>
              </span>
            </button>
          )
        })}
      </div>

      {current?.note ? (
        <p className="dcc-note dcc-in" key={"n" + active}>
          {current.note}
        </p>
      ) : null}

      {reviews && quotes.length ? (
        <div className="dcc-revs" key={"r" + active} aria-hidden="true">
          {quotes.map((q, k) => {
            const stars = Math.max(0, Math.min(5, Math.round(q.stars ?? 5)))
            return (
              <figure className="dcc-rev dcc-in" key={k} style={{ margin: 0, ["--i" as string]: k + 3 } as React.CSSProperties}>
                <div className="dcc-stars">{"★".repeat(stars) + "☆".repeat(5 - stars)}</div>
                <figcaption className="dcc-src">{q.source}</figcaption>
                <blockquote className="dcc-quote" style={{ fontFamily: serif }}>
                  {"“" + q.quote + "”"}
                </blockquote>
              </figure>
            )
          })}
        </div>
      ) : null}

      {hint ? <div className="dcc-hint" aria-hidden="true">{hint}</div> : null}

      {controls && n > 1 ? (
        <div className="dcc-ctl" data-dcc-ui="">
          <button type="button" className="dcc-btn" aria-label="Previous record" disabled={atStart} onClick={() => { setStopped(true); step(-1) }}>
            <Arrow dir={-1} />
          </button>
          <span className="dcc-count" aria-hidden="true">
            <b>{pad(active + 1)}</b> / {pad(n)}
          </span>
          <button type="button" className="dcc-btn" aria-label="Next record" disabled={atEnd} onClick={() => { setStopped(true); step(1) }}>
            <Arrow dir={1} />
          </button>
        </div>
      ) : null}

      <div className="dcc-sr" aria-live="polite" aria-atomic="true">
        {current
          ? "Record " + (active + 1) + " of " + n + ": " + current.title + (year ? ", " + lines(year.value)[0] : "")
          : ""}
      </div>
    </div>
  )
}
