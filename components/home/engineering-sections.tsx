import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Reveal } from '@/components/site/reveal'
import { SectionHeading } from '@/components/site/section-heading'
import { IconTile, SiteIcon } from '@/components/site/site-icon'
import { Workflow } from '@/components/site/workflow'
import { CAPABILITIES, EVIDENCE, FACTS, SOLUTIONS, type Product } from '@/lib/site-data'
import { btnOutline, btnSignal } from '@/lib/ui'
import { cn } from '@/lib/utils'
import { CASE_STUDIES } from '@/content/juftech-content.mjs'
import { localePath, type Locale } from '@/lib/i18n'
import { CAPABILITIES_ZH, CASE_STUDIES_ZH, EVIDENCE_ZH, FACTS_ZH, SOLUTIONS_ZH } from '@/lib/messages'

export function CapabilityGrid({ titleId = 'capabilities-title', heading = true, locale = 'en' }: { titleId?: string; heading?: boolean; locale?: Locale }) {
  const zh = locale === 'zh-CN'
  return (
    <section aria-labelledby={titleId} className="py-16 md:py-24">
      <div className="wrap">
        {heading ? (
          <div id={titleId}>
            <SectionHeading
              eyebrow={zh ? '工程与集成' : 'Engineering & integration'}
              title={zh ? '机械、锁付、供料与控制协同设计' : 'Mechanics, tightening, feeding and control engineered as one system'}
              description={zh ? '六项能力覆盖从工件图纸到集成工作站或生产线的主要环节。' : 'Six capability areas cover the path from a part drawing to an integrated station or line.'}
              action={
                <Link href={localePath('/capabilities', locale)} className={cn(btnOutline, 'self-start md:self-auto')}>
                  {zh ? '查看能力概览' : 'Capabilities overview'}
                  <ArrowRight className="size-4" strokeWidth={1.75} aria-hidden="true" />
                </Link>
              }
            />
          </div>
        ) : (
          <h2 id={titleId} className="sr-only">
            {zh ? '工程与系统集成能力' : 'Engineering and integration capability areas'}
          </h2>
        )}
        <ul className={cn('grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-3', heading && 'mt-10')}>
          {(zh ? CAPABILITIES_ZH : CAPABILITIES).map((item, i) => (
            <Reveal as="li" key={item.title} index={i % 3} className="bg-white p-6 transition-colors duration-200 hover:bg-accent/60 md:p-7">
              <IconTile name={item.icon} />
              <h3 className="mt-5 text-lg font-semibold text-ink">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function ProcessSection({ titleId = 'process-title', locale = 'en' }: { titleId?: string; locale?: Locale }) {
  const zh = locale === 'zh-CN'
  return (
    <section aria-labelledby={titleId} className="border-y border-border bg-stage py-16 md:py-24">
      <div className="wrap">
        <div id={titleId}>
          <SectionHeading
            eyebrow={zh ? '项目流程' : 'Project workflow'}
            title={zh ? '从需求沟通到交付支持的五个步骤' : 'From requirement to delivery support in five controlled steps'}
            description={zh ? '展示自动化项目在工程团队中的主要推进环节。' : 'A signal-line view of how an automation project moves through our engineering team.'}
          />
        </div>
        <Reveal className="mt-12">
          <Workflow locale={locale} />
        </Reveal>
      </div>
    </section>
  )
}

export function EvidenceSection({ locale = 'en' }: { locale?: Locale } = {}) {
  const zh = locale === 'zh-CN'
  return (
    <section aria-labelledby="evidence-title" className="py-16 md:py-24">
      <div className="wrap">
        <div id="evidence-title">
          <SectionHeading
            eyebrow={zh ? '制造实景' : 'Manufacturing evidence'}
            title={zh ? '设备、控制柜与大型加工资源' : 'Equipment, control cabinets and heavy machining in view'}
            description={zh ? '展示与九峰项目相关的设备与加工资源。' : 'Equipment and machining resources associated with JUFTECH projects.'}
          />
        </div>
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {(zh ? EVIDENCE_ZH : EVIDENCE).map((item, i) => (
            <Reveal as="li" key={item.src} index={i} className="h-full">
              <figure className="h-full overflow-hidden rounded-lg border border-border bg-white">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={item.src || '/placeholder.svg'}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 768px) 380px, 94vw"
                    className="object-cover transition-transform duration-300 hover:scale-[1.02]"
                  />
                </div>
                <figcaption className="border-t border-border px-4 py-3 text-sm text-ink">{item.caption}</figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function SolutionsPreview({ detailed = false, products = [], limit, locale = 'en' }: { detailed?: boolean; products?: Product[]; limit?: number; locale?: Locale }) {
  const zh = locale === 'zh-CN'
  const sourceItems = (zh ? SOLUTIONS_ZH : SOLUTIONS) as unknown as typeof SOLUTIONS
  const items = typeof limit === 'number' ? sourceItems.slice(0, limit) : sourceItems
  return (
    <section aria-labelledby="solutions-title" className={cn('py-16 md:py-24', !detailed && 'border-y border-border bg-muted')}>
      <div className="wrap">
        {!detailed ? (
          <div id="solutions-title">
            <SectionHeading
              eyebrow={zh ? '应用与解决方案' : 'Applications & solutions'}
              title={zh ? '由产品体系组合形成的应用方案' : 'Application areas built from the catalogue'}
              description={zh ? '展示不同产品分类在实际系统中的典型组合方式。' : 'Typical ways the product families combine into working systems.'}
              action={
                <Link href={localePath('/solutions', locale)} className={cn(btnOutline, 'self-start md:self-auto')}>
                  {zh ? '全部解决方案' : 'All solutions'}
                  <ArrowRight className="size-4" strokeWidth={1.75} aria-hidden="true" />
                </Link>
              }
            />
          </div>
        ) : (
          <h2 id="solutions-title" className="sr-only">
            {zh ? '解决方案领域' : 'Solution areas'}
          </h2>
        )}
        <ul className={cn('grid gap-5 md:grid-cols-2 lg:grid-cols-3', !detailed && 'mt-10')}>
          {items.map((item, i) => {
            const product = products.find((entry) => entry.slug === item.imageProductSlug && entry.images?.[0])
              ?? products.find((entry) => item.familySlugs.includes(entry.familySlug) && entry.images?.[0])
            const image = item.image ?? product?.images?.[0]
            return (
            <Reveal as="li" key={item.slug} index={i % 3} className="h-full">
              <article id={item.slug} className="flex h-full scroll-mt-28 flex-col overflow-hidden rounded-lg border border-border bg-white transition-[border-color,box-shadow] duration-200 hover:border-primary hover:shadow-[0_16px_36px_-22px_rgba(10,74,158,0.55)]">
                {image ? <div className="relative aspect-[16/10] overflow-hidden">
                  <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1024px) 380px, (min-width: 768px) 50vw, 94vw" className="object-cover transition-transform duration-300 hover:scale-[1.02]" />
                </div> : null}
                <div className="flex flex-1 flex-col border-t border-border p-6">
                <div className="flex items-center gap-3"><IconTile name={item.icon} /><h3 className="text-lg font-semibold text-ink">{item.title}</h3></div>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                <ul className="mt-4 space-y-2 border-t border-border pt-4 text-sm text-ink">
                  {item.points.map((point) => (
                    <li key={point} className="flex gap-2.5">
                      <span className="mt-2 size-1.5 shrink-0 rounded-sm bg-signal" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
                {detailed && (
                  <Link
                    href={localePath(`/products?family=${item.familySlugs[0]}`, locale)}
                    className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-primary transition-colors duration-200 hover:text-[#083c82]"
                  >
                    {zh ? '相关产品' : 'Related products'}
                    <ArrowRight className="size-4" strokeWidth={1.75} aria-hidden="true" />
                  </Link>
                )}
                </div>
              </article>
            </Reveal>
          )})}
        </ul>
      </div>
    </section>
  )
}

export function CaseStudiesSection({ products = [], limit, locale = 'en' }: { products?: Product[]; limit?: number; locale?: Locale }) {
  const zh = locale === 'zh-CN'
  const sourceItems = zh ? CASE_STUDIES_ZH : CASE_STUDIES
  const items = typeof limit === 'number' ? sourceItems.slice(0, limit) : sourceItems
  return (
    <section aria-labelledby="case-studies-title" className="border-y border-border bg-stage py-16 md:py-24">
      <div className="wrap">
        <div id="case-studies-title">
          <SectionHeading
            eyebrow={zh ? '项目类型' : 'Selected project types'}
            title={zh ? '代表性自动化项目' : 'Representative automation projects'}
            description={zh ? '从已有工程项目中整理公开可展示的工艺流程与九峰工作范围。' : 'Selected scopes from delivered engineering work, showing the process and JUFTECH contribution at a level suitable for public review.'}
          />
        </div>
        <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item, index) => {
            const product = products.find((entry) => entry.slug === item.productSlug)
            const image = product?.images?.[0]
            return (
            <Reveal as="li" key={item.title} index={index % 3} className="h-full">
              <article className="flex h-full flex-col overflow-hidden rounded-lg border border-border bg-white">
                {image ? <div className="relative aspect-[16/10] bg-white">
                  <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1024px) 380px, (min-width: 768px) 50vw, 94vw" className="object-contain p-4" />
                </div> : null}
                <div className="flex flex-1 flex-col border-t border-border p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">{item.sector}</p>
                <h3 className="mt-3 text-lg font-semibold text-ink">{item.title}</h3>
                <p className="mt-5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">{zh ? '工艺流程' : 'Process'}</p>
                <ul className="mt-2 space-y-2 text-sm text-ink">{item.process.map((value) => <li key={value}>• {value}</li>)}</ul>
                <p className="mt-5 border-t border-border pt-4 text-xs font-semibold uppercase tracking-wide text-muted-foreground">{zh ? '九峰工作范围' : 'JUFTECH scope'}</p>
                <ul className="mt-2 space-y-2 text-sm text-ink">{item.scope.map((value) => <li key={value}>• {value}</li>)}</ul>
                </div>
              </article>
            </Reveal>
          )})}
        </ul>
      </div>
    </section>
  )
}

export function FactsBand({ locale = 'en' }: { locale?: Locale } = {}) {
  const zh = locale === 'zh-CN'
  return (
    <section aria-labelledby="facts-title" className="bg-primary py-14 text-white md:py-20">
      <div className="wrap">
        <div id="facts-title">
          <SectionHeading
            tone="dark"
            eyebrow={zh ? '已核实企业信息' : 'Verified company facts'}
            title={zh ? '扎根苏州工业园区，始于2014年' : 'Suzhou Industrial Park, since 2014'}
            description={zh ? '简要展示企业与运营规模，进一步的能力信息可在项目沟通中提供。' : 'A concise view of the company and its operating scale. Further capacity data is shared during project discussions.'}
          />
        </div>
        <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-white/20 bg-white/20 lg:grid-cols-4">
          {(zh ? FACTS_ZH : FACTS).map((fact, i) => (
            <Reveal key={fact.label} index={i} className="bg-primary p-4 sm:p-6">
              <dt className="flex items-center gap-2 text-sm text-white/85">
                <SiteIcon name={i === 0 ? 'workflow' : i === 1 ? 'factory' : i === 2 ? 'layers' : 'cog'} className="size-4 text-signal" />
                {fact.label}
              </dt>
              <dd className="mt-3 font-mono text-2xl font-medium tabular-nums text-white sm:text-4xl">{fact.value}</dd>
              <dd className="mt-2 text-sm text-white/80">{fact.note}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  )
}

export function TextileUpgradeSpotlight({ locale = 'en' }: { locale?: Locale } = {}) {
  const zh = locale === 'zh-CN'
  const industries = zh
    ? [
        {
          step: '01',
          title: '汽车零部件产线升级',
          text: '产线安全回路升级（ISO13849）、伺服压装、自动拧紧模组、激光打码 SN 全链路追溯、工装快换混线升级。',
          focus: '精益落地：节拍平衡、Poka-Yoke 防错、TPM 设备维护，降低停机损失。',
        },
        {
          step: '02',
          title: '3C 电子自动化产线升级',
          text: '小型机械手上下料、自动点胶 / 焊锡、视觉外观检测、FT 功能自动化测试、扫码数据采集。',
          focus: '精益重点：SMED 快速换线、线体平衡、减少人工重复作业。',
        },
        {
          step: '03',
          title: '光伏产线自动化升级',
          text: '真空自动上下料、EL 缺陷视觉检测、SECS/GEM 设备联网、产线批次追溯，减少碎片与异物污染。',
          focus: '精益目标：减少 WIP 在制品，降低批量报废风险。',
        },
        {
          step: '04',
          title: '新能源锂电 / 储能产线升级',
          text: '满足防爆、防腐、消防联动与全流程强制追溯；覆盖极片裁切、卷绕叠片自动化升级、电芯外观视觉分选、电压内阻自动测试及 SN 码绑定工艺数据。',
          focus: '精益管控：防混料、严控工艺波动，降低电芯报废率。',
        },
        {
          step: '05',
          title: '纺织设备自动化升级',
          text: '应对高温、高湿、粉尘车间环境，实施老织机与染整设备通讯升级、布面疵点视觉检测、筒纱 AGV 转运及上位机 OEE 产量监控。',
          focus: '电控适配：IP54 防护电控柜、防尘除湿，Modbus 对接老旧纺织单机。',
        },
      ]
    : [
        {
          step: '01',
          title: 'Automotive Parts Line Upgrades',
          text: 'Safety circuit upgrades (ISO 13849), servo pressing, automatic tightening modules, laser SN full-chain traceability and quick-change mixed-model tooling.',
          focus: 'Lean focus: takt-time balancing, Poka-Yoke error-proofing and TPM maintenance to reduce downtime.',
        },
        {
          step: '02',
          title: '3C Electronics Automation Line Upgrades',
          text: 'Compact robotic loading/unloading, automated dispensing and soldering, visual surface inspection, automated FT functional testing and barcode data capture.',
          focus: 'Lean focus: SMED fast changeover, line balancing and reduced repetitive manual handling.',
        },
        {
          step: '03',
          title: 'Photovoltaic Line Automation Upgrades',
          text: 'Vacuum automatic loading/unloading, EL defect vision inspection, SECS/GEM equipment networking and batch traceability to minimize breakage and contamination.',
          focus: 'Lean goal: lower WIP inventory and reduce batch scrap risk.',
        },
        {
          step: '04',
          title: 'Lithium Battery & Energy Storage Line Upgrades',
          text: 'Built for explosion-proof, anti-corrosion and fire-interlock requirements with full traceability: electrode cutting, winding/stacking automation, cell vision sorting, OCV/IR testing and SN process binding.',
          focus: 'Lean control: mix-up prevention and tighter process control to lower cell scrap rates.',
        },
        {
          step: '05',
          title: 'Textile Equipment Automation Upgrades',
          text: 'Engineered for high-temperature, humid and dusty workshops: legacy loom and dyeing machine communication upgrades, fabric defect vision inspection, bobbin AGV transport and host OEE monitoring.',
          focus: 'Electrical adaptation: IP54 dust- and moisture-protected control cabinets with Modbus integration for legacy standalone machines.',
        },
      ]

  return (
    <section id="production-line-upgrade-spotlight" aria-labelledby="line-upgrade-title" className="scroll-mt-24 border-y border-border bg-stage py-16 md:py-24">
      <div className="wrap">
        <div className="max-w-4xl">
          <Reveal>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-signal-ink">
              {zh ? '核心主推 · 自动化产线升级与精益生产' : 'Core Focus · Production Line Automation & Lean Upgrades'}
            </p>
            <h2 id="line-upgrade-title" className="mt-3 text-2xl font-semibold leading-tight text-ink sm:text-3xl lg:text-4xl">
              {zh ? '自动化产线升级｜精益生产升级 一站式解决方案' : 'Production Line Automation & Lean Manufacturing One-Stop Solutions'}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              {zh
                ? '针对汽车零部件、3C 电子、光伏、新能源锂电、纺织设备老产线模块化升级，提供存量产线精益诊断、电控升级、数字化采集，工厂落地交付。'
                : 'Modular automation upgrades for existing production lines across automotive parts, 3C electronics, photovoltaics, lithium battery / energy storage and textile equipment—covering lean assessment, electrical control upgrades, digital data collection and factory delivery.'}
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link href={localePath('/contact?product=production-line-upgrade#rfq', locale)} className={btnSignal}>
                {zh ? '咨询产线升级方案' : 'Discuss Line Upgrade Solution'}
                <ArrowRight className="size-4" strokeWidth={1.75} aria-hidden="true" />
              </Link>
              <Link href={localePath('/products?family=outsourcing-services-for-control-software-plc-labview-c', locale)} className={btnOutline}>
                {zh ? '查看控制软件与电柜服务' : 'Control Software & Cabinets'}
              </Link>
            </div>
          </Reveal>
        </div>

        <ol className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {industries.map((item, i) => (
            <Reveal as="li" key={item.step} index={i % 3} className="flex h-full flex-col rounded-lg border border-border bg-white p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-md bg-primary font-mono text-xs font-semibold text-white">
                  {item.step}
                </span>
                <h3 className="text-base font-semibold text-ink sm:text-lg">{item.title}</h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
              <p className="mt-auto border-t border-border pt-3.5 text-xs font-medium leading-relaxed text-ink">
                {item.focus}
              </p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function HomeCta() {
  return (
    <Link href="/contact#rfq" className={btnSignal}>
      Start an RFQ
    </Link>
  )
}
