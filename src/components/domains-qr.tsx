import { QrCode, Shield, CheckCircle, ScanLine, MapPin, Smartphone } from "lucide-react"

export function DomainsSection() {
  return (
    <section className="py-24 md:py-32 bg-muted/30 border-y border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-4xl">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6 text-foreground">Your brand. Every link.</h2>
        <p className="text-lg text-muted-foreground mb-16 max-w-2xl mx-auto">
          Generic short links are easily ignored. Custom domains build trust, increase click-through rates by up to 34%, and ensure your brand is always front and center.
        </p>
        
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16">
          <div className="opacity-50 line-through text-2xl font-mono text-foreground">
            urst.in/a8K2
          </div>
          <div className="hidden md:block w-px h-16 bg-border" />
          <div className="md:hidden h-px w-16 bg-border" />
          
          <div className="flex flex-col items-center gap-2">
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary text-primary-foreground font-mono text-xl md:text-2xl font-bold shadow-lg shadow-primary/20">
              <Shield className="w-5 h-5 text-green-400" />
              go.acme.com/launch
            </div>
            <span className="text-sm font-medium text-muted-foreground flex items-center gap-1 mt-4">
              <CheckCircle className="w-4 h-4 text-green-500" /> SSL Included Automatically
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

export function QrSection() {
  return (
    <section className="py-24 md:py-32 overflow-hidden bg-background text-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center gap-16 lg:gap-24">
          
          <div className="flex-1 space-y-6 z-10">
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight pb-2 bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent">
              Trackable QR Codes
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Bridge the physical and digital world. Generate stunning, branded QR codes for any link and track exactly where and when they are scanned with pixel-perfect accuracy.
            </p>
            <ul className="space-y-5 pt-6">
              {[
                "Custom colors, gradients & logo integration",
                "High-res scalable vector graphics (SVG, EPS)",
                "Full geographic & device scan analytics",
                "Update destinations dynamically without re-printing"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-purple-500/10 dark:bg-purple-500/20 flex items-center justify-center mt-0.5 shrink-0">
                    <CheckCircle className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
                  </div>
                  <span className="text-foreground font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex-1 w-full relative perspective-1000">
            {/* Ambient Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-gradient-to-tr from-purple-600/30 to-blue-600/30 blur-[100px] rounded-full pointer-events-none" />
            
            {/* The QR Container */}
            <div className="relative mx-auto w-full max-w-[400px]">
              
              {/* Main Glowing Card */}
              <div className="relative z-10 bg-card/80 backdrop-blur-2xl border border-border p-8 rounded-3xl shadow-[0_0_50px_rgba(168,85,247,0.15)] overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />
                
                <div className="relative aspect-square w-full bg-white rounded-2xl p-6 flex flex-col items-center justify-center shadow-inner overflow-hidden border border-border/50">
                  <QrCode className="w-full h-full text-neutral-900" strokeWidth={0.5} />
                  
                  {/* Center Brand Logo inside QR */}
                  <div className="absolute bg-[#121316] p-3 rounded-xl shadow-2xl border-4 border-white">
                    <div className="bg-gradient-to-tr from-purple-500 to-blue-500 w-8 h-8 rounded-lg flex items-center justify-center font-black text-white text-xs tracking-tighter shadow-lg shadow-purple-500/50">
                      URL
                    </div>
                  </div>

                  {/* Scanning Animation Line */}
                  <div className="absolute left-0 right-0 h-1 bg-purple-500 shadow-[0_0_15px_#a855f7] animate-[scan_3s_ease-in-out_infinite]" />
                </div>
              </div>

              {/* Floating Stat Widgets */}
              <div className="absolute -right-8 top-16 z-20 bg-background/90 backdrop-blur-xl border border-border p-4 rounded-xl shadow-2xl flex items-center gap-4 animate-float">
                <div className="w-10 h-10 rounded-full bg-purple-500/10 dark:bg-purple-500/20 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                </div>
                <div>
                  <p className="text-[10px] text-muted-foreground uppercase tracking-widest mb-1">Location Match</p>
                  <p className="text-sm font-semibold text-foreground">London, UK</p>
                </div>
              </div>

              <div className="absolute -left-12 bottom-20 z-20 bg-background/90 backdrop-blur-xl border border-border p-4 rounded-xl shadow-2xl flex items-center gap-4 animate-float animation-delay-2000">
                <div className="w-10 h-10 rounded-full bg-blue-500/10 dark:bg-blue-500/20 flex items-center justify-center">
                  <Smartphone className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <p className="text-[10px] text-muted-foreground uppercase tracking-widest mb-1">Device Scanned</p>
                  <p className="text-sm font-semibold text-foreground">iPhone 15 Pro</p>
                </div>
              </div>
              
            </div>
          </div>
          
        </div>
      </div>
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes scan {
          0%, 100% { top: 10%; opacity: 0; }
          10% { opacity: 1; }
          50% { top: 90%; }
          90% { opacity: 1; }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
      `}} />
    </section>
  )
}
