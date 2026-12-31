import { motion } from 'motion/react'

const schwung = { duration: 1.1, ease: [0.22, 1, 0.36, 1] }

/** Zwei Klappläden, die über einem Bild auf- und zugehen. */
export function Laeden({ offen, delay = 0, dauer, onFertig }) {
  const t = { ...schwung, ...(dauer && { duration: dauer }), delay }
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex [perspective:900px]">
      {[-1, 1].map((seite) => (
        <motion.div
          key={seite}
          className="laden h-full w-1/2 backface-hidden"
          style={{ originX: seite < 0 ? 0 : 1 }}
          initial={{ rotateY: 0 }}
          animate={{ rotateY: offen ? seite * 100 : 0 }}
          transition={t}
          onAnimationComplete={seite < 0 ? onFertig : undefined}
        />
      ))}
    </div>
  )
}

export function Bild({ name, alt, className = '', sizes = '100vw', eager = false, pos }) {
  const einzeln = name === 'lithografie' || name === 'damals' || name === 'heute'
  return (
    <img
      src={`/images/${name}.webp`}
      srcSet={einzeln ? undefined : `/images/${name}-720.webp 720w, /images/${name}.webp 1600w`}
      sizes={einzeln ? undefined : sizes}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      style={pos && { objectPosition: pos }}
      className={`h-full w-full object-cover ${className}`}
    />
  )
}
