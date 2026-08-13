'use client'

import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Navigation from '@/components/layout/navigation'
import Footer from '@/components/layout/footer'
import { pillars } from '@/data/services'

const cardVariants = {
  hidden: { opacity: 0, y: 28, scale: 0.98 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { delay: i * 0.07, duration: 0.55, ease: [0.16, 1, 0.3, 1] },
  }),
}

export default function ServicesPage() {
  return (
    <div className="min-h-screen grain-overlay" style={{ background: '#0C0C0F', color: '#F2F2F7' }}>
      <Navigation />

      {/* ── Page Header ── */}
      <section className="section-padding" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="container-custom max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 24, filter: 'blur(4px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="section-label mb-6 block">What We Do</span>
            <h1 className="font-display text-5xl lg:text-7xl font-bold mb-6 leading-tight" style={{ color: '#F2F2F7' }}>
              Services That
              <span className="block" style={{ color: 'rgba(242,242,247,0.35)' }}>Drive Growth</span>
            </h1>
            <p className="text-xl leading-relaxed max-w-2xl" style={{ color: 'rgba(242,242,247,0.55)' }}>
              We combine cutting-edge technology with full-funnel marketing to build scalable
              digital ecosystems for ambitious brands.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Pillars ── */}
      {pillars.map((pillar, pillarIndex) => {
        const isOrange = pillar.accentColor === 'orange'
        const accentText = isOrange ? 'text-primary-orange' : 'text-primary-blue'
        const accentBgStyle = isOrange
          ? { background: 'rgba(249,115,22,0.08)', border: '1px solid rgba(249,115,22,0.18)', boxShadow: '0 0 20px rgba(249,115,22,0.06)' }
          : { background: 'rgba(59,130,246,0.08)', border: '1px solid rgba(59,130,246,0.18)', boxShadow: '0 0 20px rgba(59,130,246,0.06)' }
        const accentHoverBorder = isOrange ? 'rgba(249,115,22,0.22)' : 'rgba(59,130,246,0.22)'
        const checkColor = isOrange ? 'text-primary-orange' : 'text-primary-blue'

        return (
          <section
            key={pillar.id}
            className="section-padding"
            style={{
              background: pillarIndex % 2 === 0 ? '#0C0C0F' : '#13131A',
              borderBottom: '1px solid rgba(255,255,255,0.05)',
            }}
          >
            <div className="container-custom">
              {/* Pillar heading */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                viewport={{ once: true }}
                className="mb-14"
              >
                <span className={`text-xs font-semibold tracking-widest uppercase ${accentText} block mb-3`}>
                  {pillar.label}
                </span>
                <h2 className="font-display text-3xl lg:text-5xl font-bold mb-4" style={{ color: '#F2F2F7' }}>
                  {pillar.headline}
                </h2>
                <p className="text-lg max-w-2xl" style={{ color: 'rgba(242,242,247,0.5)' }}>
                  {pillar.subtext}
                </p>
              </motion.div>

              {/* Service cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {pillar.services.map((service, serviceIndex) => {
                  const Icon = service.icon
                  return (
                    <motion.div
                      key={service.id}
                      custom={serviceIndex}
                      variants={cardVariants}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true }}
                      whileHover={{ y: -4, transition: { duration: 0.2, ease: 'easeOut' } }}
                      className="rounded-2xl p-8 group cursor-default"
                      style={{
                        background: '#13131A',
                        border: '1px solid rgba(255,255,255,0.07)',
                        boxShadow: '0 1px 3px rgba(0,0,0,0.4), 0 8px 24px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.04)',
                        transition: 'border-color 0.2s, box-shadow 0.2s',
                      }}
                      onMouseEnter={(e) => {
                        const el = e.currentTarget
                        el.style.borderColor = accentHoverBorder
                        el.style.boxShadow = `0 2px 8px rgba(0,0,0,0.5), 0 16px 40px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.06), 0 0 0 1px ${accentHoverBorder}`
                      }}
                      onMouseLeave={(e) => {
                        const el = e.currentTarget
                        el.style.borderColor = 'rgba(255,255,255,0.07)'
                        el.style.boxShadow = '0 1px 3px rgba(0,0,0,0.4), 0 8px 24px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.04)'
                      }}
                    >
                      <motion.div
                        className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                        style={accentBgStyle}
                        whileHover={{ scale: 1.1, rotate: isOrange ? 6 : -6 }}
                        transition={{ type: 'spring', stiffness: 400, damping: 18 }}
                      >
                        <Icon className={`h-6 w-6 ${accentText}`} />
                      </motion.div>
                      <h3 className="font-display text-xl font-semibold mb-3" style={{ color: '#F2F2F7' }}>
                        {service.title}
                      </h3>
                      <p className="text-sm leading-relaxed mb-5" style={{ color: 'rgba(242,242,247,0.5)' }}>
                        {service.description}
                      </p>
                      <ul className="space-y-2.5">
                        {service.features.map((feature) => (
                          <li key={feature} className="flex items-start gap-2.5">
                            <CheckCircle2 className={`h-4 w-4 ${checkColor} flex-shrink-0 mt-0.5`} />
                            <span className="text-sm" style={{ color: 'rgba(242,242,247,0.45)' }}>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )
                })}
              </div>
            </div>
          </section>
        )
      })}

      {/* ── CTA ── */}
      <section className="section-padding relative overflow-hidden">
        <div className="absolute inset-0"
          style={{
            background: 'linear-gradient(135deg, rgba(249,115,22,0.9) 0%, rgba(234,88,12,0.85) 40%, rgba(37,99,235,0.85) 100%)',
          }}
        />
        <div className="absolute inset-0 opacity-15 pointer-events-none"
          style={{
            backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.15'/%3E%3C/svg%3E\")",
            backgroundSize: '200px 200px',
          }}
        />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 0%, rgba(255,255,255,0.1) 0%, transparent 60%)' }}
        />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="relative z-10 text-center max-w-3xl mx-auto container-custom"
        >
          <h2 className="font-display text-3xl lg:text-5xl font-bold text-white mb-6">
            Ready to Scale Your Brand?
          </h2>
          <p className="text-xl mb-10 max-w-xl mx-auto" style={{ color: 'rgba(255,255,255,0.8)' }}>
            Tell us your growth goals. We&apos;ll build the system that gets you there.
          </p>
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button
              asChild
              size="lg"
              className="text-lg px-10 py-4 group"
              style={{
                background: 'rgba(255,255,255,0.95)',
                color: '#111',
                boxShadow: '0 2px 24px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.9)',
              }}
              aria-label="Scale your brand — contact M Square"
            >
              <Link href="/contact">
                Scale Your Brand
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </motion.div>
        </motion.div>
      </section>

      <Footer />
    </div>
  )
}
