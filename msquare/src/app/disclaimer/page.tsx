import type { Metadata } from 'next'
import { LegalLayout } from '@/components/ui/legal-layout'

export const metadata: Metadata = {
  title: 'Disclaimer | MSquare Professionals',
  description: 'Disclaimer for the website and services of MSquare Professionals Pvt. Ltd.',
  alternates: { canonical: '/disclaimer' },
  openGraph: {
    title: 'Disclaimer | MSquare Professionals',
    description: 'Disclaimer for the website and services of MSquare Professionals Pvt. Ltd.',
    url: '/disclaimer',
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
      'The information available on this website is provided for general informational purposes only. While we strive to keep the content accurate and up to date, MSquare Professionals Pvt. Ltd. makes no guarantees that the information will always be complete, current, or error-free.',
  },
  {
    id: 'no-warranty',
    title: 'No Warranty',
    content:
      'The website, its content, and any services mentioned are provided on an “as is” and “as available” basis. We disclaim all warranties, express or implied, including warranties of merchantability, fitness for a particular purpose, accuracy, reliability, and non-infringement.',
  },
  {
    id: 'results',
    title: 'No Guaranteed Results',
    content:
      'Any examples, case studies, forecasts, or performance claims on this website are illustrative only. We do not guarantee specific results such as leads, conversions, ranking improvements, revenue growth, or return on investment from our services.',
  },
  {
    id: 'third-party',
    title: 'Third-Party Content and Links',
    content:
      'This website may include links to third-party websites, platforms, tools, or content. We are not responsible for the accuracy, legality, or practices of such third parties, and you access them at your own discretion.',
  },
  {
    id: 'limitation',
    title: 'Limitation of Liability',
    content:
      'To the fullest extent permitted by law, MSquare Professionals shall not be liable for any direct, indirect, incidental, consequential, or punitive damages arising from your use of this website or its services, including loss of data, business interruption, or loss of opportunities.',
  },
  {
    id: 'contact',
    title: 'Contact Us',
    content:
      'If you have questions about this Disclaimer, please contact us at info@msquareprofessionals.com.',
  },
]

export default function DisclaimerPage() {
  return (
    <LegalLayout
      label="Legal"
      title="Disclaimer"
      lastUpdated={LAST_UPDATED}
      sections={sections}
    />
  )
}
