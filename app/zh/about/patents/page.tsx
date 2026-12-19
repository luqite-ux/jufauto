import type { Metadata } from 'next'
import { PageHeader } from '@/components/site/page-header'
import { PatentsShowcase } from '@/components/site/patents-showcase'
import { RfqSection } from '@/components/site/rfq-section'
import { alternateLanguages } from '@/lib/i18n'
import { ZH_COMMON } from '@/lib/messages'

export const metadata: Metadata = {
  title: '专利与知识产权',
  alternates: { canonical: '/zh/about/patents', languages: alternateLanguages('/about/patents') },
  description:
    '展示苏州工业园区九峰自动化技术有限公司（JUFTECH）已登记的实用新型专利、计算机软件著作权及第7类注册商标证书。',
}

export default function ChinesePatentsPage() {
  return (
    <>
      <PageHeader
        locale="zh-CN"
        eyebrow="专利与知识产权"
        title="专利证书、软件著作权与注册商标"
        description={`展示${ZH_COMMON.legalName}名下已获授权与登记的实用新型专利、工业控制与自动化测试软件著作权及第7类商标注册证书。`}
        crumbs={[
          { label: '关于九峰', href: '/zh/about' },
          { label: '专利与知识产权' },
        ]}
      />

      <PatentsShowcase locale="zh-CN" />
      <RfqSection locale="zh-CN" />
    </>
  )
}
