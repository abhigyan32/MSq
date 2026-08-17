'use client'

import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Mail, Phone, MapPin, Linkedin, Twitter, Instagram } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Logo } from '@/components/ui/logo'
import { contact } from '@/data/content'

const SERVICES = [
  { label: 'Performance Marketing', href: '/services' },
  { label: 'Lead Generation', href: '/services' },
  { label: 'CRM Solutions', href: '/services' },
  { label: 'Workflow Automation', href: '/services' },
  { label: 'Custom Software Development', href: '/services' },
  { label: 'Web & Mobile Applications', href: '/services' },
]

const COMPANY = [
  { label: 'Our Clients', href: '/clients' },
  { label: 'Our Blog', href: '/blog' },
  { label: 'Case Studies', href: '/case-studies' },
  { label: 'About Us', href: '/about' },
]

const SOCIAL = [
  { label: 'LinkedIn', Icon: Linkedin, href: '#' },
  { label: 'Twitter / X', Icon: Twitter, href: '#' },
  { label: 'Instagram', Icon: Instagram, href: '#' },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
}

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer
      className="relative border-t border-border grain-overlay overflow-hidden"
      aria-label="Site footer"
      style={{ background: 'linear-gradient(180deg, #0C0C0F 0%, #07070A 100%)' }}
    >
      {/* Decorative gradient orbs */}
      <div className="absolute bottom-0 left-1/4 w-80 h-80 rounded-full pointer-events-none opacity-50"
        style={{ background: 'radial-gradient(circle, rgba(249,115,22,0.08) 0%, transparent 70%)', filter: 'blur(40px)' }}
      />
      <div className="absolute top-0 right-1/4 w-96 h-96 rounded-full pointer-events-none opacity-40"
        style={{ background: 'radial-gradient(ellipse, rgba(59,130,246,0.06) 0%, transparent 70%)', filter: 'blur(50px)' }}
      />

      <motion.div
        className="container-custom py-16 lg:py-20 relative z-10"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-40px' }}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-10">

          {/* Company Info */}
          <motion.div variants={itemVariants} className="lg:col-span-2">
            <Logo size="lg" className="mb-6" />
            <p className="text-text-secondary mb-6 max-w-md leading-relaxed text-sm">
              One Partner. One Ecosystem. Unlimited Growth.<br />
              We help businesses attract customers, automate operations, and scale through connected technology ecosystems.
            </p>
            <div className="flex space-x-3" role="list" aria-label="Social media links">
              {SOCIAL.map(({ label, Icon, href }) => (
                <motion.a
                  key={label}
                  href={href}
                  role="listitem"
                  aria-label={`M Square on ${label}`}
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-text-muted hover:text-foreground border border-border hover:border-border-strong transition-all duration-200"
                  style={{ background: 'rgba(255,255,255,0.03)' }}
                  whileHover={{ scale: 1.08, y: -1 }}
                  whileTap={{ scale: 0.94 }}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Services */}
          <motion.div variants={itemVariants}>
            <div className="flex items-center gap-2 mb-6">
              <div className="accent-bar w-1 h-6" />
              <h3 className="font-semibold text-foreground text-sm tracking-wide">Services</h3>
            </div>
            <ul className="space-y-2.5">
              {SERVICES.map(({ label, href }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="group flex items-center gap-1.5 text-text-secondary hover:text-foreground transition-colors duration-150 text-sm"
                  >
                    <span className="w-0 group-hover:w-2 h-px bg-primary-orange transition-all duration-200 overflow-hidden" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Company */}
          <motion.div variants={itemVariants}>
            <h3 className="font-semibold text-foreground mb-6 text-sm tracking-wide">Company</h3>
            <ul className="space-y-2.5">
              {COMPANY.map(({ label, href }) => (
                <li key={label}>
                  <Link href={href} className="group flex items-center gap-1.5 text-text-secondary hover:text-foreground transition-colors duration-150 text-sm">
                    <span className="w-0 group-hover:w-2 h-px bg-primary-orange transition-all duration-200 overflow-hidden" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div variants={itemVariants}>
            <h3 className="font-semibold text-foreground mb-6 text-sm tracking-wide">Get Started</h3>
            <div className="space-y-3.5 mb-6">
              <a
                href={`mailto:${contact.email}`}
                className="flex items-center gap-3 text-text-secondary hover:text-foreground transition-colors duration-150 group"
              >
                <div className="w-8 h-8 rounded-lg flex items-center justify-center border border-border group-hover:border-border-strong transition-colors duration-150"
                  style={{ background: 'rgba(255,255,255,0.03)' }}
                  aria-hidden="true"
                >
                  <Mail className="h-3.5 w-3.5" />
                </div>
                <span className="text-sm">{contact.email}</span>
              </a>
              <a
                href={`tel:${contact.phone.replace(/\s/g, '')}`}
                className="flex items-center gap-3 text-text-secondary hover:text-foreground transition-colors duration-150 group"
              >
                <div className="w-8 h-8 rounded-lg flex items-center justify-center border border-border group-hover:border-border-strong transition-colors duration-150"
                  style={{ background: 'rgba(255,255,255,0.03)' }}
                  aria-hidden="true"
                >
                  <Phone className="h-3.5 w-3.5" />
                </div>
                <span className="text-sm">{contact.phone}</span>
              </a>
              <div className="flex items-center gap-3 text-text-secondary">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center border border-border"
                  style={{ background: 'rgba(255,255,255,0.03)' }}
                  aria-hidden="true"
                >
                  <MapPin className="h-3.5 w-3.5" />
                </div>
                <span className="text-sm">Gurugram, Haryana, India</span>
              </div>
            </div>
            <Button
              asChild
              variant="outline"
              className="w-full"
              size="sm"
              aria-label="Start a project with M Square"
            >
              <Link href="/contact">
                Scale Your Brand
                <ArrowRight className="ml-2 h-3.5 w-3.5" />
              </Link>
            </Button>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div variants={itemVariants} className="mt-16">
          {/* Glow divider */}
          <div className="glow-line-orange mb-8 opacity-40" />

          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-text-muted text-sm">
              © {currentYear} MSquare Professionals Pvt. Ltd. All rights reserved.
            </p>
            <nav aria-label="Legal links" className="flex flex-wrap justify-center gap-x-4 gap-y-2">
              <Link
                href="/privacy"
                className="text-text-muted hover:text-foreground text-sm transition-colors duration-150"
              >
                Privacy Policy
              </Link>
              <Link
                href="/return-policy"
                className="text-text-muted hover:text-foreground text-sm transition-colors duration-150"
              >
                Return Policy
              </Link>
              <Link
                href="/refund-policy"
                className="text-text-muted hover:text-foreground text-sm transition-colors duration-150"
              >
                Refund Policy
              </Link>
              <Link
                href="/disclaimer"
                className="text-text-muted hover:text-foreground text-sm transition-colors duration-150"
              >
                Disclaimer
              </Link>
              <Link
                href="/terms"
                className="text-text-muted hover:text-foreground text-sm transition-colors duration-150"
              >
                Terms of Service
              </Link>
            </nav>
          </div>
        </motion.div>
      </motion.div>
    </footer>
  )
}
