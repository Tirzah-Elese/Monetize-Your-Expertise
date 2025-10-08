import { notFound } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { AIMasteryLesson } from "@/components/ai-mastery-lesson"
import { Brain, MessageSquare, Target, Zap, Check } from "lucide-react"

const lessons = {
  "1": {
    title: "AI Basics: Understanding ChatGPT",
    content: [
      {
        type: "intro",
        text: "AI is not magic - it's a powerful tool that can help you think, create, and build faster. Think of ChatGPT as your business partner who never gets tired, always has ideas, and can help you with almost anything.",
      },
      {
        type: "principle",
        title: "What AI Can Do",
        points: [
          "Generate ideas and brainstorm possibilities",
          "Write and edit content (social media, emails, descriptions)",
          "Research and summarize information",
          "Help you think through problems and decisions",
          "Create variations and alternatives quickly",
        ],
      },
      {
        type: "principle",
        title: "What AI Cannot Do",
        points: [
          "Replace your unique expertise and experience",
          "Make final decisions for you",
          "Guarantee accuracy without your verification",
          "Understand your specific audience like you do",
        ],
      },
      {
        type: "key-insight",
        text: "The best results come from combining AI's speed and creativity with YOUR expertise and judgment. You're the expert - AI is your assistant.",
      },
      {
        type: "practice",
        prompt:
          "I'm exploring starting a business around [your skill/passion]. What are 5 different ways I could package this as a service or product?",
        context: "Try this prompt with your own skill. Notice how AI gives you options you can then refine.",
      },
    ],
    nextLesson: 2,
  },
  "2": {
    title: "The Art of Prompting",
    content: [
      {
        type: "intro",
        text: "The quality of AI's output depends entirely on the quality of your input. Great prompts get great results. Let's learn the formula.",
      },
      {
        type: "principle",
        title: "The 4-Part Prompt Formula",
        points: [
          "ROLE: Tell AI who to be (expert marketer, business coach, etc.)",
          "CONTEXT: Give background about your situation",
          "TASK: Be specific about what you want",
          "FORMAT: Specify how you want the output (list, paragraph, table)",
        ],
      },
      {
        type: "example",
        bad: "Write a social media post",
        good: "You're a social media expert for small businesses. I'm launching a coaching service for parents who want to start online businesses. Write 3 Instagram captions (150 words each) that are warm, encouraging, and include a call-to-action to book a free discovery call.",
        explanation:
          "The good prompt includes role, context, specific task, and format. This gets you usable content immediately.",
      },
      {
        type: "key-insight",
        text: "Specificity is your superpower. The more details you provide, the better AI can help you. Don't be vague - be precise about what you need.",
      },
      {
        type: "practice",
        prompt:
          "You're an expert in [your industry]. I'm creating a [product/service] for [target audience] who struggle with [problem]. Generate 5 compelling headlines for my landing page that speak directly to their pain point and promise a transformation.",
        context:
          "Fill in the brackets with your business details. See how the structure guides AI to give you exactly what you need.",
      },
    ],
    nextLesson: 3,
  },
  "3": {
    title: "Getting Specific Results",
    content: [
      {
        type: "intro",
        text: "Your first AI output is rarely perfect - and that's okay! The real skill is in refining and iterating to get exactly what you need.",
      },
      {
        type: "principle",
        title: "The Refinement Process",
        points: [
          "Start broad, then narrow down",
          "Ask for variations and alternatives",
          "Request specific changes (tone, length, style)",
          "Combine the best parts of multiple outputs",
          "Always add your personal touch at the end",
        ],
      },
      {
        type: "example",
        bad: "That's not quite right. Try again.",
        good: "This is good, but can you make it more conversational and less formal? Also, shorten each point to one sentence, and add a specific example for point #3.",
        explanation: "Specific feedback gets specific improvements. Tell AI exactly what to change.",
      },
      {
        type: "principle",
        title: "Power Phrases for Refinement",
        points: [
          "Make it more [adjective]: conversational, professional, exciting, simple",
          "Change the tone to [style]: friendly, authoritative, inspiring, casual",
          "Rewrite this for [audience]: beginners, experts, busy parents, teenagers",
          "Give me 3 variations of this with different angles",
          "Expand on point #2 with a specific example",
        ],
      },
      {
        type: "key-insight",
        text: "Think of AI as clay you're sculpting. Your first prompt creates the rough shape. Your follow-up prompts refine it into exactly what you need.",
      },
      {
        type: "practice",
        prompt:
          "Create a 30-second elevator pitch for my business: [describe your business]. Then give me 3 variations: one that emphasizes the transformation, one that leads with a question, and one that starts with a bold statement.",
        context: "Practice asking for variations. This teaches you how to explore different angles quickly.",
      },
    ],
    nextLesson: 4,
  },
  "4": {
    title: "AI for Business Creation",
    content: [
      {
        type: "intro",
        text: "Now let's put it all together. You'll use AI to create real business assets you can use immediately to launch and grow your business.",
      },
      {
        type: "principle",
        title: "Business Assets You Can Create with AI",
        points: [
          "Brand messaging and positioning",
          "Social media content calendar",
          "Product/service descriptions",
          "Email sequences",
          "Landing page copy",
          "Video scripts",
          "Lead magnets and free resources",
        ],
      },
      {
        type: "principle",
        title: "The Business Creation Workflow",
        points: [
          "Start with your Business Spark Map (your completed discovery)",
          "Use AI to brainstorm and generate first drafts",
          "Refine with specific feedback",
          "Add your personal voice and expertise",
          "Test with your audience and iterate",
        ],
      },
      {
        type: "example",
        bad: "Write social media posts for my business",
        good: "Based on my Business Spark Map: I help [audience] solve [problem] using my expertise in [skills] because I'm passionate about [passion]. Create a 30-day social media content calendar with 3 posts per week. Mix educational tips, personal stories, and promotional content. Each post should be 150-200 words with 3-5 relevant hashtags.",
        explanation:
          "This prompt connects your discovery work to actionable content creation. It's specific, strategic, and ready to use.",
      },
      {
        type: "key-insight",
        text: "The Business Creation Lab will guide you through creating every asset you need. You'll have a complete business launch kit by the end.",
      },
      {
        type: "practice",
        prompt:
          "I'm ready to create my business assets. Based on everything I've learned, help me create: 1) My brand positioning statement, 2) My ideal client description, 3) My unique value proposition. Use my Business Spark Map as the foundation.",
        context: "This is your bridge to the Business Creation Lab. You're ready to build!",
      },
    ],
    nextLesson: null,
  },
}

export default function LessonPage({ params }: { params: { id: string } }) {
  const lesson = lessons[params.id as keyof typeof lessons]

  if (!lesson) {
    notFound()
  }

  const lessonNav = [
    { id: 1, title: "AI Basics", icon: Brain },
    { id: 2, title: "Prompting", icon: MessageSquare },
    { id: 3, title: "Specific Results", icon: Target },
    { id: 4, title: "Business Creation", icon: Zap },
  ]

  const currentLessonId = Number.parseInt(params.id)

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="mb-8">
          <Link href="/ai-mastery">
            <Button variant="ghost">← Back to AI Mastery</Button>
          </Link>
        </div>

        <Card className="p-4 mb-8 bg-white/80 backdrop-blur">
          <div className="flex items-center justify-between gap-2">
            {lessonNav.map((item) => {
              const Icon = item.icon
              const isActive = item.id === currentLessonId
              const isCompleted = item.id < currentLessonId

              return (
                <Link key={item.id} href={`/ai-mastery/lesson/${item.id}`} className="flex-1">
                  <div
                    className={`flex flex-col items-center gap-2 p-3 rounded-lg transition-all ${
                      isActive
                        ? "bg-purple-100 border-2 border-purple-500"
                        : isCompleted
                          ? "bg-green-50 border-2 border-green-300 hover:bg-green-100"
                          : "bg-gray-50 border-2 border-gray-200 hover:bg-gray-100"
                    }`}
                  >
                    <div className="relative">
                      <Icon
                        className={`w-6 h-6 ${
                          isActive ? "text-purple-600" : isCompleted ? "text-green-600" : "text-gray-400"
                        }`}
                      />
                      {isCompleted && (
                        <Check className="w-4 h-4 text-green-600 absolute -top-1 -right-1 bg-white rounded-full" />
                      )}
                    </div>
                    <span
                      className={`text-xs font-medium text-center ${
                        isActive ? "text-purple-900" : isCompleted ? "text-green-900" : "text-gray-600"
                      }`}
                    >
                      {item.title}
                    </span>
                  </div>
                </Link>
              )
            })}
          </div>
        </Card>

        <AIMasteryLesson title={lesson.title} content={lesson.content} nextLesson={lesson.nextLesson} />
      </div>
    </div>
  )
}
