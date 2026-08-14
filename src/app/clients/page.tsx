'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Building2, Quote, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Navigation from '@/components/layout/navigation'
import Footer from '@/components/layout/footer'
import { PageHero } from '@/components/ui/page-hero'
import { stats, testimonials } from '@/data/content'

const clientGroups = [
  { name: 'Nair Retail Brands', category: 'Retail & E-commerce', initials: 'NR', tone: 'orange' },
  { name: 'Prestige Living Spaces', category: 'Real Estate & PropTech', initials: 'PL', tone: 'blue' },
  { name: 'Horizon Academy', category: 'Education', initials: 'HA', tone: 'orange' },
  { name: 'MedAssist HealthTech', category: 'Healthcare', initials: 'MH', tone: 'blue' },
  { name: 'Clarix SaaS', category: 'Technology', initials: 'CS', tone: 'orange' },
  { name: 'Growth-focused teams', category: 'Startups & Enterprises', initials: 'GF', tone: 'blue' },
]

export default function ClientsPage() {
  return <div className="min-h-screen bg-black text-white"><Navigation />
    <PageHero
      badge="Partnerships that perform"
      title={
        <>
          Our Clients.
          <span className="mt-2 block text-white/35">Their momentum, amplified.</span>
        </>
      }
      description="We partner with ambitious teams to connect marketing, operations, and technology into systems that make growth easier to sustain."
      stats={stats}
    />
    <section className="section-padding"><div className="container-custom"><div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10"><div><p className="text-primary-orange text-xs uppercase tracking-widest font-medium mb-3">Selected partnerships</p><h2 className="font-display text-3xl lg:text-4xl font-bold">Built across industries.</h2></div><p className="text-zinc-500 max-w-md text-sm leading-relaxed">Every engagement is tailored to the goals, customers, and operating realities of the business behind it.</p></div><div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">{clientGroups.map((client, index) => <motion.article key={client.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.06 }} className="group bg-zinc-950 border border-zinc-800 hover:border-zinc-600 rounded-2xl p-6 transition-colors"><div className={`w-12 h-12 rounded-xl flex items-center justify-center text-sm font-bold mb-8 ${client.tone === 'orange' ? 'bg-primary-orange/10 text-primary-orange' : 'bg-primary-blue/10 text-primary-blue'}`}>{client.initials}</div><h3 className="font-display text-xl font-semibold mb-2">{client.name}</h3><p className="text-zinc-500 text-sm flex items-center gap-2"><Building2 className="h-3.5 w-3.5" />{client.category}</p></motion.article>)}</div></div></section>
    <section className="section-padding border-y border-zinc-900 bg-zinc-950/40"><div className="container-custom"><div className="max-w-2xl mb-12"><p className="text-primary-orange text-xs uppercase tracking-widest font-medium mb-3">Client voices</p><h2 className="font-display text-3xl lg:text-4xl font-bold">Results they can feel.</h2></div><div className="grid grid-cols-1 md:grid-cols-2 gap-6">{testimonials.map((item, index) => <motion.figure key={item.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.06 }} className="relative rounded-2xl border border-zinc-800 bg-black p-7"><Quote className="absolute right-6 top-6 h-7 w-7 text-primary-orange/30" /><blockquote className="text-zinc-300 leading-relaxed mb-7 pr-7">“{item.quote}”</blockquote><figcaption><div className="font-medium text-white">{item.name}</div><div className="text-zinc-500 text-sm">{item.role}, {item.company}</div></figcaption>{item.metric && <div className="absolute bottom-7 right-7 text-right"><div className="font-display text-xl font-bold text-primary-orange">{item.metric}</div><div className="text-zinc-600 text-xs">{item.metricLabel}</div></div>}</motion.figure>)}</div></div></section>
    <section className="section-padding"><div className="container-custom text-center max-w-3xl"><h2 className="font-display text-3xl lg:text-5xl font-bold mb-5">Ready to become our next success story?</h2><p className="text-zinc-400 text-lg mb-8">Let&apos;s design the system your next stage of growth needs.</p><Button asChild size="lg" className="group"><Link href="/contact">Start a conversation <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" /></Link></Button></div></section><Footer />
  </div>
}
