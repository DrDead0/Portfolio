import { Bricolage_Grotesque, Open_Sans, Inconsolata, Poppins } from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
});

const inconsolata = Inconsolata({
  subsets: ["latin"],
  variable: "--font-mono",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-wordmark",
});

export const metadata = {
  title: "Ashish Chaurasiya — System & Backend Developer",
  description:
    "System & Backend Developer from India specializing in backend architectures, game servers, distributed systems, and open-source software.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${openSans.variable} ${inconsolata.variable} ${poppins.variable} scroll-smooth`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem("theme")==="brown"){document.documentElement.classList.add("theme-brown");}}catch(e){}`,
          }}
        />
        <link rel="preload" as="image" href="/art/crew/bramble-sleep.webp" type="image/webp" />
        <link rel="preload" as="image" href="/art/crew/bramble-wave.webp" type="image/webp" />
        <link rel="preload" as="image" href="/art/crew/hero-top-lamp.webp" type="image/webp" />
        <link rel="preload" as="image" href="/art/crew/hero-top-shelf.webp" type="image/webp" />
        <link rel="preload" as="image" href="/art/crew/hero-desk-corner.webp" type="image/webp" />
      </head>
      <body className="bg-paper text-ink antialiased selection:bg-[#fbdcae] selection:text-ink-bg">
        {children}
      </body>
    </html>
  );
}
