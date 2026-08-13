"use client"
import React, { useState, useRef } from "react"
import { Button } from "./ui/button"
import { 
  LayoutDashboard, Globe, Settings, Bell, Monitor, Smartphone, Tablet, 
  ExternalLink, Link2, BarChart3, ChevronDown, Check, Copy, Lock, Loader2, Sparkles, LogIn,
  QrCode,
  ArrowRight
} from "lucide-react"
import Link from "next/link"

export function Hero() {
  const [url, setUrl] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [shortenedUrl, setShortenedUrl] = useState("")
  const [claimToken, setClaimToken] = useState("")
  const [copied, setCopied] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const handleShorten = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) { setError("Please enter a valid URL."); inputRef.current?.focus(); return; }
    try {
      setLoading(true); setError(""); setShortenedUrl(""); setClaimToken("");
      const payload = { originalUrl: url };
      
      const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/";
      // Ensure no double slashes if baseUrl has trailing slash
      const endpoint = baseUrl.endsWith('/') ? `${baseUrl}shorten` : `${baseUrl}/shorten`;
      
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const res = await response.json();
      if (!response.ok) {
        throw new Error(res.message || "Failed to shorten URL");
      }

      if (res?.data) {
        setShortenedUrl(res.data.shortUrl);
        if (res.data.claimToken) setClaimToken(res.data.claimToken);
      }
    } catch (err: any) {
      setError(err.message || "Failed to shorten URL. Please try again.");
    } finally { setLoading(false); }
  };

  const handleCopy = () => {
    if (!shortenedUrl) return;
    navigator.clipboard.writeText(shortenedUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="relative pt-32 pb-20 md:pt-36 md:pb-28 overflow-hidden bg-background text-foreground">
      {/* Background glow effects */}
      <div className="absolute top-[10%] left-1/2 -translate-x-1/2 w-full max-w-[1000px] h-[400px] bg-primary/10 blur-[120px] rounded-[100%] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 w-full">
        
        {/* Adjusted heading size and margins for aesthetic spacing */}
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground max-w-4xl mx-auto leading-[1.1]">
          Every link.<br />
          One powerful platform.
        </h1>
        
        <p className="mt-5 text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          Shorten, share, track, and optimize your <strong className="text-foreground font-medium">every link</strong> across platforms with advanced enterprise-grade analytics.
        </p>

        {/* Shortener Tool Area */}
        <div className="mt-8 mx-auto w-full max-w-3xl">
          {!shortenedUrl ? (
            <form onSubmit={handleShorten} className="relative flex items-center group w-full">
              <div className="absolute left-5 text-muted-foreground group-focus-within:text-primary transition-colors">
                <Link2 className="w-5 h-5"/>
              </div>
              <input 
                ref={inputRef}
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                autoComplete="off"
                className="w-full h-14 md:h-16 pl-14 pr-32 md:pr-40 rounded-full border border-border bg-card shadow-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 text-base md:text-lg transition-all"
                placeholder="Paste your long link here..."
              />
              <Button 
                type="submit" 
                disabled={loading}
                className="absolute cursor-pointer right-2 h-10 md:h-12 !rounded-full px-4 md:px-8 font-semibold bg-primary text-primary-foreground hover:bg-primary/90 shadow-md"
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Shorten"}
              </Button>
            </form>
          ) : (
            <div className="rounded-[2.5rem] bg-gradient-to-tr from-primary to-blue-600 p-1 shadow-2xl animate-in fade-in zoom-in duration-500">
              <div className="bg-card rounded-[2.3rem] p-6 md:p-8 text-left flex flex-col gap-6">
                
                {/* Result Row */}
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                  <div className="flex-1 min-w-0 md:pr-4 w-full">
                    <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold mb-2 ml-2">Your shortened link</p>
                    <div className="flex items-center gap-3 bg-muted p-2 pl-6 rounded-full border border-border shadow-inner">
                      <a href={shortenedUrl} target="_blank" rel="noopener noreferrer" className="text-xl md:text-2xl font-bold text-primary truncate hover:underline flex-1">
                        {shortenedUrl}
                      </a>
                      <button onClick={handleCopy} className="p-4 cursor-pointer bg-background border border-border hover:bg-accent rounded-full text-foreground transition-all shrink-0 shadow-sm">
                        {copied ? <Check className="w-5 h-5 text-green-500" /> : <Copy className="w-5 h-5" />}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Claim / Features Row */}
                <div className="relative overflow-hidden rounded-3xl border border-border bg-background p-6 shadow-sm ring-1 ring-black/5 dark:ring-white/5 transition-all">
                  <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
                  
                  <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between relative z-10 w-full">
                    
                    {/* Content */}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-4">
                        <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 border border-primary/20 text-primary shadow-inner">
                          <Lock className="size-5" />
                        </div>

                        <div>
                          <h4 className="text-base font-semibold tracking-tight text-foreground">
                            Claim and protect your link
                          </h4>

                          <p className="mt-1 text-sm text-muted-foreground">
                            Create a free account to permanently reserve this link and unlock its dashboard.
                          </p>
                        </div>
                      </div>

                      {/* Benefits */}
                      <div className="mt-5 flex flex-wrap items-center gap-2 pl-0 sm:pl-16">
                        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-muted/60 border border-border/60 text-[13px] font-medium text-foreground transition-colors hover:bg-muted">
                          <BarChart3 className="size-3.5 text-blue-500" />
                          Real-time analytics
                        </div>

                        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-muted/60 border border-border/60 text-[13px] font-medium text-foreground transition-colors hover:bg-muted">
                          <Globe className="size-3.5 text-green-500" />
                          Geolocations
                        </div>

                        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-muted/60 border border-border/60 text-[13px] font-medium text-foreground transition-colors hover:bg-muted">
                          <QrCode className="size-3.5 text-purple-500" />
                          Custom QR codes
                        </div>

                        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-muted/60 border border-border/60 text-[13px] font-medium text-foreground transition-colors hover:bg-muted">
                          <Settings className="size-3.5 text-orange-500" />
                          Link management
                        </div>
                      </div>
                    </div>

                    {/* CTA */}
                    <div className="shrink-0 w-full lg:w-auto lg:border-l lg:border-border lg:pl-8">
                      <Button
                        size="lg"
                        className="h-12 w-full !rounded-xl px-8 shadow-md lg:w-auto hover:bg-primary/90 transition-all font-semibold"
                        asChild
                      >
                        <a
                          href={`${process.env.NEXT_PUBLIC_APP_URL || 'https://app.urlst.in'}/login${claimToken ? `?claimToken=${claimToken}` : ''}`}
                          className="flex items-center justify-center gap-2"
                        >
                          Create account
                          <ArrowRight className="size-4" />
                        </a>
                      </Button>
                    </div>

                  </div>
                </div>

                <div className="text-center pt-1">
                  <button onClick={() => { setShortenedUrl(""); setUrl(""); setError(""); }} className="text-sm font-medium text-muted-foreground cursor-pointer hover:text-primary transition-colors underline-offset-4 hover:underline">
                    Shorten another link
                  </button>
                </div>
              </div>
            </div>
          )}
          {error && <p className="text-red-500 text-sm mt-3 animate-in fade-in">{error}</p>}
        </div>

        {/* Dashboard Product Visualization */}
        <div className="mt-16 md:mt-24 mx-auto max-w-[65rem] w-full relative perspective-1000">
          <div className="relative rounded-xl border border-border bg-card shadow-2xl overflow-hidden ring-1 ring-border/50">
            
            {/* Window Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-muted/50 w-full">
              <div className="flex gap-2 w-20">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-amber-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
              </div>
              <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                <LayoutDashboard className="w-4 h-4 text-primary" />
                Dashboard
              </div>
              <div className="flex gap-4 items-center w-20 justify-end">
                <Bell className="w-4 h-4 text-muted-foreground hidden sm:block" />
                <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-primary to-primary/60" />
              </div>
            </div>
            
            {/* Dashboard Body */}
            <div className="flex bg-background text-left relative w-full h-full min-h-[600px] overflow-hidden">
              {/* Sidebar */}
              <div className="hidden md:flex w-16 shrink-0 flex-col items-center py-6 border-r border-border space-y-6">
                <div className="p-2 rounded bg-primary/10"><LayoutDashboard className="w-5 h-5 text-primary" /></div>
                <div className="p-2 text-muted-foreground hover:text-foreground transition-colors"><Link2 className="w-5 h-5" /></div>
                <div className="p-2 text-muted-foreground hover:text-foreground transition-colors"><BarChart3 className="w-5 h-5" /></div>
                <div className="p-2 text-muted-foreground hover:text-foreground transition-colors"><Globe className="w-5 h-5" /></div>
                <div className="p-2 text-muted-foreground hover:text-foreground transition-colors"><Settings className="w-5 h-5" /></div>
              </div>
              
              {/* Main Content Area */}
              <div className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 h-full overflow-y-auto">
                <div className="flex items-center justify-between mb-6 lg:mb-8">
                  <h2 className="text-xl sm:text-2xl font-semibold text-foreground">Dashboard Overview</h2>
                </div>

                <div className="flex flex-col xl:flex-row gap-6 lg:gap-8 w-full">
                  {/* Left Column: Big Chart */}
                  <div className="flex-1 min-w-0 flex flex-col gap-6">
                    <div className="p-4 sm:p-6 rounded-xl bg-muted/20 border border-border shadow-inner w-full overflow-hidden">
                      <div className="flex items-center justify-between mb-8 text-sm">
                        <span className="font-medium text-foreground">Total Link Clicks</span>
                        <div className="flex items-center gap-1 text-muted-foreground bg-background border border-border rounded px-2 py-1 shrink-0">
                          Last 30 days <ChevronDown className="w-4 h-4" />
                        </div>
                      </div>
                      
                      <div className="relative h-48 sm:h-64 w-full">
                        <div className="absolute inset-0 flex flex-col justify-between py-2 border-l border-b border-border text-[10px] text-muted-foreground pl-2">
                          <div className="-mt-2">200</div>
                          <div>150</div>
                          <div>100</div>
                          <div>50</div>
                          <div className="flex justify-between w-full mt-4 -ml-4 pr-2">
                            <span className="hidden sm:inline"></span>
                            <span>6 days</span>
                            <span className="hidden md:inline">12 days</span>
                            <span>18 days</span>
                            <span className="hidden md:inline">24 days</span>
                            <span>30 days</span>
                          </div>
                        </div>
                        {/* SVG Area Chart */}
                        <div className="absolute inset-x-0 bottom-6 top-2 left-6 overflow-hidden">
                          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full drop-shadow-md">
                            <defs>
                              <linearGradient id="chartGradHero" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" className="text-primary" stopColor="currentColor" stopOpacity="0.3" />
                                <stop offset="100%" className="text-primary" stopColor="currentColor" stopOpacity="0" />
                              </linearGradient>
                            </defs>
                            <path d="M0,90 Q15,80 30,70 T55,60 T75,40 T100,10 L100,100 L0,100 Z" fill="url(#chartGradHero)" />
                            <path d="M0,90 Q15,80 30,70 T55,60 T75,40 T100,10" fill="none" className="text-primary" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                          </svg>
                        </div>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
                      <div className="p-4 sm:p-5 rounded-xl bg-muted/20 border border-border">
                        <h4 className="text-sm font-medium text-foreground mb-4">Device Breakdown</h4>
                        <div className="space-y-4">
                          <div className="flex items-center justify-between text-sm text-muted-foreground">
                            <div className="flex items-center gap-2 text-foreground"><Monitor className="w-4 h-4 text-blue-500"/> Desktop</div>
                            <span>55%</span>
                          </div>
                          <div className="flex items-center justify-between text-sm text-muted-foreground">
                            <div className="flex items-center gap-2 text-foreground"><Smartphone className="w-4 h-4 text-purple-500"/> Mobile</div>
                            <span>39%</span>
                          </div>
                          <div className="flex items-center justify-between text-sm text-muted-foreground">
                            <div className="flex items-center gap-2"><Tablet className="w-4 h-4"/> Tablet</div>
                            <span>6%</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="p-4 sm:p-5 rounded-xl bg-muted/20 border border-border">
                        <h4 className="text-sm font-medium text-foreground mb-4">Top Referrers</h4>
                        <div className="space-y-4 text-sm text-muted-foreground">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-medium">in LinkedIn</div>
                            <span>28%</span>
                          </div>
                          <div className="w-full h-1 bg-border rounded-full"><div className="w-[28%] h-full bg-blue-500 rounded-full" /></div>
                          
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2 font-medium text-foreground">𝕏 Twitter</div>
                            <span>11%</span>
                          </div>
                          <div className="w-full h-1 bg-border rounded-full"><div className="w-[11%] h-full bg-foreground rounded-full" /></div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Right Column: Floating Widgets Layout Fixed */}
                  <div className="w-full xl:w-[320px] shrink-0 flex flex-col gap-6 relative z-20">
                    <div className="p-5 sm:p-6 rounded-xl bg-card border border-border shadow-xl backdrop-blur-xl w-full">
                      <h4 className="text-sm font-medium text-foreground mb-4">Link performance</h4>
                      <div className="flex items-center justify-between p-3 rounded bg-muted border border-border mb-4 font-mono text-sm max-w-full">
                        <span className="text-foreground truncate mr-2">urst.in/product-launch</span>
                        <ExternalLink className="w-4 h-4 text-muted-foreground shrink-0" />
                      </div>
                      <div className="flex items-center gap-6 text-sm">
                        <div>
                          <p className="text-muted-foreground text-xs mb-1">Total Clicks</p>
                          <p className="text-foreground font-bold text-lg">24,580</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground text-xs mb-1">CTR</p>
                          <p className="text-green-500 dark:text-green-400 font-bold text-lg">4.8%</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="p-5 sm:p-6 rounded-xl bg-card border border-border shadow-xl backdrop-blur-xl w-full">
                      <h4 className="text-sm font-medium text-foreground mb-4">Geolocation Data</h4>
                      <div className="relative h-24 mb-4 flex justify-center opacity-80 w-full overflow-hidden">
                        {/* Abstract World Map with dots */}
                        <svg viewBox="0 0 100 50" className="w-full h-full max-h-24 fill-muted-foreground/30">
                          <circle cx="20" cy="20" r="1.5" className="fill-primary drop-shadow-[0_0_4px_var(--primary)] animate-pulse" />
                          <circle cx="25" cy="18" r="1" className="fill-primary" />
                          <circle cx="45" cy="15" r="2" className="fill-purple-500 drop-shadow-[0_0_6px_rgba(168,85,247,0.8)]" />
                          <circle cx="42" cy="12" r="1" className="fill-muted-foreground" />
                          <circle cx="75" cy="22" r="1.5" className="fill-primary" />
                          <circle cx="80" cy="35" r="1" className="fill-muted-foreground" />
                          <circle cx="50" cy="35" r="1" className="fill-muted-foreground" />
                        </svg>
                      </div>
                      <div className="space-y-2 text-xs">
                        <div className="flex items-center justify-between text-foreground"><span>United States:</span> <span className="text-muted-foreground">35%</span></div>
                        <div className="flex items-center justify-between text-foreground"><span>United Kingdom:</span> <span className="text-muted-foreground">20%</span></div>
                        <div className="flex items-center justify-between text-foreground"><span>Germany:</span> <span className="text-muted-foreground">15%</span></div>
                        <div className="flex items-center justify-between text-foreground"><span>Canada:</span> <span className="text-muted-foreground">10%</span></div>
                      </div>
                    </div>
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
