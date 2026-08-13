'use client'

import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  HeartPulse,
  GraduationCap,
  Building2,
  ShoppingBag,
  Quote,
  CheckCircle2,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import Navigation from '@/components/layout/navigation'
import Footer from '@/components/layout/footer'
import { brand, stats, verticals, testimonials, whyUs } from '@/data/content'

const VERTICAL_ICONS: Record<string, React.ElementType> = {
  HeartPulse,
  GraduationCap,
  Building2,
  ShoppingBag,
}

const TIMELINE = [
  {
    year: '2023',
    title: 'Founded',
    description:
      'MSquare Professionals was established as a partnership firm in Gurugram, India — with a clear mission: to help businesses build connected growth systems combining marketing, automation, and technology.',
  },
  {
    year: '2024',
    title: 'Growing Client Base',
    description:
      'Expanded our team and service offerings across Growth Marketing, CRM automation, and custom software development, serving startups, educational institutions, healthcare organizations, and real estate firms.',
  },
  {
    year: '2025',
    title: '100+ Platforms Built',
    description:
      'Crossed the milestone of 100+ platforms designed and deployed. Deepened expertise in lead management systems, workflow automation, and enterprise software solutions.',
  },
  {
    year: '2026',
    title: 'Incorporated as Pvt. Ltd.',
    description:
      'In response to our growing business and expanding client base, we transitioned to MSquare Professionals Pvt. Ltd. — a Private Limited Company structure built for scale.',
  },
]

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.09, delayChildren: 0.05 },
  },
}

const fadeUp = {
  hidden: { opacity: 0, y: 24, filter: 'blur(3px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
}

const slideLeft = {
  hidden: { opacity: 0, x: -24 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] } },
}

const slideRight = {
  hidden: { opacity: 0, x: 24 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] } },
}

export default function AboutPage() {
  return (
    <div className="min-h-screen grain-overlay" style={{ background: '#0C0C0F', color: '#F2F2F7' }}>
      <Navigation />

      {/* ── Hero ── */}
      <section className="section-padding" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="container-custom">
          <motion.div
            className="max-w-4xl"
            initial={{ opacity: 0, y: 30, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="section-label mb-6 block">Our Story</span>
            <h1 className="font-display text-5xl lg:text-7xl font-bold mb-8 leading-tight" style={{ color: '#F2F2F7' }}>
              Building Growth Infrastructure
              <span className="block" style={{ color: 'rgba(242,242,247,0.35)' }}>for Modern Businesses.</span>
            </h1>
            <p className="text-xl leading-relaxed max-w-3xl mb-12" style={{ color: 'rgba(242,242,247,0.55)' }}>
              {brand.about}
            </p>

            <div className="flex flex-wrap gap-10">
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + i * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className={`font-display text-4xl font-bold mb-1 ${s.accent === 'orange' ? 'text-primary-orange' : 'text-primary-blue'}`}>
                    {s.value}
                  </div>
                  <div className="text-sm" style={{ color: 'rgba(242,242,247,0.4)' }}>{s.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── The Problem We Solve ── */}
      <section className="section-padding" style={{ background: '#13131A', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <motion.div
              variants={slideLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <span className="text-xs font-semibold text-primary-orange tracking-widest uppercase block mb-4">
                The Problem
              </span>
              <h2 className="font-display text-3xl font-bold mb-6" style={{ color: '#F2F2F7' }}>
                Why We Exist
              </h2>
              <div className="space-y-4 leading-relaxed" style={{ color: 'rgba(242,242,247,0.55)' }}>
                <p>
                  Businesses today face a common challenge: growth is often managed through disconnected
                  systems, multiple service providers, and fragmented processes. Marketing operates on one
                  platform, customer management on another, while operations and reporting are spread across
                  different tools.
                </p>
                <p>
                  As organizations grow, these disconnected systems create inefficiencies that slow down
                  progress and limit scalability.
                </p>
                <p className="font-medium" style={{ color: '#F2F2F7' }}>
                  MSquare Professionals Pvt. Ltd. was founded to solve this challenge.
                </p>
              </div>
            </motion.div>
            <motion.div
              variants={slideRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <span className="text-xs font-semibold text-primary-blue tracking-widest uppercase block mb-4">
                Our Approach
              </span>
              <h2 className="font-display text-3xl font-bold mb-6" style={{ color: '#F2F2F7' }}>
                One Connected System
              </h2>
              <div className="space-y-4 leading-relaxed" style={{ color: 'rgba(242,242,247,0.55)' }}>
                <p>
                  We believe that sustainable growth is not achieved through marketing alone, nor through
                  software in isolation. True growth happens when customer acquisition, operational
                  efficiency, and technology work together as a single system.
                </p>
                <p>
                  From attracting and converting customers to automating business processes and developing
                  custom applications, we help businesses create an environment where growth becomes
                  structured, measurable, and repeatable.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Mission & Vision ── */}
      <section className="section-padding" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="rounded-2xl p-8 lg:p-10"
              style={{
                background: '#13131A',
                border: '1px solid rgba(255,255,255,0.07)',
                boxShadow: '0 1px 3px rgba(0,0,0,0.4), 0 8px 24px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.04)',
              }}
            >
              <span className="text-xs font-semibold text-primary-orange tracking-widest uppercase block mb-4">Mission</span>
              <h2 className="font-display text-2xl font-bold mb-4" style={{ color: '#F2F2F7' }}>What Drives Us</h2>
              <p className="leading-relaxed" style={{ color: 'rgba(242,242,247,0.55)' }}>{brand.mission}</p>
            </motion.div>
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="rounded-2xl p-8 lg:p-10"
              style={{
                background: '#13131A',
                border: '1px solid rgba(255,255,255,0.07)',
                boxShadow: '0 1px 3px rgba(0,0,0,0.4), 0 8px 24px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.04)',
              }}
            >
              <span className="text-xs font-semibold text-primary-blue tracking-widest uppercase block mb-4">Vision</span>
              <h2 className="font-display text-2xl font-bold mb-4" style={{ color: '#F2F2F7' }}>Where We&apos;re Going</h2>
              <p className="leading-relaxed" style={{ color: 'rgba(242,242,247,0.55)' }}>{brand.vision}</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Why MSquare ── */}
      <section className="section-padding" style={{ background: '#13131A', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true }}
            className="mb-14"
          >
            <h2 className="font-display text-3xl lg:text-5xl font-bold mb-4" style={{ color: '#F2F2F7' }}>
              Why MSquare
            </h2>
            <p className="text-lg max-w-2xl" style={{ color: 'rgba(242,242,247,0.5)' }}>
              Unlike traditional marketing agencies or standalone software vendors — we combine both disciplines to create a unified growth ecosystem.
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {whyUs.map((item) => (
              <motion.div
                key={item.title}
                variants={fadeUp}
                whileHover={{ y: -3, transition: { duration: 0.2 } }}
                className="rounded-2xl p-7 group"
                style={{
                  background: '#0C0C0F',
                  border: '1px solid rgba(255,255,255,0.07)',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.04)',
                  transition: 'border-color 0.2s',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'rgba(249,115,22,0.2)' }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)' }}
              >
                <div className="flex items-start gap-3 mb-3">
                  <CheckCircle2 className="h-5 w-5 text-primary-orange flex-shrink-0 mt-0.5" />
                  <h3 className="font-display text-lg font-semibold" style={{ color: '#F2F2F7' }}>{item.title}</h3>
                </div>
                <p className="text-sm leading-relaxed pl-8" style={{ color: 'rgba(242,242,247,0.5)' }}>{item.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Timeline ── */}
      <section className="section-padding" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true }}
            className="mb-14"
          >
            <h2 className="font-display text-3xl lg:text-5xl font-bold mb-4" style={{ color: '#F2F2F7' }}>
              Our Journey
            </h2>
            <p className="text-lg max-w-2xl" style={{ color: 'rgba(242,242,247,0.5)' }}>
              From a partnership firm to a Private Limited Company — building growth systems for businesses across India.
            </p>
          </motion.div>

          <div className="relative">
            {/* Animated timeline line */}
            <motion.div
              className="absolute left-8 top-0 bottom-0 w-px"
              initial={{ scaleY: 0, originY: 0 }}
              whileInView={{ scaleY: 1 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true }}
              style={{ background: 'linear-gradient(to bottom, #F97316, #3B82F6, #F97316)' }}
            />
            <div className="space-y-10">
              {TIMELINE.map((item, index) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: -28 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  viewport={{ once: true }}
                  className="relative flex items-start gap-8"
                >
                  <motion.div
                    className="w-16 h-16 rounded-full flex items-center justify-center z-10 flex-shrink-0"
                    style={{
                      background: '#0C0C0F',
                      border: '2px solid #F97316',
                      boxShadow: '0 0 16px rgba(249,115,22,0.2)',
                    }}
                    whileInView={{ boxShadow: ['0 0 8px rgba(249,115,22,0.1)', '0 0 20px rgba(249,115,22,0.3)', '0 0 8px rgba(249,115,22,0.1)'] }}
                    transition={{ delay: index * 0.1 + 0.5, duration: 2, repeat: Infinity }}
                  >
                    <span className="text-xs font-bold text-primary-orange">{item.year}</span>
                  </motion.div>
                  <motion.div
                    className="flex-1 rounded-2xl p-6"
                    whileHover={{ y: -2, transition: { duration: 0.2 } }}
                    style={{
                      background: '#13131A',
                      border: '1px solid rgba(255,255,255,0.07)',
                      boxShadow: '0 1px 3px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.04)',
                      transition: 'border-color 0.2s',
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)' }}
                    onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)' }}
                  >
                    <h3 className="text-lg font-semibold mb-1" style={{ color: '#F2F2F7' }}>{item.title}</h3>
                    <p className="text-sm leading-relaxed" style={{ color: 'rgba(242,242,247,0.5)' }}>{item.description}</p>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Industry Verticals ── */}
      <section className="section-padding" style={{ background: '#13131A', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true }}
            className="mb-14"
          >
            <span className="section-label mb-4 block">Industries We Serve</span>
            <h2 className="font-display text-3xl lg:text-5xl font-bold mb-4" style={{ color: '#F2F2F7' }}>
              Built for Your Sector
            </h2>
            <p className="text-lg max-w-2xl" style={{ color: 'rgba(242,242,247,0.5)' }}>
              We work with startups, educational institutions, healthcare organizations, retail businesses, professional service firms, manufacturers, and growing enterprises.
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {verticals.map((v) => {
              const Icon = VERTICAL_ICONS[v.icon] ?? Building2
              return (
                <motion.div
                  key={v.id}
                  variants={fadeUp}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  className="rounded-2xl p-8 group"
                  style={{
                    background: '#0C0C0F',
                    border: '1px solid rgba(255,255,255,0.07)',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.4), 0 8px 24px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.04)',
                    transition: 'border-color 0.25s',
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'rgba(249,115,22,0.22)' }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)' }}
                >
                  <div className="flex items-start gap-4 mb-5">
                    <motion.div
                      className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{
                        background: 'rgba(249,115,22,0.08)',
                        border: '1px solid rgba(249,115,22,0.18)',
                        boxShadow: '0 0 16px rgba(249,115,22,0.06)',
                      }}
                      whileHover={{ scale: 1.1, rotate: 6 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 18 }}
                    >
                      <Icon className="h-6 w-6 text-primary-orange" />
                    </motion.div>
                    <div>
                      <span className="text-xs font-medium tracking-widest uppercase block mb-1" style={{ color: 'rgba(242,242,247,0.35)' }}>
                        {v.sector}
                      </span>
                      <h3 className="font-display text-xl font-semibold" style={{ color: '#F2F2F7' }}>{v.label}</h3>
                    </div>
                  </div>
                  <p className="text-sm leading-relaxed mb-5" style={{ color: 'rgba(242,242,247,0.5)' }}>{v.description}</p>
                  <ul className="space-y-2">
                    {v.capabilities.map((c) => (
                      <li key={c} className="flex items-start gap-2 text-sm" style={{ color: 'rgba(242,242,247,0.4)' }}>
                        <span className="w-1 h-1 rounded-full bg-primary-orange mt-2 flex-shrink-0" />
                        {c}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="section-padding" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true }}
            className="mb-14"
          >
            <h2 className="font-display text-3xl lg:text-5xl font-bold mb-4" style={{ color: '#F2F2F7' }}>
              Client Stories
            </h2>
            <p className="text-lg max-w-2xl" style={{ color: 'rgba(242,242,247,0.5)' }}>
              Don&apos;t take our word for it — take theirs.
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {testimonials.map((t) => (
              <motion.div
                key={t.id}
                variants={fadeUp}
                whileHover={{ y: -3, transition: { duration: 0.2 } }}
                className="rounded-2xl p-8 flex flex-col gap-6"
                style={{
                  background: '#13131A',
                  border: '1px solid rgba(255,255,255,0.07)',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.4), 0 8px 24px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.04)',
                  transition: 'border-color 0.2s',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)' }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)' }}
              >
                <Quote className="h-6 w-6 text-primary-orange flex-shrink-0 opacity-80" />
                <p className="leading-relaxed flex-1" style={{ color: 'rgba(242,242,247,0.6)' }}>&ldquo;{t.quote}&rdquo;</p>

                {t.metric && (
                  <div className="pt-4" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                    <span className="font-display text-3xl font-bold text-primary-orange">{t.metric}</span>
                    <span className="ml-2 text-sm" style={{ color: 'rgba(242,242,247,0.4)' }}>{t.metricLabel}</span>
                  </div>
                )}

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{
                      background: 'linear-gradient(135deg, rgba(249,115,22,0.9) 0%, rgba(59,130,246,0.9) 100%)',
                    }}
                  >
                    <span className="text-xs font-bold text-white">
                      {t.name.split(' ').map((n) => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <div className="text-sm font-medium" style={{ color: '#F2F2F7' }}>{t.name}</div>
                    <div className="text-xs" style={{ color: 'rgba(242,242,247,0.4)' }}>{t.role}, {t.company}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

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
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="relative z-10 text-center max-w-4xl mx-auto container-custom"
        >
          <h2 className="text-3xl lg:text-5xl font-display font-bold text-white mb-6">
            Ready to Make Growth Predictable?
          </h2>
          <p className="text-xl mb-10 max-w-2xl mx-auto" style={{ color: 'rgba(255,255,255,0.8)' }}>
            Let&apos;s discuss how our integrated approach can help your business attract customers,
            automate operations, and scale with confidence.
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
              aria-label="Build your growth system with MSquare"
            >
              <Link href="/contact">
                Build Your Growth System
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
