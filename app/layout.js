
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL("https://amara-wheat-nine.vercel.app"),

  title: {
    default: "MargaretMary | Web Developer & UI/UX Designer",
    template: "%s | MargaretMary",
  },

  description:
    "Explore the portfolio of MargaretMary, a web developer and UI/UX designer creating responsive websites and user-friendly digital experiences.",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "MargaretMary | Web Developer & UI/UX Designer",
    description:
      "Explore my work in web development and UI/UX design.",
    url: "https://amara-wheat-nine.vercel.app",
    siteName: "MargaretMary Portfolio",
    type: "website",
    locale: "en_NG",
  },

  twitter: {
    card: "summary",
    title: "MargaretMary | Web Developer & UI/UX Designer",
    description:
      "Explore my work in web development and UI/UX design.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-transparent text-white">
        {children}
      </body>
    </html>
  );
}
