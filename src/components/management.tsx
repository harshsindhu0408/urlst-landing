import { Folder, Link as LinkIcon, Lock, Search, Settings, Tag } from "lucide-react"

export function ManagementSection() {
  return (
    <section className="py-24 md:py-32 bg-background border-y border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">Manage thousands of links without the chaos.</h2>
          <p className="text-lg text-muted-foreground">
            Built for scale. Whether you have ten links or ten thousand, URLST provides the tools to organize, search, and secure your link infrastructure.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row-reverse items-center gap-16">
          
          <div className="flex-1 space-y-8">
            <div className="flex gap-4">
              <div className="mt-1 bg-primary/10 p-3 rounded-lg text-primary h-fit"><Folder className="w-6 h-6" /></div>
              <div>
                <h4 className="text-xl font-bold mb-2">Collections & Tags</h4>
                <p className="text-muted-foreground leading-relaxed">Group related links into Collections for your active campaigns. Apply custom tags to instantly filter across your entire workspace.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="mt-1 bg-primary/10 p-3 rounded-lg text-primary h-fit"><Lock className="w-6 h-6" /></div>
              <div>
                <h4 className="text-xl font-bold mb-2">Enterprise Security</h4>
                <p className="text-muted-foreground leading-relaxed">Protect sensitive destinations with passwords. Set expiration dates based on time or maximum click volume.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="mt-1 bg-primary/10 p-3 rounded-lg text-primary h-fit"><Settings className="w-6 h-6" /></div>
              <div>
                <h4 className="text-xl font-bold mb-2">Destination Editing</h4>
                <p className="text-muted-foreground leading-relaxed">Made a typo? Campaign ended? Change the destination URL of any short link at any time without breaking the original link.</p>
              </div>
            </div>
          </div>

          <div className="flex-1 w-full bg-card border border-border rounded-2xl shadow-xl overflow-hidden">
            <div className="border-b border-border p-4 flex items-center justify-between bg-muted/30">
              <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                <Folder className="w-4 h-4" /> Summer Launch Campaign
              </div>
              <div className="flex items-center gap-2 bg-background border border-border rounded-md px-3 py-1.5 text-xs text-muted-foreground">
                <Search className="w-3 h-3" /> Search links...
              </div>
            </div>
            
            <div className="divide-y divide-border">
              {[
                { title: "Landing Page", dest: "https://acme.com/summer-26", short: "urst.in/summer", clicks: "42.1k", tag: "promo" },
                { title: "Twitter Thread", dest: "https://twitter.com/acme/status/...", short: "urst.in/tw-launch", clicks: "12.4k", tag: "social" },
                { title: "Product Video", dest: "https://youtube.com/watch?v=...", short: "urst.in/vid26", clicks: "8.9k", tag: "media" },
                { title: "Discount Code", dest: "https://acme.com/checkout?code=...", short: "urst.in/save20", clicks: "3.2k", tag: "promo" },
              ].map((link, i) => (
                <div key={i} className="p-4 hover:bg-muted/30 transition-colors flex items-center justify-between group">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center flex-shrink-0">
                      <LinkIcon className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <h5 className="font-semibold text-sm mb-0.5">{link.title}</h5>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span className="text-primary font-medium">{link.short}</span>
                        <span className="text-border">•</span>
                        <span className="truncate max-w-[150px]">{link.dest}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="hidden sm:flex items-center gap-1 px-2 py-1 bg-secondary rounded text-xs font-medium text-secondary-foreground uppercase">
                      <Tag className="w-3 h-3" /> {link.tag}
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-bold">{link.clicks}</div>
                      <div className="text-[10px] text-muted-foreground uppercase tracking-wider">Clicks</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
        </div>
      </div>
    </section>
  )
}
