import { Button } from "./ui/button"
import { Code, Terminal, Zap } from "lucide-react"

export function DevelopersSection() {
  return (
    <section id="developers" className="py-24 md:py-32 overflow-hidden bg-background border-y border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center gap-16">
          
          <div className="flex-1 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
              <Terminal className="w-4 h-4" />
              API FIRST
            </div>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground">Built for developers.</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Integrate programmatic link creation and management directly into your own product. Our REST API is extremely fast, highly available, and perfectly documented.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="flex gap-3 items-start">
                <Zap className="w-5 h-5 text-yellow-500 mt-1" />
                <div>
                  <h5 className="font-semibold text-foreground">Sub-50ms Redirects</h5>
                  <p className="text-sm text-muted-foreground">Edge-based architecture ensures links resolve instantly globally.</p>
                </div>
              </div>
              <div className="flex gap-3 items-start">
                <Code className="w-5 h-5 text-blue-500 mt-1" />
                <div>
                  <h5 className="font-semibold text-foreground">SDKs & Webhooks</h5>
                  <p className="text-sm text-muted-foreground">Get notified immediately when important links are clicked.</p>
                </div>
              </div>
            </div>

            <div className="pt-6">
              <Button variant="default" className="bg-primary text-primary-foreground hover:bg-primary/90">
                Explore the API Docs
              </Button>
            </div>
          </div>

          <div className="flex-1 w-full relative">
            <div className="absolute inset-0 bg-blue-500/10 blur-3xl rounded-full -z-10" />
            
            <div className="bg-[#111111] dark:bg-black rounded-xl border border-border shadow-2xl overflow-hidden font-mono text-sm leading-relaxed text-neutral-300">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10 dark:border-white/5 bg-white/5">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
                <div className="mx-auto text-neutral-400 text-xs text-center">create-link.js</div>
                <div className="w-[50px]"/>
              </div>
              <div className="p-6 overflow-x-auto">
                <pre>
                  <code>
<span className="text-purple-400">const</span> response = <span className="text-purple-400">await</span> <span className="text-blue-300">fetch</span>(<span className="text-green-300">'https://api.urlst.in/v1/links'</span>, {'{'}
<br/>  method: <span className="text-green-300">'POST'</span>,
<br/>  headers: {'{'}
<br/>    <span className="text-green-300">'Authorization'</span>: <span className="text-green-300">'Bearer pk_live_...'</span>,
<br/>    <span className="text-green-300">'Content-Type'</span>: <span className="text-green-300">'application/json'</span>
<br/>  {'}'},
<br/>  body: <span className="text-blue-300">JSON</span>.<span className="text-yellow-200">stringify</span>({'{'}
<br/>    domain: <span className="text-green-300">"go.acme.com"</span>,
<br/>    destination: <span className="text-green-300">"https://example.com/promo"</span>,
<br/>    tag: <span className="text-green-300">"q4-campaign"</span>
<br/>  {'}'})
<br/>{'}'});
<br/>
<br/><span className="text-purple-400">const</span> link = <span className="text-purple-400">await</span> response.<span className="text-yellow-200">json</span>();
<br/><span className="text-neutral-500">{"// Returns: { shortUrl: 'https://go.acme.com/a8K2', ... }"}</span>
                  </code>
                </pre>
              </div>
            </div>
            
          </div>
        </div>
      </div>
    </section>
  )
}
