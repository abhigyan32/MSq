'use client'

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle2, TrendingUp, Cog, Code2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import Navigation from '@/components/layout/navigation'
import Footer from '@/components/layout/footer'
import { stats as siteStats, brand } from '@/data/content'

const MARKETING_ITEMS = [
  'Performance Marketing & Lead Generation',
  'SEO, SEM & Search Dominance',
  'Social Media Marketing',
  'Branding & Digital Strategy',
]

const AUTOMATION_ITEMS = [
  'CRM Solutions & Lead Management',
  'Workflow & Sales Automation',
  'Attendance Management Systems',
  'Process Digitization',
]

const TECH_ITEMS = [
  'Custom Software & Web Applications',
  'Mobile Apps (iOS & Android)',
  'Enterprise Software Solutions',
  'API Integrations & Automation Platforms',
]

const heroVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
}

const heroItem = {
  hidden: { opacity: 0, y: 28, filter: 'blur(4px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] },
  },
}

const pillarsContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
}

const pillarCard = {
  hidden: { opacity: 0, y: 32, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
}

export default function HomePage() {
  return (
    <div className="min-h-screen grain-overlay ambient-shell" style={{ background: '#0C0C0F', color: '#F2F2F7' }}>
      <div className="artifact-orb artifact-orb--orange" />
      <div className="artifact-orb artifact-orb--blue" />
      <div className="artifact-line artifact-line--horizontal" />
      <Navigation />

      {/* ── Hero ── */}
      <section className="relative min-h-[600px] flex items-center pt-1 pb-10 sm:pt-2 sm:pb-12 md:pt-3 md:pb-14 lg:pt-4 lg:pb-20 overflow-hidden">
        <Image
          src="/msquarebg.png"
          alt=""
          fill
          className="object-cover"
          priority
          quality={90}
          placeholder="blur"
          blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="
        />
        {/* Deep cinematic overlay */}
        <div className="absolute inset-0 z-[1]"
          style={{
            background: 'linear-gradient(to bottom, rgba(12,12,15,0.75) 0%, rgba(12,12,15,0.55) 40%, rgba(12,12,15,0.72) 100%)',
          }}
        />
        {/* Gradient orbs for depth */}
        <div className="absolute inset-0 z-[2] pointer-events-none">
          <div className="absolute top-1/3 left-1/4 w-96 h-96 rounded-full opacity-20"
            style={{ background: 'radial-gradient(circle, rgba(249,115,22,0.3) 0%, transparent 70%)', filter: 'blur(60px)' }}
          />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full opacity-15"
            style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.35) 0%, transparent 70%)', filter: 'blur(60px)' }}
          />
        </div>

        <div className="container-custom relative z-10 w-full">
          <motion.div
            className="max-w-5xl mx-auto text-center"
            variants={heroVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={heroItem} className="mb-4">
              <span className="badge-premium">
                <span className="w-1.5 h-1.5 rounded-full bg-primary-orange animate-pulse" />
                BUSINESS GROWTH INFRASTRUCTURE COMPANY
              </span>
            </motion.div>

            <motion.h1
              variants={heroItem}
              className="text-display-xl mb-6 sm:mb-8 font-bold leading-[1.05] tracking-tight"
            >
              <span className="block text-gradient">Building Growth Infrastructure</span>
              <span className="block mt-1 sm:mt-2 text-gradient-subtle">for Modern Businesses.</span>
            </motion.h1>

            <motion.p
              variants={heroItem}
              className="text-base sm:text-lg md:text-xl lg:text-2xl mb-10 sm:mb-16 max-w-3xl mx-auto leading-relaxed font-light px-2 sm:px-0"
              style={{ color: 'rgba(242,242,247,0.65)' }}
            >
              {brand.positioning}
            </motion.p>

            <motion.div
              variants={heroItem}
              className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center"
            >
              <Button asChild variant="primary" size="lg" className="w-full sm:w-auto" aria-label="Build your growth system with MSquare">
                <Link href="/contact" className="inline-flex items-center">
                  Build Your Growth System
                  <ArrowRight className="ml-3 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="w-full sm:w-auto">
                <Link href="/services" className="inline-flex items-center">Explore Services</Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom fade into next section */}
        <div className="absolute bottom-0 left-0 right-0 h-24 z-[3] pointer-events-none"
          style={{ background: 'linear-gradient(to bottom, transparent, #0C0C0F)' }}
        />
      </section>

      {/* ── Divider ── */}
      <div className="section-divider" />

      {/* ── Stats ── */}
      <section className="section-padding" style={{ background: '#0C0C0F' }}>
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-5xl font-display font-bold mb-4" style={{ color: '#F2F2F7' }}>
              Trusted by Growing Businesses
            </h2>
            <p className="text-lg max-w-2xl mx-auto font-light" style={{ color: 'rgba(242, 242, 247, 0.84)' }}>
              From startups to enterprises — we build the systems that make growth predictable.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {siteStats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 24, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: index * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                viewport={{ once: true }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="stat-card artifact-card relative rounded-2xl p-8 text-center overflow-hidden group"
                style={{
                  background: '#13131A',
                  border: '1px solid rgba(255,255,255,0.07)',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.4), 0 8px 24px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.05)',
                }}
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-2xl"
                  style={{
                    background: stat.accent === 'orange'
                      ? 'radial-gradient(ellipse at center, rgba(249,115,22,0.06) 0%, transparent 70%)'
                      : 'radial-gradient(ellipse at center, rgba(59,130,246,0.06) 0%, transparent 70%)',
                  }}
                />
                <div className={`font-display text-5xl font-bold mb-2 ${stat.accent === 'orange' ? 'text-primary-orange' : 'text-primary-blue'}`}>
                  {stat.value}
                </div>
                <div className="text-sm tracking-wide" style={{ color: 'rgba(242,242,247,0.45)' }}>
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Divider ── */}
      <div className="section-divider" />

      {/* ── What We Do ── */}
      <section className="section-padding-sm relative overflow-hidden" style={{ background: '#0C0C0F' }}>
        <div className="absolute inset-0 opacity-70" style={{ background: 'radial-gradient(circle at top left, rgba(249,115,22,0.12), transparent 35%), radial-gradient(circle at bottom right, rgba(59,130,246,0.12), transparent 35%)' }} />
        <div className="container-custom relative z-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.2fr_0.8fr] items-stretch">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
              className="elevated-card rounded-3xl p-7 md:p-8 border relative"
              style={{
                background: 'linear-gradient(135deg, rgba(19,19,26,0.9), rgba(13,13,18,0.85))',
                borderColor: 'rgba(249,115,22,0.15)',
              }}
            >
              <span className="section-label">What we do</span>
              <h3 className="mt-5 text-3xl md:text-4xl font-bold leading-tight" style={{ color: '#F2F2F7' }}>
                We help brands turn attention into pipeline and clicks into revenue.
              </h3>
              <p className="mt-4 text-base md:text-lg max-w-xl" style={{ color: 'rgba(242,242,247,0.72)' }}>
                As a digital marketing agency, we combine performance marketing, content strategy, automation, and web experiences to build full-funnel growth systems that make every customer touchpoint work harder.
              </p>

              <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-3">
                {['Paid Media', 'SEO', 'Landing Pages', 'Lead Funnels', 'CRM Automation', 'Analytics'].map((item) => (
                  <div key={item} className="rounded-xl border px-3 py-2 text-sm font-medium text-center" style={{ background: 'rgba(255,255,255,0.02)', borderColor: 'rgba(255,255,255,0.08)', color: 'rgba(242,242,247,0.82)' }}>
                    {item}
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08 }}
              viewport={{ once: true }}
              className="grid gap-4"
            >
              <div className="elevated-card rounded-3xl border p-6 relative" style={{ background: 'linear-gradient(135deg, rgba(249,115,22,0.08), rgba(19,19,26,0.85))', borderColor: 'rgba(249,115,22,0.2)' }}>
                <div className="accent-bar" />
                <p className="text-xs uppercase tracking-[0.18em]" style={{ color: 'rgba(249,115,22,0.9)' }}>Performance</p>
                <div className="mt-4 text-4xl font-bold text-white">3.2x</div>
                <p className="mt-2 text-sm" style={{ color: 'rgba(242,242,247,0.72)' }}>Average lift in qualified leads across campaign and funnel optimization projects.</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="elevated-card rounded-2xl border p-5 relative" style={{ background: 'linear-gradient(135deg, rgba(59,130,246,0.06), rgba(19,19,26,0.85))', borderColor: 'rgba(59,130,246,0.15)' }}>
                  <div className="accent-bar accent-bar--blue" />
                  <div className="text-2xl font-bold text-primary-blue">24/7</div>
                  <div className="mt-2 text-sm" style={{ color: 'rgba(242,242,247,0.64)' }}>Campaign monitoring</div>
                </div>
                <div className="elevated-card rounded-2xl border p-5 relative" style={{ background: 'linear-gradient(135deg, rgba(249,115,22,0.06), rgba(19,19,26,0.85))', borderColor: 'rgba(249,115,22,0.15)' }}>
                  <div className="accent-bar" />
                  <div className="text-2xl font-bold text-primary-orange">90+</div>
                  <div className="mt-2 text-sm" style={{ color: 'rgba(242,242,247,0.64)' }}>Funnels built</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Three Pillars ── */}
      <section className="section-padding mesh-bg">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-5xl font-display font-bold mb-4" style={{ color: '#F2F2F7' }}>
              One Partner. One Ecosystem.
            </h2>
            <p className="text-lg max-w-2xl mx-auto" style={{ color: 'rgba(242,242,247,0.5)' }}>
              Marketing, automation, and technology — designed to work together as a single, connected growth system.
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 lg:grid-cols-3 gap-6"
            variants={pillarsContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
          >
            {/* Growth Marketing */}
            <motion.div variants={pillarCard}>
              <Card className="h-full hover:border-glow-orange transition-all duration-300 group"
                style={{
                  background: 'rgba(19,19,26,0.9)',
                  border: '1px solid rgba(255,255,255,0.07)',
                }}
              >
                <CardHeader>
                  <motion.div
                    className="w-14 h-14 rounded-xl flex items-center justify-center mb-4"
                    style={{
                      background: 'rgba(249,115,22,0.08)',
                      border: '1px solid rgba(249,115,22,0.18)',
                      boxShadow: '0 0 20px rgba(249,115,22,0.06)',
                    }}
                    whileHover={{ scale: 1.08, rotate: 3 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                  >
                    <TrendingUp className="h-7 w-7 text-primary-orange" />
                  </motion.div>
                  <CardTitle className="text-xl font-display" style={{ color: '#F2F2F7' }}>Growth Marketing</CardTitle>
                  <CardDescription style={{ color: 'rgba(242,242,247,0.5)' }}>
                    Attract the right customers and generate qualified leads through data-driven marketing.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {MARKETING_ITEMS.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <CheckCircle2 className="h-4 w-4 text-primary-orange flex-shrink-0 mt-0.5" />
                        <span className="text-sm" style={{ color: 'rgba(242,242,247,0.5)' }}>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>

            {/* Business Automation */}
            <motion.div variants={pillarCard}>
              <Card className="h-full hover:border-glow-blue transition-all duration-300 group"
                style={{
                  background: 'rgba(19,19,26,0.9)',
                  border: '1px solid rgba(255,255,255,0.07)',
                }}
              >
                <CardHeader>
                  <motion.div
                    className="w-14 h-14 rounded-xl flex items-center justify-center mb-4"
                    style={{
                      background: 'rgba(59,130,246,0.08)',
                      border: '1px solid rgba(59,130,246,0.18)',
                      boxShadow: '0 0 20px rgba(59,130,246,0.06)',
                    }}
                    whileHover={{ scale: 1.08, rotate: -3 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                  >
                    <Cog className="h-7 w-7 text-primary-blue" />
                  </motion.div>
                  <CardTitle className="text-xl font-display" style={{ color: '#F2F2F7' }}>Business Automation</CardTitle>
                  <CardDescription style={{ color: 'rgba(242,242,247,0.5)' }}>
                    Eliminate manual work and build connected systems that scale your operations.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {AUTOMATION_ITEMS.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <CheckCircle2 className="h-4 w-4 text-primary-blue flex-shrink-0 mt-0.5" />
                        <span className="text-sm" style={{ color: 'rgba(242,242,247,0.5)' }}>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>

            {/* Technology Solutions */}
            <motion.div variants={pillarCard}>
              <Card className="h-full transition-all duration-300 group"
                style={{
                  background: 'rgba(19,19,26,0.9)',
                  border: '1px solid rgba(255,255,255,0.07)',
                }}
              >
                <CardHeader>
                  <motion.div
                    className="w-14 h-14 rounded-xl flex items-center justify-center mb-4"
                    style={{
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(255,255,255,0.1)',
                    }}
                    whileHover={{ scale: 1.08, rotate: 3 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                  >
                    <Code2 className="h-7 w-7" style={{ color: 'rgba(242,242,247,0.7)' }} />
                  </motion.div>
                  <CardTitle className="text-xl font-display" style={{ color: '#F2F2F7' }}>Technology Solutions</CardTitle>
                  <CardDescription style={{ color: 'rgba(242,242,247,0.5)' }}>
                    Custom software, web and mobile apps, and enterprise platforms built for your business.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {TECH_ITEMS.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <CheckCircle2 className="h-4 w-4 flex-shrink-0 mt-0.5" style={{ color: 'rgba(242,242,247,0.4)' }} />
                        <span className="text-sm" style={{ color: 'rgba(242,242,247,0.5)' }}>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Button asChild variant="outline" size="lg" className="group">
              <Link href="/services" className="inline-flex items-center">
                View All Services
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className="section-padding relative overflow-hidden">
        {/* Premium gradient background */}
        <div className="absolute inset-0"
          style={{
            background: 'linear-gradient(135deg, rgba(249,115,22,0.9) 0%, rgba(234,88,12,0.85) 40%, rgba(37,99,235,0.85) 100%)',
          }}
        />
        {/* Grain texture overlay */}
        <div className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.15'/%3E%3C/svg%3E\")",
            backgroundSize: '200px 200px',
          }}
        />
        {/* Highlight orb */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 0%, rgba(255,255,255,0.12) 0%, transparent 60%)' }}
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
            Stop managing disconnected systems. Let&apos;s build a connected growth ecosystem that
            attracts customers, automates operations, and scales with confidence.
          </p>
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button asChild variant="primary" size="lg" className="text-lg px-10 py-4 group" aria-label="Build your growth system with MSquare">
              <Link href="/contact" className="inline-flex items-center">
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
