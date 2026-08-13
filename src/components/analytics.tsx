import { BarChart2, MousePointerClick, Globe, Laptop, Smartphone, TrendingUp } from "lucide-react"

export function AnalyticsSection() {
  return (
    <section id="analytics" className="py-24 md:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center gap-16">
          
          <div className="flex-1 space-y-6">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Know what every click means.</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Don't just count clicks. Understand your audience. Our advanced analytics engine tracks geolocation, device types, referrers, and time series data to give you complete visibility into your link performance.
            </p>
            <ul className="space-y-4 pt-4">
              {[
                "Real-time click tracking",
                "Geographic distribution (Country & City)",
                "Device, Browser, and OS analytics",
                "Referrer tracking and UTM parameters"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  <span className="font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex-1 w-full relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent rounded-3xl transform rotate-3 scale-105 -z-10" />
            <div className="bg-card border border-border rounded-2xl shadow-xl overflow-hidden p-6">
              
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h4 className="font-bold text-lg">Total Clicks</h4>
                  <div className="text-3xl font-extrabold mt-1">84,291</div>
                </div>
                <div className="flex items-center gap-1 text-green-500 bg-green-500/10 px-3 py-1 rounded-full text-sm font-semibold">
                  <TrendingUp className="w-4 h-4" /> +24%
                </div>
              </div>

              {/* Fake Graph */}
              <div className="h-40 w-full flex items-end gap-2 mb-8">
                {[4, 7, 5, 10, 8, 12, 16, 14, 20, 18, 25, 22, 30].map((h, i) => (
                  <div key={i} className="flex-1 bg-primary/20 hover:bg-primary transition-colors rounded-t-sm relative group" style={{ height: `${h * 3}%` }}>
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-foreground text-background text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                      {h * 123}
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-muted/50 border border-border">
                  <div className="flex items-center gap-2 text-muted-foreground text-sm font-medium mb-3">
                    <Globe className="w-4 h-4" /> Top Countries
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center text-sm"><span className="font-medium">US</span> <span>45%</span></div>
                    <div className="w-full h-1.5 bg-border rounded-full overflow-hidden"><div className="w-[45%] h-full bg-primary rounded-full"/></div>
                    
                    <div className="flex justify-between items-center text-sm mt-3"><span className="font-medium">UK</span> <span>22%</span></div>
                    <div className="w-full h-1.5 bg-border rounded-full overflow-hidden"><div className="w-[22%] h-full bg-primary rounded-full"/></div>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-muted/50 border border-border">
                  <div className="flex items-center gap-2 text-muted-foreground text-sm font-medium mb-3">
                    <Smartphone className="w-4 h-4" /> Devices
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center text-sm"><span className="font-medium">Mobile</span> <span>68%</span></div>
                    <div className="w-full h-1.5 bg-border rounded-full overflow-hidden"><div className="w-[68%] h-full bg-primary rounded-full"/></div>
                    
                    <div className="flex justify-between items-center text-sm mt-3"><span className="font-medium">Desktop</span> <span>32%</span></div>
                    <div className="w-full h-1.5 bg-border rounded-full overflow-hidden"><div className="w-[32%] h-full bg-primary rounded-full"/></div>
                  </div>
                </div>
              </div>

            </div>
          </div>
          
        </div>
      </div>
    </section>
  )
}
