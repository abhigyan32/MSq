'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Logo } from '@/components/ui/logo'
import { ContactModal } from '@/components/ui/contact-modal'
import { motion, AnimatePresence } from 'framer-motion'

const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: 'Services', href: '/services' },
  { name: 'Case Studies', href: '/case-studies' },
  { name: 'Our Clients', href: '/clients' },
  { name: 'Our Blog', href: '/blog' },
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '/contact' },
]

const mobileMenuVariants = {
  closed: {
    opacity: 0,
    height: 0,
    transition: { duration: 0.25, ease: [0.4, 0, 0.2, 1] },
  },
  open: {
    opacity: 1,
    height: 'auto',
    transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] },
  },
}

const mobileItemVariants = {
  closed: { opacity: 0, x: -8 },
  open: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { delay: i * 0.04, duration: 0.25, ease: [0.16, 1, 0.3, 1] },
  }),
}

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    let ticking = false
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 20)
          ticking = false
        })
        ticking = true
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsMobileMenuOpen(false)
  }, [pathname])

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href)

  return (
    <>
      <motion.nav
        role="navigation"
        aria-label="Main navigation"
        initial={{ y: -4, opacity: 0.9 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-background/80 backdrop-blur-xl border-b border-border shadow-nav'
            : 'bg-background/60 backdrop-blur-md border-b border-border-subtle'
        }`}
      >
        <div className="w-full px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Logo size="lg" />

            {/* Desktop nav */}
            <div className="hidden lg:flex items-center space-x-1" role="list">
              {NAV_LINKS.map((item) => {
                const active = isActive(item.href)
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    role="listitem"
                    aria-current={active ? 'page' : undefined}
                    className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 group ${
                      active
                        ? 'text-foreground bg-surface-raised'
                        : 'text-text-secondary hover:text-foreground hover:bg-surface'
                    }`}
                  >
                    {item.name}
                    {active && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 rounded-lg bg-surface-raised"
                        style={{ zIndex: -1 }}
                        transition={{ type: 'spring', stiffness: 400, damping: 35 }}
                      />
                    )}
                    <span
                      className={`absolute bottom-1 left-4 right-4 h-px rounded-full bg-primary-orange transition-all duration-200 origin-left ${
                        active
                          ? 'opacity-60 scale-x-100'
                          : 'opacity-0 scale-x-0 group-hover:opacity-30 group-hover:scale-x-100'
                      }`}
                    />
                  </Link>
                )
              })}
            </div>

            {/* CTA — opens modal */}
            <div className="hidden lg:block">
              <Button
                variant="default"
                size="default"
                aria-label="Start a project with MSquare Professionals"
                onClick={() => setIsModalOpen(true)}
                className="gap-1.5"
              >
                Start Project
                <motion.span
                  animate={{ x: [0, 2, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut', repeatDelay: 2 }}
                >
                  <ArrowRight className="h-4 w-4" />
                </motion.span>
              </Button>
            </div>

            {/* Mobile hamburger */}
            <motion.button
              aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
              className="lg:hidden p-2 rounded-lg hover:bg-surface-raised transition-colors duration-150"
              onClick={() => setIsMobileMenuOpen((v) => !v)}
              whileTap={{ scale: 0.92 }}
            >
              <AnimatePresence mode="wait" initial={false}>
                {isMobileMenuOpen ? (
                  <motion.span
                    key="close"
                    initial={{ rotate: -45, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 45, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    <X className="h-5 w-5 text-foreground" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="menu"
                    initial={{ rotate: 45, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -45, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    <Menu className="h-5 w-5 text-foreground" />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </div>

          {/* Mobile menu */}
          <motion.div
            id="mobile-menu"
            initial="closed"
            animate={isMobileMenuOpen ? 'open' : 'closed'}
            variants={mobileMenuVariants}
            className="lg:hidden overflow-hidden border-t border-border-subtle"
          >
            <div className="py-3 space-y-0.5">
              {NAV_LINKS.map((item, i) => {
                const active = isActive(item.href)
                return (
                  <motion.div key={item.name} custom={i} variants={mobileItemVariants}>
                    <Link
                      href={item.href}
                      aria-current={active ? 'page' : undefined}
                      className={`flex items-center gap-2.5 text-sm font-medium transition-all duration-150 px-3 py-2.5 rounded-lg mx-1 ${
                        active
                          ? 'text-foreground bg-surface-raised'
                          : 'text-text-secondary hover:text-foreground hover:bg-surface'
                      }`}
                    >
                      {active && (
                        <span className="w-1.5 h-1.5 rounded-full bg-primary-orange flex-shrink-0" aria-hidden="true" />
                      )}
                      {item.name}
                    </Link>
                  </motion.div>
                )
              })}
              <div className="pt-3 px-1 pb-1">
                <Button
                  variant="default"
                  size="sm"
                  className="w-full"
                  aria-label="Start a project with MSquare Professionals"
                  onClick={() => {
                    setIsMobileMenuOpen(false)
                    setIsModalOpen(true)
                  }}
                >
                  Start Project
                  <ArrowRight className="ml-1.5 h-4 w-4" />
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.nav>

      {/* Contact modal — rendered outside nav so it overlays everything */}
      <ContactModal open={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  )
}
