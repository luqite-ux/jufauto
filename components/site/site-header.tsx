'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname, useSearchParams } from 'next/navigation'
import { ArrowRight, ChevronDown, Mail, MapPin, Menu, Phone } from 'lucide-react'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { LogoLink } from '@/components/site/logo'
import { COMPANY, NAV_LINKS } from '@/lib/site-data'
import { btnSignal } from '@/lib/ui'
import { cn } from '@/lib/utils'
import { localeFromPath, localePath } from '@/lib/i18n'
import { NAV_LINKS_ZH, ZH_COMMON } from '@/lib/messages'

type NavSubItem = {
  href: string
  label: string
  description: string
}

const ABOUT_SUBMENU: Record<'en' | 'zh-CN', readonly NavSubItem[]> = {
  en: [
    {
      href: '/about',
      label: 'Company Overview',
      description: 'History, workshops and engineering profile',
    },
    {
      href: '/about/patents',
      label: 'Patents & IP',
      description: 'Utility patent, software copyrights & trademarks',
    },
  ],
  'zh-CN': [
    {
      href: '/about',
      label: '企业简介',
      description: '公司概况、厂区车间与工程团队',
    },
    {
      href: '/about/patents',
      label: '专利与知识产权',
      description: '实用新型专利、软件著作权与注册商标',
    },
  ],
}

function isActive(pathname: string, href: string) {
  return href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`)
}

function isExactActive(pathname: string, href: string) {
  return pathname === href
}

export function SiteHeader() {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const locale = localeFromPath(pathname)
  const chinese = locale === 'zh-CN'
  const navLinks = chinese ? NAV_LINKS_ZH : NAV_LINKS
  const aboutSubmenu = ABOUT_SUBMENU[locale]
  const translatedPath = localePath(pathname, chinese ? 'en' : 'zh-CN')
  const switchHref = searchParams.size ? `${translatedPath}?${searchParams.toString()}` : translatedPath
  const [open, setOpen] = useState(false)
  const [aboutHoverOpen, setAboutHoverOpen] = useState(false)
  const [aboutPinnedOpen, setAboutPinnedOpen] = useState(false)
  const aboutMenuOpen = aboutHoverOpen || aboutPinnedOpen
  const [mobileAboutOpen, setMobileAboutOpen] = useState(() => isActive(pathname, localePath('/about', locale)))
  const aboutDropdownRef = useRef<HTMLDivElement | null>(null)

  const closeAboutMenu = () => {
    setAboutHoverOpen(false)
    setAboutPinnedOpen(false)
  }

  useEffect(() => {
    setAboutHoverOpen(false)
    setAboutPinnedOpen(false)
    if (isActive(pathname, localePath('/about', locale))) {
      setMobileAboutOpen(true)
    }
  }, [pathname, locale])

  useEffect(() => {
    if (!aboutMenuOpen) return
    const handlePointerDown = (event: MouseEvent) => {
      if (aboutDropdownRef.current && !aboutDropdownRef.current.contains(event.target as Node)) {
        setAboutHoverOpen(false)
        setAboutPinnedOpen(false)
      }
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setAboutHoverOpen(false)
        setAboutPinnedOpen(false)
      }
    }
    document.addEventListener('mousedown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [aboutMenuOpen])

  return (
    <>
      <div className="hidden bg-ink text-white md:block">
        <div className="wrap flex h-9 items-center justify-between text-xs">
          <p className="flex items-center gap-2 text-white/85">
            <MapPin className="size-3.5 text-signal" strokeWidth={1.5} aria-hidden="true" />
            {chinese ? ZH_COMMON.address : COMPANY.address}
          </p>
          <div className="flex items-center gap-5">
            <a
              href={`mailto:${COMPANY.email}`}
              className="flex items-center gap-1.5 text-white/90 transition-colors duration-200 hover:text-signal"
            >
              <Mail className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
              {COMPANY.email}
            </a>
            {COMPANY.phones.map((phone) => (
              <a
                key={phone.href}
                href={phone.href}
                className="flex items-center gap-1.5 text-white/90 transition-colors duration-200 hover:text-signal"
              >
                <Phone className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
                {phone.display}
              </a>
            ))}
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-50 border-b border-border bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/90">
        <div className="wrap flex h-16 items-center justify-between gap-4 lg:h-[76px]">
          <LogoLink className="h-11 lg:h-[52px]" priority locale={locale} />

          <nav aria-label={chinese ? '主导航' : 'Primary'} className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => {
              const href = localePath(link.href, locale)
              const active = isActive(pathname, href)

              if (link.href === '/about') {
                return (
                  <div
                    key={link.href}
                    ref={aboutDropdownRef}
                    className="relative"
                    onMouseEnter={() => setAboutHoverOpen(true)}
                    onMouseLeave={() => setAboutHoverOpen(false)}
                  >
                    <div className="flex items-center">
                      <Link
                        href={href}
                        aria-current={isExactActive(pathname, href) ? 'page' : undefined}
                        className={cn(
                          'relative inline-flex items-center gap-1 rounded-sm px-3 py-2 text-sm font-medium transition-colors duration-200 hover:text-primary',
                          'after:absolute after:inset-x-3 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-signal after:transition-transform after:duration-200 hover:after:scale-x-100',
                          active ? 'text-primary after:scale-x-100' : 'text-ink/80',
                        )}
                      >
                        {link.label}
                      </Link>
                      <button
                        type="button"
                        aria-label={chinese ? '展开关于九峰二级菜单' : 'Toggle About submenu'}
                        aria-expanded={aboutMenuOpen}
                        aria-haspopup="menu"
                        onClick={() => setAboutPinnedOpen((prev) => !prev)}
                        className={cn(
                          '-ml-2 inline-flex size-7 items-center justify-center rounded-sm text-ink/70 transition-colors hover:text-primary',
                          active && 'text-primary',
                        )}
                      >
                        <ChevronDown
                          className={cn('size-3.5 transition-transform duration-200', aboutMenuOpen && 'rotate-180')}
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    {aboutMenuOpen && (
                      <div className="absolute left-0 top-full z-50 w-72 pt-2">
                        <div
                          role="menu"
                          aria-label={chinese ? '关于九峰二级导航' : 'About submenu'}
                          className="overflow-hidden rounded-lg border border-border bg-white p-1.5 shadow-lg"
                        >
                          {aboutSubmenu.map((sub) => {
                            const subHref = localePath(sub.href, locale)
                            const subActive = isExactActive(pathname, subHref)
                            return (
                              <Link
                                key={sub.href}
                                href={subHref}
                                role="menuitem"
                                onClick={closeAboutMenu}
                                aria-current={subActive ? 'page' : undefined}
                                className={cn(
                                  'block rounded-md px-3.5 py-2.5 transition-colors duration-150',
                                  subActive ? 'bg-accent text-primary' : 'text-ink hover:bg-muted hover:text-primary',
                                )}
                              >
                                <span className="block text-sm font-medium">{sub.label}</span>
                                <span className="mt-0.5 block text-xs text-muted-foreground">{sub.description}</span>
                              </Link>
                            )
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                )
              }

              return (
                <Link
                  key={link.href}
                  href={href}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'relative rounded-sm px-3 py-2 text-sm font-medium transition-colors duration-200 hover:text-primary',
                    'after:absolute after:inset-x-3 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-signal after:transition-transform after:duration-200 hover:after:scale-x-100',
                    active ? 'text-primary after:scale-x-100' : 'text-ink/80',
                  )}
                >
                  {link.label}
                </Link>
              )
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Link href={localePath('/contact#rfq', locale)} className={cn(btnSignal, 'hidden h-10 sm:inline-flex')}>
              {chinese ? ZH_COMMON.quote : 'Request a Quote'}
            </Link>
            <a href={switchHref} hrefLang={chinese ? 'en' : 'zh-CN'} className="inline-flex h-10 items-center rounded-md border border-border px-3 text-sm font-semibold text-primary transition-colors hover:bg-accent">
              {chinese ? 'EN' : '中文'}
            </a>

            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <button
                  type="button"
                  aria-label={chinese ? '打开导航菜单' : 'Open navigation menu'}
                  className="inline-flex size-11 items-center justify-center rounded-md border border-border text-ink transition-colors duration-200 hover:border-primary hover:bg-accent focus-visible:outline-2 focus-visible:outline-ring lg:hidden"
                >
                  <Menu className="size-5" strokeWidth={1.5} aria-hidden="true" />
                </button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[min(88vw,360px)] gap-0 p-0">
                <SheetHeader className="border-b border-border p-4 text-left">
                  <SheetTitle className="text-base">JUFTECH</SheetTitle>
                  <SheetDescription className="text-xs">{chinese ? ZH_COMMON.mobileDescription : 'Industrial automation and control systems'}</SheetDescription>
                </SheetHeader>
                <nav aria-label={chinese ? '移动端主导航' : 'Mobile primary'} className="flex flex-col p-2">
                  {navLinks.map((link) => {
                    const href = localePath(link.href, locale)
                    const active = isActive(pathname, href)

                    if (link.href === '/about') {
                      return (
                        <div key={link.href} className="flex flex-col">
                          <button
                            type="button"
                            aria-expanded={mobileAboutOpen}
                            onClick={() => setMobileAboutOpen((prev) => !prev)}
                            className={cn(
                              'flex h-12 items-center justify-between rounded-md px-3 text-[15px] font-medium transition-colors duration-200 hover:bg-accent',
                              active ? 'bg-accent text-primary' : 'text-ink',
                            )}
                          >
                            <span>{link.label}</span>
                            <ChevronDown
                              className={cn('size-4 text-muted-foreground transition-transform duration-200', mobileAboutOpen && 'rotate-180 text-primary')}
                              strokeWidth={1.75}
                              aria-hidden="true"
                            />
                          </button>
                          {mobileAboutOpen && (
                            <div className="my-1 ml-3 flex flex-col gap-0.5 border-l border-border pl-3">
                              {aboutSubmenu.map((sub) => {
                                const subHref = localePath(sub.href, locale)
                                const subActive = isExactActive(pathname, subHref)
                                return (
                                  <Link
                                    key={sub.href}
                                    href={subHref}
                                    onClick={() => setOpen(false)}
                                    aria-current={subActive ? 'page' : undefined}
                                    className={cn(
                                      'flex h-11 items-center justify-between rounded-md px-3 text-sm font-medium transition-colors duration-200 hover:bg-accent',
                                      subActive ? 'bg-accent/80 text-primary' : 'text-ink/85',
                                    )}
                                  >
                                    <span>{sub.label}</span>
                                    <ArrowRight className="size-3.5 text-muted-foreground" strokeWidth={1.5} aria-hidden="true" />
                                  </Link>
                                )
                              })}
                            </div>
                          )}
                        </div>
                      )
                    }

                    return (
                      <Link
                        key={link.href}
                        href={href}
                        onClick={() => setOpen(false)}
                        aria-current={active ? 'page' : undefined}
                        className={cn(
                          'flex h-12 items-center justify-between rounded-md px-3 text-[15px] font-medium transition-colors duration-200 hover:bg-accent',
                          active ? 'bg-accent text-primary' : 'text-ink',
                        )}
                      >
                        {link.label}
                        <ArrowRight className="size-4 text-muted-foreground" strokeWidth={1.5} aria-hidden="true" />
                      </Link>
                    )
                  })}
                </nav>
                <div className="mt-auto space-y-3 border-t border-border p-4">
                  <Link href={localePath('/contact#rfq', locale)} onClick={() => setOpen(false)} className={cn(btnSignal, 'w-full')}>
                    {chinese ? ZH_COMMON.quote : 'Request a Quote'}
                  </Link>
                  <a href={`mailto:${COMPANY.email}`} className="block text-sm text-primary underline-offset-4 hover:underline">
                    {COMPANY.email}
                  </a>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
                    {COMPANY.phones.map((phone) => (
                      <a key={phone.href} href={phone.href} className="text-ink hover:text-primary">
                        {phone.display}
                      </a>
                    ))}
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
    </>
  )
}
