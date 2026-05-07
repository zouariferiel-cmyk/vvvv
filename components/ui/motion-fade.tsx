"use client"

import { motion, type Variants, useInView, useMotionValue, useTransform, animate } from "framer-motion"
import { useRef, useEffect, useState } from "react"
import { cn } from "@/lib/utils"

// ============================================
// CORE ANIMATION SECTION
// ============================================

interface AnimatedSectionProps {
  children: React.ReactNode
  className?: string
  delay?: number
  direction?: "up" | "down" | "left" | "right" | "none"
  duration?: number
  once?: boolean
}

const directionVariants: Record<string, Variants> = {
  up: {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  },
  down: {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0 },
  },
  left: {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 },
  },
  right: {
    hidden: { opacity: 0, x: 20 },
    visible: { opacity: 1, x: 0 },
  },
  none: {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  },
}

export function AnimatedSection({
  children,
  className,
  delay = 0,
  direction = "up",
  duration = 0.4,
  once = true,
}: AnimatedSectionProps) {
  const ref = useRef<HTMLDivElement>(null)
  const variants = directionVariants[direction]

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: "-50px" }}
      variants={variants}
      transition={{ duration, delay, ease: [0.25, 0.1, 0.25, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

// ============================================
// BLUR FADE - Aceternity Style
// ============================================

interface BlurFadeProps {
  children: React.ReactNode
  className?: string
  delay?: number
  duration?: number
  yOffset?: number
  blur?: string
  once?: boolean
}

export function BlurFade({
  children,
  className,
  delay = 0,
  duration = 0.4,
  yOffset = 8,
  blur = "6px",
  once = true,
}: BlurFadeProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once, margin: "-50px" })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: yOffset, filter: `blur(${blur})` }}
      animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : { opacity: 0, y: yOffset, filter: `blur(${blur})` }}
      transition={{
        duration,
        delay,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

// ============================================
// BLUR FADE TEXT - Word by Word Animation
// ============================================

interface BlurFadeTextProps {
  text: string
  className?: string
  delay?: number
  characterDelay?: number
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "span"
}

export function BlurFadeText({
  text,
  className,
  delay = 0,
  characterDelay = 0.03,
  as: Component = "p",
}: BlurFadeTextProps) {
  const words = text.split(" ")

  return (
    <Component className={cn("flex flex-wrap", className)}>
      {words.map((word, index) => (
        <BlurFade
          key={`${word}-${index}`}
          delay={delay + index * characterDelay}
          className="mr-1"
        >
          {word}
        </BlurFade>
      ))}
    </Component>
  )
}

// ============================================
// SCALE ON HOVER
// ============================================

interface ScaleOnHoverProps {
  children: React.ReactNode
  className?: string
  scale?: number
}

export function ScaleOnHover({ children, className, scale = 1.02 }: ScaleOnHoverProps) {
  return (
    <motion.div
      whileHover={{ scale }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

// ============================================
// SLIDE IN
// ============================================

interface SlideInProps {
  children: React.ReactNode
  className?: string
  direction?: "left" | "right" | "up" | "down"
  delay?: number
  duration?: number
  once?: boolean
}

export function SlideIn({
  children,
  className,
  direction = "up",
  delay = 0,
  duration = 0.5,
  once = true,
}: SlideInProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once, margin: "-50px" })

  const directionOffset = {
    left: { x: -40, y: 0 },
    right: { x: 40, y: 0 },
    up: { x: 0, y: 40 },
    down: { x: 0, y: -40 },
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, ...directionOffset[direction] }}
      animate={isInView ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, ...directionOffset[direction] }}
      transition={{ duration, delay, ease: [0.25, 0.1, 0.25, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

// ============================================
// COUNT UP - Animated Number
// ============================================

interface CountUpProps {
  end: number
  start?: number
  duration?: number
  delay?: number
  decimals?: number
  prefix?: string
  suffix?: string
  className?: string
}

export function CountUp({
  end,
  start = 0,
  duration = 1.5,
  delay = 0,
  decimals = 0,
  prefix = "",
  suffix = "",
  className,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })
  const count = useMotionValue(start)
  const rounded = useTransform(count, (latest) =>
    decimals > 0 ? latest.toFixed(decimals) : Math.round(latest)
  )
  const [displayValue, setDisplayValue] = useState(start)

  useEffect(() => {
    if (isInView) {
      const timeout = setTimeout(() => {
        const controls = animate(count, end, {
          duration,
          ease: [0.25, 0.1, 0.25, 1],
          onUpdate: (latest) => {
            setDisplayValue(decimals > 0 ? parseFloat(latest.toFixed(decimals)) : Math.round(latest))
          },
        })
        return () => controls.stop()
      }, delay * 1000)
      return () => clearTimeout(timeout)
    }
  }, [isInView, end, duration, delay, count, decimals])

  return (
    <span ref={ref} className={className}>
      {prefix}{displayValue}{suffix}
    </span>
  )
}

// ============================================
// ANIMATED CARD
// ============================================

interface AnimatedCardProps {
  children: React.ReactNode
  className?: string
  delay?: number
  index?: number
}

export function AnimatedCard({ children, className, delay = 0, index }: AnimatedCardProps) {
  const d = index !== undefined ? delay + index * 0.05 : delay
  return (
    <BlurFade delay={d} className={className}>
      <div className="h-full transition-all duration-300 hover:-translate-y-0.5 hover:shadow-premium-lg [&>*]:h-full">
        {children}
      </div>
    </BlurFade>
  )
}

// ============================================
// STAGGER CONTAINER
// ============================================

export function StaggerContainer({
  children,
  className,
  staggerDelay = 0.05,
}: {
  children: React.ReactNode
  className?: string
  staggerDelay?: number
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: staggerDelay } },
      }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  )
}

// ============================================
// FADE IN UP ITEM
// ============================================

export const fadeInUpItem = {
  hidden: { opacity: 0, y: 16, filter: "blur(4px)" },
  visible: { 
    opacity: 1, 
    y: 0, 
    filter: "blur(0px)",
    transition: { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] } 
  },
}

// ============================================
// PAGE TRANSITION
// ============================================

interface PageTransitionProps {
  children: React.ReactNode
  className?: string
}

export function PageTransition({ children, className }: PageTransitionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

// ============================================
// HOVER GLOW CARD
// ============================================

interface HoverGlowCardProps {
  children: React.ReactNode
  className?: string
  glowColor?: string
}

export function HoverGlowCard({ children, className, glowColor = "var(--primary)" }: HoverGlowCardProps) {
  return (
    <motion.div
      className={cn("relative group", className)}
      whileHover={{ scale: 1.01 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
    >
      <div 
        className="absolute -inset-0.5 rounded-lg opacity-0 group-hover:opacity-20 transition-opacity duration-300 blur-md"
        style={{ background: glowColor }}
      />
      <div className="relative">{children}</div>
    </motion.div>
  )
}

// ============================================
// MAGNETIC HOVER
// ============================================

interface MagneticHoverProps {
  children: React.ReactNode
  className?: string
  strength?: number
}

export function MagneticHover({ children, className, strength = 0.3 }: MagneticHoverProps) {
  const ref = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2
    x.set((e.clientX - centerX) * strength)
    y.set((e.clientY - centerY) * strength)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x, y }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

// ============================================
// TEXT SHIMMER
// ============================================

interface TextShimmerProps {
  children: React.ReactNode
  className?: string
}

export function TextShimmer({ children, className }: TextShimmerProps) {
  return (
    <span
      className={cn(
        "inline-block bg-clip-text text-transparent bg-gradient-to-r from-foreground via-foreground/60 to-foreground bg-[length:200%_100%] animate-shimmer",
        className
      )}
    >
      {children}
    </span>
  )
}

// ============================================
// FLOATING ELEMENT
// ============================================

interface FloatingElementProps {
  children: React.ReactNode
  className?: string
  duration?: number
  distance?: number
}

export function FloatingElement({ 
  children, 
  className, 
  duration = 4, 
  distance = 8 
}: FloatingElementProps) {
  return (
    <motion.div
      animate={{
        y: [-distance, distance, -distance],
      }}
      transition={{
        duration,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
