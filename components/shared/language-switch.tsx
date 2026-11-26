import Link from "next/link";

import { cn } from "@/lib/utils";
import { locales, type Locale } from "@/lib/locale";

type LanguageSwitchProps = {
  locale: Locale;
  hrefs: Record<Locale, string>;
  variant?: "light" | "dark";
  className?: string;
  onSelectLanguage?: () => void;
};

const labels: Record<Locale, string> = {
  pt: "PT",
  en: "EN",
  fr: "FR",
};

const languageNames: Record<Locale, string> = { pt: "Português", en: "English", fr: "Français" };

/** PT/EN/FR switch — links to the equivalent page in each language. */
export function LanguageSwitch({ locale, hrefs, variant = "light", className, onSelectLanguage }: LanguageSwitchProps) {
  const dark = variant === "dark";
  const activeClass = dark ? "text-primary-foreground" : "text-foreground";
  const inactiveClass = cn(
    "transition-colors",
    dark ? "text-primary-foreground/75 hover:text-primary-foreground" : "text-muted-foreground hover:text-primary",
  );
  const dividerClass = dark ? "text-primary-foreground/40" : "text-foreground/40";

  return (
    <div
      className={cn(
        "flex items-center gap-1.5 text-xs font-medium tracking-wide",
        className,
      )}
    >
      {locales.map((item, index) => (
        <span key={item} className="flex items-center gap-1.5">
          {index > 0 && (
            <span aria-hidden className={dividerClass}>
              /
            </span>
          )}
          <Link
            href={hrefs[item]}
            hrefLang={item}
            lang={item}
            aria-label={languageNames[item]}
            aria-current={locale === item ? "true" : undefined}
            onClick={onSelectLanguage}
            className={cn(
              "inline-flex min-h-11 min-w-6 items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none",
              locale === item ? cn(activeClass, "font-extrabold") : inactiveClass,
            )}
          >
            {labels[item]}
          </Link>
        </span>
      ))}
    </div>
  );
}
