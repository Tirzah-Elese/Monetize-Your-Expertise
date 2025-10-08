import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Brain, MessageSquare, Target, Zap, ArrowRight, BookOpen } from "lucide-react"

export default function AIMasteryPage() {
  const lessons = [
    {
      id: 1,
      title: "AI Basics: Understanding ChatGPT",
      description: "Learn what AI can and cannot do, and how to think about AI as your business partner",
      icon: Brain,
      duration: "5 min",
      color: "blue",
    },
    {
      id: 2,
      title: "The Art of Prompting",
      description: "Master the fundamentals of writing effective prompts that get you exactly what you need",
      icon: MessageSquare,
      duration: "8 min",
      color: "purple",
    },
    {
      id: 3,
      title: "Getting Specific Results",
      description: "Learn how to refine, iterate, and guide AI to produce professional-quality outputs",
      icon: Target,
      duration: "7 min",
      color: "green",
    },
    {
      id: 4,
      title: "AI for Business Creation",
      description: "Apply your AI skills to create real business assets: copy, content, and strategy",
      icon: Zap,
      duration: "10 min",
      color: "orange",
    },
  ]

  const colorClasses = {
    blue: "from-blue-50 to-blue-100 border-blue-200",
    purple: "from-purple-50 to-purple-100 border-purple-200",
    green: "from-green-50 to-green-100 border-green-200",
    orange: "from-orange-50 to-orange-100 border-orange-200",
  }

  const iconColorClasses = {
    blue: "bg-blue-100 text-blue-600",
    purple: "bg-purple-100 text-purple-600",
    green: "bg-green-100 text-green-600",
    orange: "bg-orange-100 text-orange-600",
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="mb-8">
          <Link href="/">
            <Button variant="ghost" className="mb-4">
              ← Back to Home
            </Button>
          </Link>
        </div>

        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 mb-4">
            <BookOpen className="w-8 h-8 text-purple-600" />
            <h1 className="text-4xl font-bold">AI Mastery Training</h1>
          </div>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
            Learn how to use AI effectively to research, validate, and build your business
          </p>
        </div>

        <div className="space-y-6 mb-12">
          {lessons.map((lesson) => {
            const Icon = lesson.icon
            return (
              <Link key={lesson.id} href={`/ai-mastery/lesson/${lesson.id}`}>
                <Card
                  className={`p-6 bg-gradient-to-br ${colorClasses[lesson.color as keyof typeof colorClasses]} border-2 hover:shadow-lg transition-all cursor-pointer`}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-12 h-12 rounded-full ${iconColorClasses[lesson.color as keyof typeof iconColorClasses]} flex items-center justify-center flex-shrink-0`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="text-xl font-semibold">{lesson.title}</h3>
                        <span className="text-sm text-muted-foreground">{lesson.duration}</span>
                      </div>
                      <p className="text-muted-foreground mb-3">{lesson.description}</p>
                      <div className="flex items-center gap-2 text-sm font-medium text-purple-600">
                        Start Lesson <ArrowRight className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </Card>
              </Link>
            )
          })}
        </div>

        <Card className="p-6 bg-white/80 backdrop-blur text-center">
          <p className="text-muted-foreground mb-4">
            Complete all lessons to unlock the Business Creation Lab where you'll use AI to build your actual business
            assets
          </p>
          <Link href="/business-lab">
            <Button size="lg">Continue to Business Creation Lab</Button>
          </Link>
        </Card>
      </div>
    </div>
  )
}
