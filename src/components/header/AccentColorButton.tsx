import { AnimatePresence, motion } from 'framer-motion'
import { clsx } from 'clsx'
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { RootPortal } from '@/components/RootPortal'
import {
  accentPresets,
  createAccentFromColor,
  getStoredAccent,
  setAccentColor,
  type AccentPair,
} from '@/utils/accentColor'

function isSameColor(a: string, b: string) {
  return a.toLowerCase() === b.toLowerCase()
}

export function AccentColorButton() {
  const [isOpen, setIsOpen] = useState(false)
  const [current, setCurrent] = useState<AccentPair>(
    () => getStoredAccent() ?? accentPresets[0],
  )
  const [panelPosition, setPanelPosition] = useState<{
    top: number
    left: number
    width: number
  } | null>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const sync = () => {
      const stored = getStoredAccent()
      if (stored) setCurrent(stored)
    }
    window.addEventListener('accent-color-change', sync)
    sync()
    return () => window.removeEventListener('accent-color-change', sync)
  }, [])

  const updatePanelPosition = useCallback(() => {
    const rect = buttonRef.current?.getBoundingClientRect()
    if (!rect) return

    const margin = 16
    const width = Math.min(288, window.innerWidth - margin * 2)
    const centeredLeft = rect.left + rect.width / 2 - width / 2
    const maxLeft = window.innerWidth - width - margin
    const left = Math.max(margin, Math.min(centeredLeft, maxLeft))

    setPanelPosition({
      top: rect.bottom + 8,
      left,
      width,
    })
  }, [])

  useLayoutEffect(() => {
    if (!isOpen) return

    updatePanelPosition()
    window.addEventListener('resize', updatePanelPosition)
    window.addEventListener('scroll', updatePanelPosition, true)

    return () => {
      window.removeEventListener('resize', updatePanelPosition)
      window.removeEventListener('scroll', updatePanelPosition, true)
    }
  }, [isOpen, updatePanelPosition])

  useEffect(() => {
    if (!isOpen) return

    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target as Node
      if (buttonRef.current?.contains(target) || panelRef.current?.contains(target)) {
        return
      }
      setIsOpen(false)
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false)
        buttonRef.current?.focus()
      }
    }

    document.addEventListener('mousedown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen])

  const chooseAccent = (accent: AccentPair) => {
    setCurrent(accent)
    setAccentColor(accent)
  }

  return (
    <>
      <button
        ref={buttonRef}
        className="size-9 rounded-full shadow-lg shadow-zinc-800/5 border border-primary bg-white/50 dark:bg-zinc-800/50 backdrop-blur"
        type="button"
        aria-label="自定义主题色"
        title="自定义主题色"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
      >
        <i className="iconfont icon-pantone"></i>
      </button>

      <RootPortal>
        <AnimatePresence>
          {isOpen && panelPosition && (
            <motion.div
              ref={panelRef}
              role="dialog"
              aria-label="主题色设置"
              className="fixed z-[70] rounded-xl border border-primary bg-primary p-4 shadow-xl"
              style={{
                top: panelPosition.top,
                left: panelPosition.left,
                width: panelPosition.width,
              }}
              initial={{ opacity: 0, y: -8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.96 }}
              transition={{ duration: 0.15 }}
            >
              <div className="mb-3 text-sm font-bold">主题色</div>

              <div className="grid grid-cols-5 gap-3">
                {accentPresets.map((preset, index) => {
                  const selected =
                    isSameColor(preset.light, current.light) &&
                    isSameColor(preset.dark, current.dark)
                  return (
                    <button
                      key={`${preset.light}-${preset.dark}-${index}`}
                      type="button"
                      className={clsx(
                        'relative size-8 rounded-full border border-primary/50 transition-transform hover:scale-110',
                        selected && 'ring-2 ring-accent ring-offset-2 ring-offset-primary',
                      )}
                      style={{
                        background: `linear-gradient(135deg, ${preset.light} 0 50%, ${preset.dark} 50% 100%)`,
                      }}
                      aria-label={`预设主题色 ${index + 1}`}
                      aria-pressed={selected}
                      title={`${preset.light} / ${preset.dark}`}
                      onClick={() => chooseAccent(preset)}
                    />
                  )
                })}
              </div>

              <div className="mt-4 flex items-center justify-between gap-3 border-t border-primary pt-4">
                <label className="flex items-center gap-3 text-sm" htmlFor="accent-color-picker">
                  <input
                    id="accent-color-picker"
                    type="color"
                    className="h-8 w-10 cursor-pointer rounded border border-primary bg-transparent p-0.5"
                    value={current.light.toLowerCase()}
                    onChange={(event) => chooseAccent(createAccentFromColor(event.target.value))}
                  />
                  <span>自定义颜色</span>
                </label>
                <span className="text-xs text-secondary uppercase">{current.light}</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </RootPortal>
    </>
  )
}
