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

/**
 * Blendet in 200 ms ein, kurz bevor die Kachel ins Bild kommt.
 * Der Ausgangszustand ist sichtbar: Ohne Auslöser bleibt nie etwas versteckt.
 */
export function Auf({ children, as = 'div', ...rest }) {
  const Element = motion[as]
  return (
    <Element initial={false} whileInView={{ opacity: [0, 1] }} viewport={{ once: true, margin: '0px 0px 240px 0px' }} transition={{ duration: 0.2 }} {...rest}>
      {children}
    </Element>
  )
}
