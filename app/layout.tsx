import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import Navbar from "@/components/navigation/navbar";
import Footer from "@/components/navigation/footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Linford Musiyambodza | Data Analyst & Cybersecurity Professional",
  description: "Founder & CEO of Linfy Tech Solutions. Data analyst, cybersecurity analyst, and web developer based in Cape Town, specializing in business intelligence and secure digital solutions.",
  keywords: ["data analyst", "cybersecurity", "web developer", "Cape Town", "Linfy Tech Solutions", "business intelligence", "Power BI", "Python", "Linford Musiyambodza"],
  authors: [{ name: "Linford Musiyambodza" }],
  openGraph: {
    title: "Linford Musiyambodza - Data & Cybersecurity Professional",
    description: "Transforming industries through data, security, and innovation",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Navbar />
          <main className="min-h-screen">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
