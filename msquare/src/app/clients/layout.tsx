import type { Metadata } from 'next'
import { BreadcrumbJsonLd } from '@/components/seo/json-ld'

export const metadata: Metadata = {
  title: 'Our Clients — Brands Growing with MSquare',
  description: 'Meet the businesses that trust MSquare with their digital growth, automation, and technology systems.',
  alternates: { canonical: '/clients' },
}

export default function ClientsLayout({ children }: { children: React.ReactNode }) {
  return <><BreadcrumbJsonLd items={[{ name: 'Our Clients', href: '/clients' }]} />{children}</>
}
