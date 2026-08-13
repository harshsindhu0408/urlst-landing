import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { 
  BarChart3, Globe, Smartphone, Compass, 
  MapPin, MousePointerClick, TrendingUp, UserCheck
} from 'lucide-react'

export default function AnalyticsPage() {
  const metricCards = [
    {
      title: "Real-time Click Tracking",
      desc: "Watch your campaigns perform directly in real-time. Millisecond-accurate timestamping ensures your dashboard perfectly reflects reality.",
      icon: <MousePointerClick className="w-6 h-6 text-primary" />
    },
    {
      title: "Geographical/Location Analytics",
      desc: "Track down where your audience lives. Get granular data detailing countries, regions, and cities for every single click.",
      icon: <MapPin className="w-6 h-6 text-blue-500" />
    },
    {
      title: "Device, Browser & OS Analytics",
      desc: "Know what hardware and software your users are running. Filter hits by iOS vs Android, Chrome vs Safari, and Mobile vs Desktop.",
      icon: <Smartphone className="w-6 h-6 text-purple-500" />
    },
    {
      title: "Referrer Tracking",
      desc: "See exactly which social network, email campaign, or third-party website sent the traffic your way.",
      icon: <Compass className="w-6 h-6 text-emerald-500" />
    },
    {
      title: "Marketing Campaigns & Templates",
      desc: "Automatically append UTM parameters. Use custom templates to enforce tracking consistency across your marketing team.",
      icon: <TrendingUp className="w-6 h-6 text-orange-500" />
    },
    {
      title: "Categorization & Collections",
      desc: "Group metrics by tags and folders. Analyze the aggregate performance of entire campaigns without querying lines on a spreadsheet.",
      icon: <UserCheck className="w-6 h-6 text-pink-500" />
    }
  ]

  return (
    <>
      <Navbar />
      <main className="flex-1 pt-24 pb-20 bg-background text-foreground overflow-hidden">
        
        <section className="py-16 md:py-24 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            <BarChart3 className="w-4 h-4 fill-primary" />
            UNMATCHED INSIGHTS
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-8">
            Know <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-500">everything</span> about<br /> your audience.
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
            URLST acts as a full-scale analytics engine for your links. Once you share a link, we track, process, and beautifully visualize exactly how the internet interacts with it.
          </p>
        </section>

        <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pb-24 relative">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {metricCards.map((card, idx) => (
              <div key={idx} className="relative group rounded-2xl border border-border bg-card p-8 shadow-sm hover:shadow-lg transition-all hover:-translate-y-1 overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity transform translate-x-4 -translate-y-4 scale-150">
                  {card.icon}
                </div>
                <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center mb-6 relative z-10">
                  {card.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 relative z-10">{card.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed relative z-10">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>
          
        </section>
      </main>
      <Footer />
    </>
  )
}
