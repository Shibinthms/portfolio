import type { Metadata } from "next";
import { Inter, Archivo_Black } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const archivoBlack = Archivo_Black({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Shibin Thomas | Frontend & Full-Stack Developer",
  description:
    "Professional portfolio of Shibin Thomas, a Frontend/Full-Stack Developer based in Kerala, India. Specializing in React, Next.js, TypeScript, and Spring Boot.",
  keywords: [
    "Shibin Thomas",
    "Frontend Developer",
    "Full-Stack Developer",
    "React Developer",
    "Next.js Developer",
    "TypeScript Developer",
    "Spring Boot Developer",
    "Kerala Developer",
    "India Developer",
    "Portfolio"
  ],
  authors: [{ name: "Shibin Thomas", url: "https://github.com/shibinthomas" }],
  openGraph: {
    title: "Shibin Thomas | Frontend & Full-Stack Developer Portfolio",
    description:
      "Results-driven Frontend Developer specializing in high-performance React and Next.js applications, TypeScript, and Java Spring Boot backend integrations.",
    type: "website",
    locale: "en_US",
    siteName: "Shibin Thomas Portfolio"
  },
  twitter: {
    card: "summary_large_image",
    title: "Shibin Thomas | Frontend & Full-Stack Developer Portfolio",
    description:
      "Results-driven Frontend Developer specializing in high-performance React and Next.js applications, TypeScript, and Java Spring Boot backend integrations."
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${archivoBlack.variable} h-full scroll-smooth dark`}
      style={{ scrollBehavior: "smooth" }}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground transition-colors duration-300 font-sans antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
