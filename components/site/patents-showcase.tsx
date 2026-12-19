'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import { Award, ChevronLeft, ChevronRight, Code2, FileCheck2, ShieldCheck, X, ZoomIn } from 'lucide-react'
import { Reveal } from '@/components/site/reveal'
import { CERTIFICATES, type CertificateCategory, type CertificateItem } from '@/lib/patents-data'
import type { Locale } from '@/lib/i18n'
import { cn } from '@/lib/utils'

type FilterKey = 'all' | CertificateCategory

const CATEGORY_META: Record<
  CertificateCategory,
  {
    label: Record<Locale, string>
    short: Record<Locale, string>
    icon: typeof Award
  }
> = {
  patent: {
    label: { en: 'Utility Model Patents', 'zh-CN': '实用新型专利' },
    short: { en: 'Patent', 'zh-CN': '专利证书' },
    icon: Award,
  },
  copyright: {
    label: { en: 'Software Copyrights', 'zh-CN': '软件著作权' },
    short: { en: 'Software Copyright', 'zh-CN': '软件著作权' },
    icon: Code2,
  },
  trademark: {
    label: { en: 'Registered Trademarks', 'zh-CN': '商标注册证' },
    short: { en: 'Trademark', 'zh-CN': '商标注册证' },
    icon: ShieldCheck,
  },
}

export function PatentsShowcase({ locale = 'en' }: { locale?: Locale }) {
  const zh = locale === 'zh-CN'
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all')
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

  const counts = useMemo(
    () => ({
      all: CERTIFICATES.length,
      patent: CERTIFICATES.filter((c) => c.category === 'patent').length,
      copyright: CERTIFICATES.filter((c) => c.category === 'copyright').length,
      trademark: CERTIFICATES.filter((c) => c.category === 'trademark').length,
    }),
    [],
  )

  const visibleItems = useMemo(
    () => (activeFilter === 'all' ? CERTIFICATES : CERTIFICATES.filter((c) => c.category === activeFilter)),
    [activeFilter],
  )

  const selectedItem: CertificateItem | null =
    selectedIndex !== null && selectedIndex >= 0 && selectedIndex < visibleItems.length
      ? visibleItems[selectedIndex]
      : null

  const closeModal = useCallback(() => setSelectedIndex(null), [])
  const showPrev = useCallback(() => {
    setSelectedIndex((idx) => {
      if (idx === null || visibleItems.length === 0) return null
      return (idx - 1 + visibleItems.length) % visibleItems.length
    })
  }, [visibleItems.length])
  const showNext = useCallback(() => {
    setSelectedIndex((idx) => {
      if (idx === null || visibleItems.length === 0) return null
      return (idx + 1) % visibleItems.length
    })
  }, [visibleItems.length])

  useEffect(() => {
    if (selectedIndex === null) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeModal()
      else if (event.key === 'ArrowLeft') showPrev()
      else if (event.key === 'ArrowRight') showNext()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [selectedIndex, closeModal, showPrev, showNext])

  const filters: { key: FilterKey; label: string; count: number }[] = [
    { key: 'all', label: zh ? '全部证书' : 'All Certificates', count: counts.all },
    { key: 'patent', label: CATEGORY_META.patent.label[locale], count: counts.patent },
    { key: 'copyright', label: CATEGORY_META.copyright.label[locale], count: counts.copyright },
    { key: 'trademark', label: CATEGORY_META.trademark.label[locale], count: counts.trademark },
  ]

  const stats = [
    {
      value: String(counts.all),
      label: zh ? '已登记知识产权总量' : 'Registered IP Certificates',
      icon: FileCheck2,
    },
    {
      value: String(counts.patent),
      label: zh ? '实用新型专利' : 'Utility Model Patent',
      icon: Award,
    },
    {
      value: String(counts.copyright),
      label: zh ? '计算机软件著作权' : 'Software Copyrights',
      icon: Code2,
    },
    {
      value: String(counts.trademark),
      label: zh ? '第7类注册商标' : 'Class 7 Trademarks',
      icon: ShieldCheck,
    },
  ]

  return (
    <>
      <section aria-label={zh ? '知识产权概览' : 'Intellectual property summary'} className="border-b border-border bg-white">
        <div className="wrap py-10 md:py-12">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
            {stats.map((stat, idx) => {
              const Icon = stat.icon
              return (
                <Reveal key={stat.label} index={idx}>
                  <div className="flex h-full items-start gap-3.5 rounded-lg border border-border bg-stage/70 p-4 sm:p-5">
                    <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                      <Icon className="size-5" strokeWidth={1.6} aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-2xl font-semibold tracking-tight text-ink sm:text-3xl">{stat.value}</p>
                      <p className="mt-1 text-xs leading-snug text-muted-foreground sm:text-sm">{stat.label}</p>
                    </div>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <section aria-labelledby="certificates-heading" className="py-14 md:py-20">
        <div className="wrap">
          <div className="flex flex-col gap-5 border-b border-border pb-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-signal-ink">
                <span className="mr-2 inline-block h-0.5 w-6 -translate-y-[3px] bg-signal align-middle" aria-hidden="true" />
                {zh ? '官方证书档案' : 'Official Registry Archive'}
              </p>
              <h2 id="certificates-heading" className="mt-2 text-2xl font-semibold text-ink sm:text-3xl">
                {zh ? '专利、软著与商标证书' : 'Patents, Software Copyrights & Trademarks'}
              </h2>
            </div>

            <div
              role="tablist"
              aria-label={zh ? '按证书类型筛选' : 'Filter certificates by category'}
              className="flex flex-wrap gap-2"
            >
              {filters.map((filter) => {
                const active = activeFilter === filter.key
                return (
                  <button
                    key={filter.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setActiveFilter(filter.key)
                      setSelectedIndex(null)
                    }}
                    className={cn(
                      'inline-flex items-center gap-2 rounded-md border px-3.5 py-2 text-sm font-medium transition-colors duration-200',
                      active
                        ? 'border-primary bg-primary text-white shadow-xs'
                        : 'border-border bg-white text-ink/85 hover:border-primary/50 hover:bg-accent hover:text-primary',
                    )}
                  >
                    <span>{filter.label}</span>
                    <span
                      className={cn(
                        'rounded px-1.5 py-0.5 font-mono text-xs',
                        active ? 'bg-white/20 text-white' : 'bg-muted text-muted-foreground',
                      )}
                    >
                      {filter.count}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleItems.map((item, idx) => {
              const catMeta = CATEGORY_META[item.category]
              return (
                <Reveal key={item.id} index={idx % 3} className="h-full">
                  <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-white transition-all duration-200 hover:border-primary/40 hover:shadow-md">
                    <button
                      type="button"
                      onClick={() => setSelectedIndex(idx)}
                      aria-label={
                        zh
                          ? `放大查看 ${item.title['zh-CN']}`
                          : `View full certificate: ${item.title.en}`
                      }
                      className="relative aspect-[3/4] w-full overflow-hidden border-b border-border bg-stage p-3 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring"
                    >
                      <img
                        src={item.imageUrl}
                        alt={item.title[locale]}
                        width={item.width}
                        height={item.height}
                        loading={idx < 3 ? 'eager' : 'lazy'}
                        decoding="async"
                        className="h-full w-full object-contain transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                      />
                      <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-md border border-border/80 bg-white/95 px-2.5 py-1 text-xs font-medium text-ink shadow-xs backdrop-blur-xs transition-colors duration-200 group-hover:border-primary group-hover:text-primary">
                        <ZoomIn className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
                        {zh ? '点击放大' : 'Inspect'}
                      </span>
                    </button>

                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="inline-flex items-center rounded bg-accent px-2 py-0.5 font-mono font-medium text-primary">
                          {catMeta.short[locale]}
                        </span>
                        <span className="font-mono text-muted-foreground">{item.issuedDate}</span>
                      </div>

                      <h3 className="mt-3 text-base font-semibold leading-snug text-ink">
                        {item.title[locale]}
                      </h3>

                      <dl className="mt-3 space-y-1.5 text-xs text-muted-foreground">
                        <div className="flex flex-wrap items-baseline gap-x-2">
                          <dt className="shrink-0 font-medium text-ink/75">{item.numberLabel[locale]}:</dt>
                          <dd className="font-mono text-ink">{item.numberValue}</dd>
                        </div>
                        {item.secondaryNumber && (
                          <div className="text-muted-foreground">{item.secondaryNumber[locale]}</div>
                        )}
                        {item.validUntil && (
                          <div className="flex flex-wrap items-baseline gap-x-2">
                            <dt className="shrink-0 font-medium text-ink/75">{zh ? '有效期至' : 'Valid Until'}:</dt>
                            <dd className="font-mono text-ink">{item.validUntil}</dd>
                          </div>
                        )}
                      </dl>

                      {item.scope && (
                        <p className="mt-3 line-clamp-3 text-xs leading-relaxed text-muted-foreground">
                          {item.scope[locale]}
                        </p>
                      )}

                      <div className="mt-auto flex items-center justify-between gap-3 border-t border-border pt-4 text-xs">
                        <span className="truncate text-muted-foreground" title={item.authority[locale]}>
                          {item.authority[locale]}
                        </span>
                        <button
                          type="button"
                          onClick={() => setSelectedIndex(idx)}
                          className="shrink-0 font-medium text-primary transition-colors hover:text-signal-ink"
                        >
                          {zh ? '查看大图' : 'View'}
                        </button>
                      </div>
                    </div>
                  </article>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificate-lightbox-title"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/85 p-3 backdrop-blur-xs sm:p-6"
          onClick={closeModal}
        >
          <div
            className="relative flex max-h-[94vh] w-full max-w-4xl flex-col overflow-hidden rounded-lg border border-white/15 bg-white shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-border px-4 py-3 sm:px-6 sm:py-4">
              <div className="min-w-0">
                <p className="font-mono text-xs text-signal-ink">
                  {CATEGORY_META[selectedItem.category].short[locale]} · {selectedIndex !== null ? `${selectedIndex + 1} / ${visibleItems.length}` : ''}
                </p>
                <h3 id="certificate-lightbox-title" className="mt-0.5 text-base font-semibold leading-snug text-ink sm:text-lg">
                  {selectedItem.title[locale]}
                </h3>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label={zh ? '关闭证书预览' : 'Close certificate preview'}
                className="inline-flex size-9 shrink-0 items-center justify-center rounded-md border border-border text-ink transition-colors hover:border-primary hover:bg-accent hover:text-primary"
              >
                <X className="size-4" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>

            <div className="relative flex flex-1 items-center justify-center overflow-auto bg-stage p-3 sm:p-6">
              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label={zh ? '上一张证书' : 'Previous certificate'}
                    className="absolute left-3 top-1/2 z-10 inline-flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-white/95 text-ink shadow-md transition-colors hover:border-primary hover:text-primary"
                  >
                    <ChevronLeft className="size-5" strokeWidth={1.75} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label={zh ? '下一张证书' : 'Next certificate'}
                    className="absolute right-3 top-1/2 z-10 inline-flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-white/95 text-ink shadow-md transition-colors hover:border-primary hover:text-primary"
                  >
                    <ChevronRight className="size-5" strokeWidth={1.75} aria-hidden="true" />
                  </button>
                </>
              )}

              <img
                src={selectedItem.imageUrl}
                alt={selectedItem.title[locale]}
                width={selectedItem.width}
                height={selectedItem.height}
                className="max-h-[70vh] w-auto max-w-full rounded border border-border/60 bg-white object-contain shadow-xs"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-border bg-white px-4 py-3 text-xs text-muted-foreground sm:px-6">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                <span>
                  <strong className="font-medium text-ink">{selectedItem.numberLabel[locale]}:</strong>{' '}
                  <span className="font-mono text-ink">{selectedItem.numberValue}</span>
                </span>
                <span>
                  <strong className="font-medium text-ink">{zh ? '发证/注册日期' : 'Issued'}:</strong>{' '}
                  <span className="font-mono text-ink">{selectedItem.issuedDate}</span>
                </span>
                {selectedItem.validUntil && (
                  <span>
                    <strong className="font-medium text-ink">{zh ? '有效期至' : 'Valid Until'}:</strong>{' '}
                    <span className="font-mono text-ink">{selectedItem.validUntil}</span>
                  </span>
                )}
              </div>
              <span className="text-muted-foreground">{selectedItem.authority[locale]}</span>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
