import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

const inter = Inter({ subsets: ["latin"], display: 'swap', variable: '--font-inter' });

export const metadata: Metadata = {
  title: "URLST - The Premium Link Management Platform",
  description: "Create, manage and measure every link. URLST is a complete platform for short links, advanced analytics, custom domains, and campaign tracking.",
  keywords: ["URL shortener", "link management", "branded links", "custom domain short links", "link analytics", "campaign tracking"],
  openGraph: {
    title: "URLST - Link Management Platform",
    description: "Create, manage and measure every link with URLST.",
    url: "https://urlst.in",
    siteName: "URLST",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "URLST - Link Management Platform",
    description: "Create, manage and measure every link with URLST.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="scroll-smooth">
      <body className={`${inter.variable} antialiased font-sans min-h-screen flex flex-col selection:bg-primary selection:text-primary-foreground`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
