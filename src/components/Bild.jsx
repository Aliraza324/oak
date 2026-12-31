import { motion } from 'motion/react'

const einzeln = ['biergarten', 'damals', 'heute']

export function Bild({ name, alt, className = '', sizes = '100vw', eager = false, pos }) {
  const gross = !einzeln.includes(name)
  return (
    <img
      src={`/images/${name}.webp`}
      srcSet={gross ? `/images/${name}-720.webp 720w, /images/${name}.webp 1600w` : undefined}
      sizes={gross ? sizes : undefined}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      style={pos && { objectPosition: pos }}
      className={`h-full w-full object-cover ${className}`}
    />
  )
}

/** Kachel, die beim Scrollen leicht aufsteigt und scharf wird. */
export function Auf({ children, delay = 0, as = 'div', ...rest }) {
  const Element = motion[as]
  return (
    <Element
      initial={{ opacity: 0, y: 36, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
      {...rest}
    >
      {children}
    </Element>
  )
}
