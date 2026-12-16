"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState } from "react";

import { LanguageSwitch } from "@/components/shared/language-switch";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
// Import only the site copy: the full dictionary would ship every page's
// text in all languages to the browser.
import * as sitePt from "@/content/site";
import * as siteEn from "@/content/en/site";
import * as siteFr from "@/content/fr/site";
import { localeHref, type Locale } from "@/lib/locale";
import { cn } from "@/lib/utils";

import styles from "./header.module.css";

const siteByLocale = { pt: sitePt, en: siteEn, fr: siteFr } as const;

const focusStyle = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring";

export function Header({ locale }: { locale: Locale }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { siteConfig, navigationCopy } = siteByLocale[locale];
  const pathname = usePathname().replace(/\/$/, "");
  const homeHref = localeHref(locale, "/");
  const page = pathname.slice(homeHref.length) || "/";
  const languageHrefs = {
    pt: localeHref("pt", page),
    en: localeHref("en", page),
    fr: localeHref("fr", page),
  };
  const contact = siteConfig.primaryCta;
  const navigation = siteConfig.nav.filter((item) => item.href !== homeHref && item.href !== contact.href);

  function currentPage(href: string) {
    if (href === pathname) return "page";
    if (href === `${homeHref}/projects` && pathname.startsWith(`${href}/`)) return "location";
  }

  return (
    <header className={cn(styles.header, "fixed inset-x-0 top-0 z-40 h-[var(--site-header-height)] border-b border-border bg-background")}>
      <a
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-10 focus:bg-primary focus:px-4 focus:py-3 focus:text-primary-foreground"
        href="#main-content"
      >
        {navigationCopy.skip}
      </a>

      <div className="editorial-shell flex h-full items-center justify-between gap-6">
        <Link
          href={homeHref}
          aria-current={currentPage(homeHref)}
          className={cn("flex shrink-0 items-center gap-2.5 py-2 text-xl font-extrabold tracking-tight text-primary", focusStyle)}
        >
          <Image
            src="/brand/logo-mark.png"
            alt=""
            width={29}
            height={33}
            className="h-8 w-auto"
            loading="eager"
          />
          {siteConfig.name}
        </Link>

        <nav aria-label={navigationCopy.primary} className="hidden h-full items-center gap-[clamp(1rem,2.25vw,2.5rem)] lg:flex">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={currentPage(item.href)}
              className={cn(
                "relative inline-flex min-h-11 items-center whitespace-nowrap font-semibold text-foreground transition-colors hover:text-accent motion-reduce:transition-none",
                "after:absolute after:inset-x-0 after:bottom-1.5 after:h-px after:origin-left after:scale-x-0 after:bg-accent after:transition-transform",
                "hover:after:scale-x-100 aria-[current]:after:scale-x-100 motion-reduce:after:transition-none",
                focusStyle,
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-4 lg:flex xl:gap-6">
          <LanguageSwitch locale={locale} hrefs={languageHrefs} />
          <Link
            href={contact.href}
            aria-current={currentPage(contact.href)}
            className={cn(
              "inline-flex min-h-11 items-center border border-primary px-4 font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground aria-[current]:bg-primary aria-[current]:text-primary-foreground motion-reduce:transition-none",
              focusStyle,
            )}
          >
            {contact.label}
          </Link>
        </div>

        <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
          <SheetTrigger asChild>
            <button
              type="button"
              aria-label={navigationCopy.open}
              className={cn("inline-flex min-h-11 items-center gap-2 font-bold text-primary lg:hidden", focusStyle)}
            >
              {navigationCopy.menu}
              <Menu aria-hidden className="size-5" strokeWidth={1.5} />
            </button>
          </SheetTrigger>
          <SheetContent
            side="right"
            showCloseButton={false}
            aria-describedby={undefined}
            className="gap-0 overflow-y-auto px-6 py-5 shadow-none data-[side=right]:w-[min(24rem,100vw)] motion-reduce:animate-none motion-reduce:transition-none"
          >
            <div className="flex items-center justify-between gap-4 border-b border-border pb-4">
              <SheetTitle className={cn(styles.menuTitle, "font-display font-normal text-primary")}>
                {navigationCopy.menu}
              </SheetTitle>
              <SheetClose asChild>
                <button
                  type="button"
                  className={cn(styles.sheetClose, "inline-flex min-h-11 items-center gap-2 font-semibold text-primary", focusStyle)}
                >
                  {navigationCopy.close}
                  <X aria-hidden className="size-5" strokeWidth={1.5} />
                </button>
              </SheetClose>
            </div>

            <nav aria-label={navigationCopy.primary} className="flex flex-col divide-y divide-border border-b border-border">
              {[...navigation, contact].map((item) => (
                <SheetClose key={item.href} asChild>
                  <Link
                    href={item.href}
                    aria-current={currentPage(item.href)}
                    className={cn(
                      "flex min-h-12 items-center py-3 font-display text-3xl text-foreground hover:text-accent aria-[current]:text-accent",
                      focusStyle,
                    )}
                  >
                    {item.label}
                  </Link>
                </SheetClose>
              ))}
            </nav>

            <LanguageSwitch
              locale={locale}
              hrefs={languageHrefs}
              className="mt-5"
              onSelectLanguage={() => setMenuOpen(false)}
            />
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
