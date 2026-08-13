import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { TrustSection, ValueProp, Comparison } from "@/components/sections"
import { AnalyticsSection } from "@/components/analytics"
import { ManagementSection } from "@/components/management"
import { DevelopersSection } from "@/components/developers"
import { DomainsSection, QrSection } from "@/components/domains-qr"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1 pt-14">
        <Hero />
        <TrustSection />
        <ValueProp />
        <ManagementSection />
        <AnalyticsSection />
        <DomainsSection />
        <QrSection />
        <DevelopersSection />
        <Comparison />
        
        {/* Final CTA Section */}
        <section className="py-24 md:py-32 bg-blue-600 text-white text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/10 to-transparent pointer-events-none" />
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
              Your links are more valuable than you think.
            </h2>
            <p className="text-xl md:text-2xl text-blue-100 mb-10 max-w-2xl mx-auto leading-relaxed">
              Create, manage and measure every link with URLST.
            </p>
            <a href={`${process.env.NEXT_PUBLIC_APP_URL || 'https://app.urlst.in'}/login`}>
              <Button size="lg" className="bg-white !text-blue-600 hover:bg-blue-50 text-lg h-14 px-8 !rounded-full gap-2 group cursor-pointer border-0 shadow-xl">
                Get Started Free
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Button>
            </a>
            <div className="mt-12 font-mono text-blue-200/60 text-lg">
              urst.in
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
