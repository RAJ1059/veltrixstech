import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.veltrixstech.com"),
  title: "VeltrixsTech | Engineering Innovation. Empowering Tomorrow.",
  description:
    "From powerful branding to performance marketing, VeltrixsTech combines strategy, creativity, technology, and data to turn attention into measurable digital growth.",
  keywords: [
    "VeltrixsTech",
    "digital marketing agency",
    "performance marketing",
    "brand strategy",
    "SEO",
    "web design and development",
    "AI marketing automation",
  ],
  openGraph: {
    title: "VeltrixsTech | Digital Experiences That Drive Growth",
    description:
      "Engineering Innovation. Empowering Tomorrow. Strategy, creative excellence, technology, and performance marketing built for ambitious brands.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${manrope.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#07090E] text-[#F4F6FA] font-sans selection:bg-[#B6FF33] selection:text-[#07090E]">
        {children}
      </body>
    </html>
  );
}
