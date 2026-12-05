import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { SITE } from "@/content/site";
import { val } from "@/lib/todo";
import { abs, personSchema } from "@/lib/schema";
import { Nav } from "@/components/layout/Nav";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { Reveals } from "@/components/motion/Reveals";
import { JsonLd } from "@/components/ui/JsonLd";

const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-instrument", display: "swap" });
const sans = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-geist-mono", display: "swap" });

const verification = val(SITE.googleSiteVerification);

export const metadata: Metadata = {
  metadataBase: new URL(`${SITE.url}/`),
  title: { default: SITE.title, template: `%s — ${SITE.name}` },
  description: SITE.description,
  applicationName: SITE.name,
  authors: [{ name: SITE.name, url: abs("/") }],
  creator: SITE.name,
  keywords: [
    "Prerak Shah", "software engineer", "software engineer Ahmedabad", "Python developer", "Django developer",
    "FastAPI", "Frappe", "ERPNext", "generative AI", "RAG", "backend engineer",
  ],
  alternates: { canonical: "./" },
  openGraph: { type: "profile", siteName: SITE.name, locale: "en_US", url: "./", firstName: "Prerak", lastName: "Shah" },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
  ...(verification ? { verification: { google: verification } } : {}),
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f5f0" },
    { media: "(prefers-color-scheme: dark)", color: "#0e1014" },
  ],
};

// Before first paint: apply the saved choice (light / dark / system) and mark JS as available (enables reveal animations).
// data-pref = what the visitor picked; data-theme = what is actually shown.
const boot = `(function(){var d=document.documentElement;try{var p=localStorage.getItem('theme');if(p!=='light'&&p!=='dark')p='system';d.dataset.pref=p;d.dataset.theme=p==='system'?(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'):p}catch(e){d.dataset.pref='system';d.dataset.theme='light'}d.classList.add('js')})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning className={`${serif.variable} ${sans.variable} ${mono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
        {/* Standard gtag snippet as plain tags in <head>: Search Console's Analytics verification looks for it there. */}
        {process.env.NODE_ENV === "production" && (
          <>
            <script async src={`https://www.googletagmanager.com/gtag/js?id=${SITE.gaId}`} />
            <script
              dangerouslySetInnerHTML={{
                __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${SITE.gaId}');`,
              }}
            />
          </>
        )}
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              personSchema,
              { "@type": "WebSite", "@id": abs("/#website"), url: abs("/"), name: SITE.name, publisher: { "@id": personSchema["@id"] } },
            ],
          }}
        />
      </head>
      <body>
        <a href="#main" className="skip mono">Skip to content</a>
        <Nav />
        <main id="main" tabIndex={-1} className="outline-none">
          <span id="top" />
          {children}
        </main>
        <SmoothScroll />
        <Reveals />
      </body>
    </html>
  );
}
