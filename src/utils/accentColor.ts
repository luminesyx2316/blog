import chroma from 'chroma-js'
import { color as themeColor } from '@/config.json'

export interface AccentPair {
  light: string
  dark: string
}

export const accentPresets: AccentPair[] = themeColor.accent

const STORAGE_KEY = 'gyoza-accent-color'
const STYLE_ID = 'gyoza-accent-color-style'

function isHexColor(value: unknown): value is string {
  return typeof value === 'string' && /^#[0-9a-fA-F]{6}$/.test(value)
}

export function getStoredAccent(): AccentPair | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (isHexColor(parsed?.light) && isHexColor(parsed?.dark)) {
      return { light: parsed.light, dark: parsed.dark }
    }
  } catch {
    // ignore broken / unavailable storage
  }
  return null
}

export function saveAccent(accent: AccentPair) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(accent))
  } catch {
    // ignore unavailable storage
  }
}

export function createAccentFromColor(input: string): AccentPair {
  let color: chroma.Color
  try {
    color = chroma(input)
  } catch {
    color = chroma('#F55555')
  }
  const light = color.hex()
  const [h, s, l] = color.hsl()
  const hue = Number.isNaN(h) ? 0 : h
  const saturation = Number.isNaN(s) ? 0 : Math.min(1, s)
  const darkLightness = Math.min(0.85, Math.max(0.6, l + 0.28))
  const dark = chroma.hsl(hue, saturation, darkLightness).hex()
  return { light, dark }
}

export function getAccentColor(): AccentPair {
  const stored = getStoredAccent()
  if (stored) return stored

  const preset = accentPresets[Math.floor(Math.random() * accentPresets.length)] ??
    accentPresets[0] ?? { light: '#F55555', dark: '#FCCF31' }

  saveAccent(preset)
  return preset
}

function toRgbValue(color: chroma.Color) {
  return color.rgb().join(' ')
}

export function applyAccentColor(accentColor: AccentPair) {
  const rootBgColor = {
    light: chroma.mix('rgb(250,250,250)', accentColor.light, 0.05, 'rgb'),
    dark: chroma.mix('rgb(0,2,18)', accentColor.dark, 0.12, 'rgb'),
  }

  let $style = document.getElementById(STYLE_ID) as HTMLStyleElement | null
  if (!$style) {
    $style = document.createElement('style')
    $style.id = STYLE_ID
    document.head.appendChild($style)
  }

  $style.textContent = `html {
  --color-accent: ${toRgbValue(chroma(accentColor.light))};
  --color-bg-root: ${toRgbValue(rootBgColor.light)};
  --color-bg-primary: ${toRgbValue(chroma(themeColor.bg.primary.light))};
  --color-bg-secondary: ${toRgbValue(chroma(themeColor.bg.secondary.light))};
  --color-text-primary: ${toRgbValue(chroma(themeColor.text.primary.light))};
  --color-text-secondary: ${toRgbValue(chroma(themeColor.text.secondary.light))};
  --color-border-primary: ${toRgbValue(chroma(themeColor.border.primary.light))};
}
[data-theme='dark'] {
  --color-accent: ${toRgbValue(chroma(accentColor.dark))};
  --color-bg-root: ${toRgbValue(rootBgColor.dark)};
  --color-bg-primary: ${toRgbValue(chroma(themeColor.bg.primary.dark))};
  --color-bg-secondary: ${toRgbValue(chroma(themeColor.bg.secondary.dark))};
  --color-text-primary: ${toRgbValue(chroma(themeColor.text.primary.dark))};
  --color-text-secondary: ${toRgbValue(chroma(themeColor.text.secondary.dark))};
  --color-border-primary: ${toRgbValue(chroma(themeColor.border.primary.dark))};
}`
}

export function setAccentColor(accentColor: AccentPair) {
  saveAccent(accentColor)
  applyAccentColor(accentColor)
  window.dispatchEvent(new CustomEvent('accent-color-change', { detail: accentColor }))
}
