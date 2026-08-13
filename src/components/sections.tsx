import { CheckCircle2, ChevronDown, Check } from "lucide-react"
import { Button } from "./ui/button"

export function TrustSection() {
  return (
    <section className="py-16 md:py-24 border-y border-border bg-muted/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-sm font-medium text-muted-foreground mb-8">
          Built for teams, marketers, developers and businesses that rely on links.
        </p>
        <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-8 opacity-60 grayscale">
          {/* Real logos later. High-end placeholders for now. */}
          <div className="text-xl font-bold tracking-tighter">ACME Corp</div>
          <div className="text-xl font-bold tracking-tighter">Globex</div>
          <div className="text-xl font-bold tracking-tighter">Stark Ind.</div>
          <div className="text-xl font-bold tracking-tighter">Initech</div>
          <div className="text-xl font-bold tracking-tighter">Soylent</div>
        </div>
      </div>
    </section>
  )
}

export function ValueProp() {
  return (
    <section id="features" className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">
            Everything you need to turn links into measurable growth.
          </h2>
          <p className="text-lg text-muted-foreground">
            URLST is not just a URL shortener. It is a comprehensive link management platform combining analytics, custom domains, security, and developer APIs in one cohesive experience.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { title: "Link Management", desc: "Organize, tag, and search thousands of links effortlessly." },
            { title: "Advanced Analytics", desc: "Track every click with geolocation, device, and referrer data." },
            { title: "Custom Domains", desc: "Use your own brand to build trust and increase click-through rates." },
            { title: "Campaign Tracking", desc: "Integrated UTM builder to track campaign performance accurately." },
            { title: "QR Codes", desc: "Generate customizable, trackable QR codes for offline marketing." },
            { title: "Bulk Creation", desc: "Generate thousands of links in seconds via CSV or API." },
            { title: "Enterprise Security", desc: "Password protection, expiration dates, and access controls." },
            { title: "Developer API", desc: "Integrate programmatic link management into your own apps." },
          ].map((feat, i) => (
            <div key={i} className="border-l-2 border-border pl-4 hover:border-primary transition-colors">
              <h4 className="font-semibold text-lg mb-2">{feat.title}</h4>
              <p className="text-muted-foreground text-sm leading-relaxed">{feat.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Comparison() {
  return (
    <section className="py-24 md:py-32 bg-secondary/50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">Why choose URLST</h2>
          <p className="text-lg text-muted-foreground">The most complete platform for your link infrastructure.</p>
        </div>
        
        <div className="bg-background rounded-2xl border border-border shadow-sm overflow-hidden">
          <div className="grid grid-cols-2 p-6 border-b border-border bg-muted/50">
            <div className="font-medium">Capability</div>
            <div className="font-bold text-primary pl-4 border-l border-border flex items-center justify-center">URLST</div>
          </div>
          {[
            "Short Links", "Custom Domains", "Advanced Analytics", 
            "QR Codes", "UTM Builder", "Bulk Creation", 
            "REST API", "Link Collections", "Password Protection"
          ].map((item, i) => (
            <div key={i} className="grid grid-cols-2 p-4 md:p-6 border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
              <div className="font-medium text-muted-foreground text-sm md:text-base">{item}</div>
              <div className="flex justify-center border-l border-border/50 pl-4">
                <div className="bg-primary/10 text-primary w-6 h-6 rounded-full flex items-center justify-center">
                  <Check className="w-4 h-4" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
