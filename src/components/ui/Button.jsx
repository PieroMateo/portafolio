import { motion } from 'motion/react'
import { Link } from 'react-router-dom'

const MotionLink = motion.create(Link)

const VARIANTS = {
  primary: 'bg-accent text-accent-ink hover:bg-accent-hover',
  secondary: 'border border-edge text-paper hover:border-paper hover:bg-paper hover:text-ink',
  ink: 'bg-ink text-paper hover:bg-surface',
}

const BASE =
  'inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium whitespace-nowrap transition-[color,background-color,border-color,opacity] duration-200 active:opacity-80'

// Botón píldora: se renderiza como <Link> (to), <a> (href) o <button>.
export default function Button({ variant = 'primary', to, href, icon: Icon, children, className = '', ...props }) {
  const classes = `${BASE} ${VARIANTS[variant]} ${className}`
  const motionProps = { whileHover: { y: -2 }, whileTap: { scale: 0.97 } }
  const content = (
    <>
      {children}
      {Icon && <Icon size={16} strokeWidth={2} aria-hidden="true" />}
    </>
  )

  if (to) {
    return (
      <MotionLink to={to} className={classes} {...motionProps} {...props}>
        {content}
      </MotionLink>
    )
  }

  if (href) {
    const external = href.startsWith('http')
    return (
      <motion.a
        href={href}
        className={classes}
        {...(external && { target: '_blank', rel: 'noreferrer' })}
        {...motionProps}
        {...props}
      >
        {content}
      </motion.a>
    )
  }

  return (
    <motion.button type="button" className={classes} {...motionProps} {...props}>
      {content}
    </motion.button>
  )
}
