import { useEffect, useState } from 'react'

const hellos = [
  { word: 'Hello',      size: 'text-5xl',  delay: '0s',     opacity: 'bright' },
  { word: 'Hola',       size: 'text-3xl',  delay: '0.3s',   opacity: 'dim' },
  { word: 'Bonjour',    size: 'text-4xl',  delay: '0.6s',   opacity: 'mid' },
  { word: 'Ciao',       size: 'text-2xl',  delay: '0.9s',   opacity: 'dim' },
  { word: 'こんにちは',  size: 'text-3xl',  delay: '0.2s',   opacity: 'mid' },
  { word: '你好',        size: 'text-5xl',  delay: '0.5s',   opacity: 'bright' },
  { word: 'Hallo',      size: 'text-2xl',  delay: '0.8s',   opacity: 'dim' },
  { word: 'Привет',     size: 'text-4xl',  delay: '0.1s',   opacity: 'mid' },
  { word: '안녕하세요',  size: 'text-2xl',  delay: '0.7s',   opacity: 'dim' },
  { word: 'مرحبا',      size: 'text-3xl',  delay: '0.4s',   opacity: 'mid' },
  { word: 'Olá',        size: 'text-4xl',  delay: '1.0s',   opacity: 'dim' },
  { word: 'नमस्ते',     size: 'text-3xl',  delay: '0.35s',  opacity: 'mid' },
]

const colorMap = {
  bright: 'text-white',
  mid:    'text-violet-300',
  dim:    'text-[#333]',
}

export default function SplashScreen({ onBlurStart, onDone }) {
  const [fading, setFading] = useState(false)

  useEffect(() => {
    const t1 = setTimeout(() => { setFading(true); onBlurStart(); }, 1700)
    const t2 = setTimeout(() => { onDone() }, 2400)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [onBlurStart, onDone])

  return (
    <div
      className="splash-fade fixed inset-0 z-[100] bg-black flex items-center justify-center overflow-hidden"
      style={{ opacity: fading ? 0 : 1, filter: fading ? 'blur(8px)' : 'blur(0px)' }}
    >
      {/* Ambient glows */}
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-violet-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-sky-600/8 rounded-full blur-3xl pointer-events-none" />

      <div className="relative flex flex-wrap justify-center items-center gap-x-8 gap-y-4 max-w-2xl px-12 text-center select-none">
        {hellos.map(({ word, size, delay, opacity }) => (
          <span
            key={word}
            className={`splash-word font-semibold tracking-tight ${size} ${colorMap[opacity]}`}
            style={{ animationDelay: delay }}
          >
            {word}
          </span>
        ))}
      </div>
    </div>
  )
}
