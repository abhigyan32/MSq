import type { Metadata } from 'next'
import { LegalLayout } from '@/components/ui/legal-layout'

export const metadata: Metadata = {
  title: 'Refund Policy | MSquare Professionals',
  description: 'Refund policy for services and project engagements delivered by MSquare Professionals.',
  alternates: { canonical: '/refund-policy' },
  openGraph: {
    title: 'Refund Policy | MSquare Professionals',
    description: 'Refund policy for services and project engagements delivered by MSquare Professionals.',
    url: '/refund-policy',
    type: 'website',
  },
  robots: { index: true, follow: false },
}

const LAST_UPDATED = 'July 2, 2026'
const EMAIL = 'info@msquareprofessionals.com'

const sections = [
  {
    id: 'overview',
    title: 'Overview',
    content:
      'This Refund Policy explains the circumstances under which refunds may be issued for services purchased from MSquare Professionals Pvt. Ltd. All services are provided as custom, project-based engagements and may be subject to specific terms in the signed proposal or statement of work.',
  },
  {
    id: 'refund-eligibility',
    title: 'Refund Eligibility',
    content: (
      <ul>
        <li>Refunds may be considered only if the request is submitted before the project begins or within the refund window stated in the agreement.</li>
        <li>If work has already started, the refund amount may be reduced to reflect the work completed and any non-recoverable costs incurred.</li>
        <li>Advance payments, deposits, or retainer fees are generally non-refundable once the engagement has commenced.</li>
      </ul>
    ),
  },
  {
    id: 'non-refundable-fees',
    title: 'Non-Refundable Fees',
    content:
      'Fees for strategy development, consulting hours, implementation work, software setup, campaign execution, and other completed deliverables are generally non-refundable. Any fees already earned or committed to third-party vendors may also be retained.',
  },
  {
    id: 'refund-process',
    title: 'How Refunds Are Processed',
    content:
      'Approved refunds, if any, will be processed to the original payment method within 10 business days of approval. Depending on the payment provider, additional time may be required for the funds to appear in your account.',
  },
  {
    id: 'contact',
    title: 'Contact Us',
    content:
      'If you believe you are eligible for a refund, please contact us at info@msquareprofessionals.com with your invoice number, payment details, and project summary. We will review the request and respond promptly.',
  },
]

export default function RefundPolicyPage() {
  return (
    <LegalLayout
      label="Legal"
      title="Refund Policy"
      lastUpdated={LAST_UPDATED}
      sections={sections}
    />
  )
}
