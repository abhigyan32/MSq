import type { Metadata } from 'next'
import { LegalLayout } from '@/components/ui/legal-layout'

export const metadata: Metadata = {
  title: 'Return Policy | MSquare Professionals',
  description: 'Return policy for services and digital deliverables provided by MSquare Professionals.',
  alternates: { canonical: '/return-policy' },
  openGraph: {
    title: 'Return Policy | MSquare Professionals',
    description: 'Return policy for services and digital deliverables provided by MSquare Professionals.',
    url: '/return-policy',
    type: 'website',
  },
  robots: { index: true, follow: false },
}

const COMPANY = 'MSquare Professionals Pvt. Ltd.'
const EMAIL = 'info@msquareprofessionals.com'
const LAST_UPDATED = 'July 2, 2026'

const sections = [
  {
    id: 'overview',
    title: 'Overview',
    content:
      'This Return Policy outlines how requests for returns or cancellation of services are handled by MSquare Professionals Pvt. Ltd. Because we primarily provide custom digital services, strategy, software, and marketing solutions, returns are generally limited to cancellation of a new engagement before work begins or when a specific return term is expressly stated in a signed proposal, statement of work, or invoice.',
  },
  {
    id: 'when-returns-apply',
    title: 'When Returns Apply',
    content: (
      <ul>
        <li>Requests made before work begins on a new project may be considered for cancellation.</li>
        <li>Returns may apply where the service is materially not as described in the agreed scope of work.</li>
        <li>Any return request must be made in writing and include the project name, date of purchase, and reason for the request.</li>
      </ul>
    ),
  },
  {
    id: 'non-returnable',
    title: 'Non-Returnable Situations',
    content:
      'Once work has commenced, deliverables have been provided, or a project has entered the implementation phase, the service is generally considered non-returnable unless otherwise agreed in writing. This includes custom strategy, consulting, software development, automation setup, design, campaign execution, and other tailored services.',
  },
  {
    id: 'how-to-request',
    title: 'How to Request a Return',
    content:
      'To request a return or cancellation, please email us at info@msquareprofessionals.com with your project details and the reason for your request. We will review the request and respond within 5 to 7 business days.',
  },
  {
    id: 'resolution',
    title: 'Resolution',
    content:
      'If a return request is approved, we may offer a credit, rescheduling, or a partial refund depending on the stage of the project, the work completed, and the terms specified in the agreement. Any refund, if approved, will be processed using the original payment method and may take up to 10 business days to reflect.',
  },
  {
    id: 'contact',
    title: 'Contact Us',
    content:
      'If you have questions about this Return Policy, contact us at info@msquareprofessionals.com or write to us at SCO 40, 4th Floor, Civil Line, Sector 15, Gurugram, Haryana 122002, India.',
  },
]

export default function ReturnPolicyPage() {
  return (
    <LegalLayout
      label="Legal"
      title="Return Policy"
      lastUpdated={LAST_UPDATED}
      sections={sections.map((section) => ({ ...section, content: section.content }))}
    />
  )
}
