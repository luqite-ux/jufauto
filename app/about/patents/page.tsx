import type { Metadata } from 'next'
import { PageHeader } from '@/components/site/page-header'
import { PatentsShowcase } from '@/components/site/patents-showcase'
import { RfqSection } from '@/components/site/rfq-section'
import { COMPANY } from '@/lib/site-data'
import { alternateLanguages } from '@/lib/i18n'

export const metadata: Metadata = {
  title: 'Patents & Intellectual Property',
  alternates: { canonical: '/about/patents', languages: alternateLanguages('/about/patents') },
  description:
    'Official utility model patent, registered industrial control and testing software copyrights, and Class 7 registered trademarks held by Suzhou Industrial Park Jiufeng Automation Technology Co., Ltd. (JUFTECH).',
}

export default function PatentsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Patents & Intellectual Property"
        title="Registered patents, software copyrights and trademarks"
        description={`Official intellectual property certificates registered under ${COMPANY.legalName}, covering welding machinery, industrial control and testing software, and Class 7 equipment trademarks.`}
        crumbs={[
          { label: 'About', href: '/about' },
          { label: 'Patents & IP' },
        ]}
      />

      <PatentsShowcase locale="en" />
      <RfqSection locale="en" />
    </>
  )
}
