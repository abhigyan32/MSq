import Image from 'next/image'
import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

interface HeroStat {
  value: string
  label: string
  accent?: 'orange' | 'blue'
}

interface PageHeroProps {
  badge?: string
  title: ReactNode
  description?: ReactNode
  stats?: HeroStat[]
  className?: string
}

export function PageHero({ badge, title, description, stats = [], className = '' }: PageHeroProps) {
  return (
    <section className={`relative overflow-hidden border-b border-white/10 premium-border ${className}`}>
      <Image
        src="/msquarebg.png"
        alt=""
        fill
        priority
        className="object-cover opacity-80"
      />

      <div
        className="absolute inset-0 z-[1]"
        style={{
          background:
            'linear-gradient(to bottom, rgba(12,12,15,0.8) 0%, rgba(12,12,15,0.6) 42%, rgba(12,12,15,0.78) 100%)',
        }}
      />

      <div className="absolute top-0 left-0 right-0 h-px z-[1] section-divider" />

      <div className="absolute inset-0 z-[2] pointer-events-none">
        <div
          className="absolute top-1/3 left-1/4 h-96 w-96 rounded-full opacity-20"
          style={{
            background: 'radial-gradient(circle, rgba(249,115,22,0.28) 0%, transparent 68%)',
            filter: 'blur(60px)',
          }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 h-80 w-80 rounded-full opacity-15"
          style={{
            background: 'radial-gradient(circle, rgba(59,130,246,0.32) 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
        />
      </div>

      <div className="container-custom relative z-10 py-16 sm:py-20 md:py-24 lg:py-28">
        <motion.div
          initial={{ opacity: 0, y: 28, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl"
        >
          {badge && (
            <div className="mb-5 flex items-center">
              <span className="badge-premium">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary-orange" />
                {badge}
              </span>
            </div>
          )}

          <h1 className="text-display-xl mb-6 leading-[1.05] tracking-tight text-white glow-accent">
            {title}
          </h1>

          {description && (
            <div className="max-w-3xl text-base sm:text-lg md:text-xl leading-relaxed text-white/70">
              {description}
            </div>
          )}
        </motion.div>

        {stats.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.05, duration: 0.5 }}
                className="stat-card rounded-xl p-4"
              >
                <div
                  className={`font-display text-2xl sm:text-3xl font-bold ${
                    stat.accent === 'orange' ? 'text-primary-orange' : 'text-primary-blue'
                  }`}
                >
                  {stat.value}
                </div>
                <div className="mt-2 text-xs sm:text-sm text-white/50">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  )
}
