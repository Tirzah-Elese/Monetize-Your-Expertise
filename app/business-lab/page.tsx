import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Rocket, MessageSquare, FileText, Mail, Globe, Video, Gift } from "lucide-react"

export default function BusinessLabPage() {
  const assets = [
    {
      id: "brand-voice",
      title: "Brand Voice & Messaging",
      description: "Define your unique brand voice, positioning statement, and core messaging",
      icon: MessageSquare,
      color: "purple",
      duration: "10 min",
    },
    {
      id: "social-content",
      title: "Social Media Content",
      description: "Generate a 30-day content calendar with posts, captions, and hashtags",
      icon: Globe,
      color: "blue",
      duration: "15 min",
    },
    {
      id: "product-copy",
      title: "Product/Service Descriptions",
      description: "Create compelling descriptions that sell your offerings",
      icon: FileText,
      color: "green",
      duration: "10 min",
    },
    {
      id: "email-sequence",
      title: "Email Welcome Sequence",
      description: "Build a 5-email sequence to nurture new subscribers",
      icon: Mail,
      color: "orange",
      duration: "15 min",
    },
    {
      id: "video-scripts",
      title: "Video Scripts",
      description: "Create scripts for TikTok, Instagram Reels, and YouTube videos",
      icon: Video,
      color: "red",
      duration: "12 min",
    },
    {
      id: "lead-magnet",
      title: "Lead Magnet Ideas",
      description: "Generate ideas and outlines for free resources to attract customers",
      icon: Gift,
      color: "teal",
      duration: "8 min",
    },
  ]

  const colorClasses = {
    purple: "from-purple-50 to-purple-100 border-purple-200",
    blue: "from-blue-50 to-blue-100 border-blue-200",
    green: "from-green-50 to-green-100 border-green-200",
    orange: "from-orange-50 to-orange-100 border-orange-200",
    red: "from-red-50 to-red-100 border-red-200",
    teal: "from-teal-50 to-teal-100 border-teal-200",
  }

  const iconColorClasses = {
    purple: "bg-purple-100 text-purple-600",
    blue: "bg-blue-100 text-blue-600",
    green: "bg-green-100 text-green-600",
    orange: "bg-orange-100 text-orange-600",
    red: "bg-red-100 text-red-600",
    teal: "bg-teal-100 text-teal-600",
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <div className="container mx-auto px-4 py-12 max-w-5xl">
        <div className="mb-8">
          <Link href="/">
            <Button variant="ghost">← Back to Home</Button>
          </Link>
        </div>

        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 mb-4">
            <Rocket className="w-8 h-8 text-purple-600" />
            <h1 className="text-4xl font-bold">Business Creation Lab</h1>
          </div>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
            Use AI to create all the business assets you need to launch and grow
          </p>
        </div>

        <Card className="p-6 mb-8 bg-gradient-to-br from-yellow-50 to-orange-50 border-2 border-yellow-300">
          <p className="text-center">
            <span className="font-semibold">Pro Tip:</span> Each tool uses your Business Spark Map as the foundation.
            The AI already knows your skills, passions, and target audience - it will create personalized content for
            YOUR business.
          </p>
        </Card>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {assets.map((asset) => {
            const Icon = asset.icon
            return (
              <Link key={asset.id} href={`/business-lab/${asset.id}`}>
                <Card
                  className={`p-6 bg-gradient-to-br ${colorClasses[asset.color as keyof typeof colorClasses]} border-2 hover:shadow-lg transition-all cursor-pointer h-full`}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-12 h-12 rounded-full ${iconColorClasses[asset.color as keyof typeof iconColorClasses]} flex items-center justify-center flex-shrink-0`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="text-lg font-semibold">{asset.title}</h3>
                        <span className="text-xs text-muted-foreground">{asset.duration}</span>
                      </div>
                      <p className="text-sm text-muted-foreground">{asset.description}</p>
                    </div>
                  </div>
                </Card>
              </Link>
            )
          })}
        </div>

        <Card className="p-6 bg-white/80 backdrop-blur text-center">
          <h3 className="font-semibold mb-2">Ready to Launch?</h3>
          <p className="text-muted-foreground mb-4">
            Once you've created your assets, get your complete Launch Kit with everything organized and ready to use
          </p>
          <Link href="/launch-kit">
            <Button size="lg" className="bg-gradient-to-r from-purple-600 to-blue-600">
              Get Your Launch Kit
            </Button>
          </Link>
        </Card>
      </div>
    </div>
  )
}
