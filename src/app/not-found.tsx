import Link from 'next/link'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Link2Off, ArrowLeft, Home } from 'lucide-react'

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="flex-1 flex flex-col items-center justify-center min-h-screen pt-24 pb-16 relative overflow-hidden bg-background text-foreground">
        
        {/* Abstract shapes in the background */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[600px] h-[400px] bg-primary/10 blur-[100px] rounded-[100%] pointer-events-none -z-10" />
        
        <div className="max-w-2xl mx-auto px-4 text-center relative z-10 w-full">
          
          <div className="mb-10 relative inline-block">
            <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full scale-150 animate-pulse" />
            <div className="relative flex items-center justify-center w-24 h-24 sm:w-28 sm:h-28 rounded-3xl bg-card border border-border shadow-2xl -rotate-6 hover:rotate-3 transition-transform duration-500 ease-out">
              <Link2Off className="w-10 h-10 sm:w-12 sm:h-12 text-primary" strokeWidth={1.5} />
            </div>
          </div>
          
          <h1 className="text-8xl md:text-[10rem] font-extrabold tracking-tighter mb-2 text-transparent bg-clip-text bg-gradient-to-b from-foreground to-muted-foreground/30">
            404
          </h1>
          
          <h2 className="text-2xl md:text-3xl font-semibold mb-6">Whoops! Dead End.</h2>
          
          <p className="text-lg text-muted-foreground mb-12 leading-relaxed max-w-lg mx-auto">
            We couldn't track down the page you requested. The link might be expired, broken, or simply mistyped. Not every link makes it to its destination.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="lg"
              asChild
              className="h-14 rounded-full px-8 text-base shadow-xl"
            >
              <Link
                href="/"
                className="flex h-full w-full items-center justify-center gap-2 leading-none"
              >
                <ArrowLeft className="block size-4 shrink-0" />
                <span className="block">Back to Dashboard</span>
              </Link>
            </Button>

            <Button
              size="lg"
              variant="outline"
              asChild
              className="h-14 rounded-full bg-background px-8 text-base shadow-sm hover:bg-muted"
            >
              <Link
                href="/"
                className="flex h-full w-full items-center justify-center gap-2 leading-none"
              >
                <Home className="block size-4 shrink-0" />
                <span className="block">Homepage</span>
              </Link>
            </Button>
          </div>
          
        </div>
      </main>
      <Footer />
    </>
  )
}
