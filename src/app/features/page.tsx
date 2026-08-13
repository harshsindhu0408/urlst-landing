import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Globe2, Link2, QrCode, ShieldCheck, Zap } from 'lucide-react'

const features = [
  {
    category: "Advanced Routing & Links",
    icon: <Link2 className="w-6 h-6" />,
    items: [
      { title: "URL Shortening", desc: "Create incredibly fast and reliable short links instantly." },
      { title: "Bulk URL Shortening", desc: "Generate thousands of links at once via CSV upload." },
      { title: "A/B Testing", desc: "Split traffic across multiple destinations to test conversions." },
      { title: "Smart Routing", desc: "Direct users based on their Device OS or Browser." },
      { title: "Geo-Targeting", desc: "Route users to different URLs based on their physical location." },
      { title: "Link Cloaking", desc: "Hide the final destination URL behind your custom short link." },
      { title: "Password Protected Links", desc: "Restrict access to your links with secure passwords." },
      { title: "Link Expiry Dates", desc: "Set links to automatically expire based on time or click limits." },
      { title: "Custom UTM Parameters", desc: "Automatically append or enforce UTM tags for tracking." },
    ]
  },
  {
    category: "Customization & Branding",
    icon: <Globe2 className="w-6 h-6" />,
    items: [
      { title: "Custom Domains", desc: "Use your own brand domains with automatic free SSL provisioning." },
      { title: "Multi-Links (Link-in-Bio)", desc: "Build beautiful micro landing pages for your social profiles." },
      { title: "Open Graph Customization", desc: "Change the title, description, and image for social media previews." },
      { title: "Custom Favicons", desc: "Serve custom favicons for your cloaked or preview links." },
      { title: "Custom Aliases", desc: "Use readable, branded back-halves for your links (e.g. yourbrand.com/sale)." },
    ]
  },
  {
    category: "QR Codes",
    icon: <QrCode className="w-6 h-6" />,
    items: [
      { title: "Automatic QR Generation", desc: "Every short link automatically gets a corresponding QR code." },
      { title: "Custom QR Styling", desc: "Customize patterns, eyes, colors, and gradients." },
      { title: "Logo Integration", desc: "Embed your company logo perfectly in the center of the QR." },
      { title: "Print-Ready Formats", desc: "Download in high-res SVG, PNG, and EPS for physical media." },
    ]
  },
  {
    category: "User Accounts & Security",
    icon: <ShieldCheck className="w-6 h-6" />,
    items: [
      { title: "Enterprise SSO", desc: "Login securely using Google, Microsoft, and SAML integrations." },
      { title: "Two-Factor Authentication", desc: "Secure your account with 2FA using authenticator apps." },
      { title: "Guest Link Claiming", desc: "Create links without an account, then claim them after you sign up." },
      { title: "Role-based Access", desc: "Manage workspaces with Admin, Editor, and Viewer roles." },
      { title: "Developer API Keys", desc: "Generate scoped API keys for programmatic access." },
    ]
  }
]

export default function FeaturesPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 pt-24 pb-20 bg-background text-foreground">
        
        {/* Header Section */}
        <section className="py-16 md:py-24 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
            A complete platform to power your links.
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
            From basic URL shortening to complex API integrations, URLST provides an enterprise-grade suite of tools to manage and optimize your link infrastructure.
          </p>
        </section>

        {/* Features List Section */}
        <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pb-24">
          <div className="space-y-24">
            {features.map((section, idx) => (
              <div key={idx} className="scroll-mt-32">
                <div className="flex items-center gap-4 mb-10 border-b border-border pb-4">
                  <div className="p-3 bg-primary/10 rounded-xl text-primary">
                    {section.icon}
                  </div>
                  <h2 className="text-3xl font-bold">{section.category}</h2>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
                  {section.items.map((feat, i) => (
                    <div key={i} className="group cursor-default">
                      <h4 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors flex items-center gap-2">
                        {feat.title}
                      </h4>
                      <p className="text-muted-foreground leading-relaxed text-sm">
                        {feat.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

      </main>
      <Footer />
    </>
  )
}
