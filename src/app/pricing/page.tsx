import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Check } from 'lucide-react'

export default function PricingPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 pt-24 pb-20 bg-background text-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 md:pt-24 pb-24 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
            Simple, transparent pricing.
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-16">
            Start for free, upgrade when you need advanced analytics, custom domains, and team collaboration.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left max-w-5xl mx-auto">
            {/* Free Tier */}
            <div className="rounded-2xl border border-border bg-card p-8 shadow-sm">
              <h3 className="text-2xl font-semibold mb-2">Starter</h3>
              <p className="text-muted-foreground mb-6">Everything you need to start managing links.</p>
              <div className="mb-6">
                <span className="text-5xl font-extrabold">$0</span>
                <span className="text-muted-foreground">/month</span>
              </div>
              <a href={`${process.env.NEXT_PUBLIC_APP_URL || 'https://app.urlst.in'}/login`} className="block w-full mb-8">
                <Button variant="outline" className="w-full" size="lg">Get Started</Button>
              </a>
              <ul className="space-y-4 text-sm">
                <li className="flex items-center gap-3"><Check className="w-4 h-4 text-primary" /> 1,000 active links</li>
                <li className="flex items-center gap-3"><Check className="w-4 h-4 text-primary" /> 10,000 tracked clicks / mo</li>
                <li className="flex items-center gap-3"><Check className="w-4 h-4 text-primary" /> 1 Custom Domain</li>
                <li className="flex items-center gap-3"><Check className="w-4 h-4 text-primary" /> Basic Analytics (30 days)</li>
                <li className="flex items-center gap-3"><Check className="w-4 h-4 text-primary" /> Standard QR Codes</li>
              </ul>
            </div>

            {/* Pro Tier */}
            <div className="rounded-2xl border-2 border-primary bg-card p-8 shadow-xl relative transform md:-translate-y-4">
              <div className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                Most Popular
              </div>
              <h3 className="text-2xl font-semibold mb-2">Professional</h3>
              <p className="text-muted-foreground mb-6">For teams and growing brands.</p>
              <div className="mb-6">
                <span className="text-5xl font-extrabold">$29</span>
                <span className="text-muted-foreground">/month</span>
              </div>
              <a href={`${process.env.NEXT_PUBLIC_APP_URL || 'https://app.urlst.in'}/login`} className="block w-full mb-8">
                <Button className="w-full" size="lg">Start Free Trial</Button>
              </a>
              <ul className="space-y-4 text-sm">
                <li className="flex items-center gap-3"><Check className="w-4 h-4 text-primary" /> 50,000 active links</li>
                <li className="flex items-center gap-3"><Check className="w-4 h-4 text-primary" /> 500,000 tracked clicks / mo</li>
                <li className="flex items-center gap-3"><Check className="w-4 h-4 text-primary" /> 5 Custom Domains</li>
                <li className="flex items-center gap-3"><Check className="w-4 h-4 text-primary" /> Advanced Analytics (1 year)</li>
                <li className="flex items-center gap-3"><Check className="w-4 h-4 text-primary" /> API Access & Webhooks</li>
                <li className="flex items-center gap-3"><Check className="w-4 h-4 text-primary" /> Link Cloaking & Geotargeting</li>
              </ul>
            </div>

            {/* Enterprise Tier */}
            <div className="rounded-2xl border border-border bg-card p-8 shadow-sm">
              <h3 className="text-2xl font-semibold mb-2">Enterprise</h3>
              <p className="text-muted-foreground mb-6">Maximum scale, security, and support.</p>
              <div className="mb-6">
                <span className="text-5xl font-extrabold">Custom</span>
                <span className="text-muted-foreground"></span>
              </div>
              <Button variant="outline" className="w-full mb-8" size="lg">Contact Sales</Button>
              <ul className="space-y-4 text-sm">
                <li className="flex items-center gap-3"><Check className="w-4 h-4 text-primary" /> Unlimited active links</li>
                <li className="flex items-center gap-3"><Check className="w-4 h-4 text-primary" /> Unlimited tracked clicks</li>
                <li className="flex items-center gap-3"><Check className="w-4 h-4 text-primary" /> Unlimited Custom Domains</li>
                <li className="flex items-center gap-3"><Check className="w-4 h-4 text-primary" /> Infinite Data Retention</li>
                <li className="flex items-center gap-3"><Check className="w-4 h-4 text-primary" /> Enterprise SSO (SAML/Google)</li>
                <li className="flex items-center gap-3"><Check className="w-4 h-4 text-primary" /> Dedicated Account Manager</li>
              </ul>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
