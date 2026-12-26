import type { Metadata, Viewport } from "next";
import { Poppins, Roboto, Roboto_Mono } from "next/font/google";
import { siteUrl } from "../seo";
import "./globals.css";

const display = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-display",
});

const body = Roboto({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-body",
});

const mono = Roboto_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
});

const description =
  "Tomás Lopes is a software engineer from Portugal: backend at Blip with Java, Scala and Kafka, fullstack on his own projects and a guest assistant professor at ISEP.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Tomás Lopes · Software Engineer",
  description,
  openGraph: {
    title: "Tomás Lopes · Software Engineer",
    description,
    url: "/",
    images: [{ url: "/og/home.png", width: 1200, height: 630 }],
    type: "profile",
  },
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf6f0" },
    { media: "(prefers-color-scheme: dark)", color: "#131110" },
  ],
};

const themeScript = `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

/** The "code" in code.goatcounter.com. */
const goatcounterCode = "tomasflopes";

/** Sections fade in with JavaScript. Without it, show them straight away. */
const noScriptStyle = `[style*="opacity:0"]{opacity:1!important;transform:none!important}`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <noscript>
          <style dangerouslySetInnerHTML={{ __html: noScriptStyle }} />
        </noscript>
        <script
          async
          src="https://gc.zgo.at/count.js"
          data-goatcounter={`https://${goatcounterCode}.goatcounter.com/count`}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
