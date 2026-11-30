import "./globals.css";
import Link from "next/link";
import { Instrument_Serif, Manrope } from "next/font/google";

const manrope = Manrope({ subsets: ["latin"], display: "swap", variable: "--font-ui-source" });
const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-editorial-source",
});

const messages = [
  { lang: "pt-PT", title: "Página não encontrada.", body: "A página pedida não existe ou foi movida.", home: "Voltar ao início", href: "/pt" },
  { lang: "en", title: "Page not found.", body: "The page you requested does not exist or has been moved.", home: "Back to home", href: "/en" },
  { lang: "fr", title: "Page introuvable.", body: "La page demandée n’existe pas ou a été déplacée.", home: "Retour à l’accueil", href: "/fr" },
];

export default function NotFound() {
  return (
    <main
      className={`${manrope.variable} ${instrumentSerif.variable} editorial-shell`}
      style={{ minHeight: "100vh", display: "grid", alignContent: "center", gap: "2.5rem", paddingBlock: "6rem", background: "var(--background)", color: "var(--foreground)", fontFamily: "var(--font-family-ui)" }}
    >
      <p className="editorial-eyebrow">404</p>
      {messages.map((message, index) => (
        <section
          key={message.lang}
          lang={message.lang}
          style={{ display: "grid", gap: "0.75rem", paddingTop: index ? "2rem" : 0, borderTop: index ? "1px solid var(--border)" : undefined }}
        >
          {index === 0 ? (
            <h1 style={{ fontFamily: "var(--font-family-editorial)", fontWeight: 400, fontSize: "var(--type-h2)", letterSpacing: "-0.02em", lineHeight: 1 }}>{message.title}</h1>
          ) : (
            <h2 style={{ fontFamily: "var(--font-family-editorial)", fontWeight: 400, fontSize: "var(--type-h3)", letterSpacing: "-0.015em", lineHeight: 1.1 }}>{message.title}</h2>
          )}
          <p style={{ maxWidth: "32rem", color: "var(--muted-foreground)" }}>{message.body}</p>
          <Link href={message.href} className="editorial-text-link">{message.home}</Link>
        </section>
      ))}
    </main>
  );
}
