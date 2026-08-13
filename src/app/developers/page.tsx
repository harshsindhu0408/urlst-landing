import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { TimerReset } from 'lucide-react'

export default function DevelopersPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 flex flex-col items-center justify-center min-h-[90vh] pt-24 pb-16 bg-background text-foreground relative overflow-hidden">
        
        {/* Background styling for developer vibe */}
        <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] dark:bg-[radial-gradient(#333_1px,transparent_1px)] [background-size:16px_16px] opacity-30 pointer-events-none" />
        
        <div className="max-w-3xl mx-auto px-4 text-center relative z-10 w-full">
          
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 text-sm font-bold mb-8 border border-blue-500/20">
            <TimerReset className="w-4 h-4" />
            COMING SOON
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
            The Link Infrastructure API
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-12">
            We are putting the finishing touches on our REST API and Webhooks platform. Soon, you will be able to programmatically create, manage, and track links seamlessly within your own applications.
          </p>

          {/* Fake IDE Window */}
          <div className="rounded-xl border border-border bg-[#111111] shadow-2xl overflow-hidden font-mono text-sm text-left max-w-2xl mx-auto">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10 bg-black/50">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
              <div className="ml-2 text-neutral-400 text-xs">api-status.js</div>
            </div>
            <div className="p-6 text-neutral-300">
              <div className="text-green-400">➜</div>
              <div><span className="text-blue-400">fetch</span>('https://api.urlst.in/v1/status')</div>
              <div className="opacity-50">... loading response</div>
              <br />
              <div className="text-purple-400">{'{'}</div>
              <div className="pl-4">"status": <span className="text-yellow-300">"building"</span>,</div>
              <div className="pl-4">"eta": <span className="text-yellow-300">"Q4_2026"</span>,</div>
              <div className="pl-4">"features": [<span className="text-green-300">"REST API"</span>, <span className="text-green-300">"Webhooks"</span>, <span className="text-green-300">"SDKs"</span>]</div>
              <div className="text-purple-400">{'}'}</div>
            </div>
          </div>
          
        </div>
      </main>
      <Footer />
    </>
  )
}
