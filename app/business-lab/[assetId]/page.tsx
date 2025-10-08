import { notFound } from "next/navigation"
import Link from "next/link"
import { Card } from "@/components/ui/card"
import { MessageSquare, Globe, FileText, Mail, Video, Gift, Check } from "lucide-react"
import { AssetCreator } from "@/components/asset-creator"

const assets = {
  "brand-voice": {
    title: "Brand Voice & Messaging",
    description: "Let's define your unique brand voice and core messaging that will guide all your content",
    fields: [
      {
        id: "target-audience",
        label: "Who is your ideal customer?",
        placeholder: "e.g., Busy parents who want to start an online business",
        type: "text",
      },
      {
        id: "transformation",
        label: "What transformation do you provide?",
        placeholder: "e.g., From feeling stuck in a 9-5 to running a profitable online business",
        type: "text",
      },
      {
        id: "tone",
        label: "What tone best represents you?",
        placeholder: "e.g., Warm, encouraging, practical, no-nonsense",
        type: "text",
      },
    ],
    promptTemplate: `Based on my Business Spark Map:
- Skills: {skills}
- Passions: {passions}
- Problems I solve: {problems}
- Monetization: {monetization}

And these details:
- Target Audience: {target-audience}
- Transformation: {transformation}
- Desired Tone: {tone}

Create:
1. A brand positioning statement (2-3 sentences)
2. My unique value proposition (1 sentence)
3. 5 core brand messages I should consistently communicate
4. 3 example social media captions in my brand voice`,
  },
  "social-content": {
    title: "Social Media Content Calendar",
    description: "Generate a month of engaging social media content tailored to your business",
    fields: [
      {
        id: "platform",
        label: "Primary platform?",
        placeholder: "e.g., Instagram, TikTok, LinkedIn",
        type: "text",
      },
      {
        id: "content-mix",
        label: "What content mix do you want?",
        placeholder: "e.g., 40% educational, 30% personal stories, 30% promotional",
        type: "text",
      },
      {
        id: "posting-frequency",
        label: "How often will you post?",
        placeholder: "e.g., 3 times per week",
        type: "text",
      },
    ],
    promptTemplate: `Based on my business:
- Skills: {skills}
- Target Audience: {target-audience}
- Problems I solve: {problems}

Create a 30-day content calendar for {platform} with {posting-frequency} posts.

Content mix: {content-mix}

For each post provide:
1. Post topic/theme
2. Caption (150-200 words)
3. Call-to-action
4. 5 relevant hashtags

Format as a table with columns: Day, Topic, Caption, CTA, Hashtags`,
  },
  "product-copy": {
    title: "Product/Service Descriptions",
    description: "Create compelling copy that sells your offerings",
    fields: [
      {
        id: "offering-name",
        label: "What are you selling?",
        placeholder: "e.g., 1-on-1 Business Coaching, Online Course, Digital Templates",
        type: "text",
      },
      {
        id: "price-point",
        label: "Price point?",
        placeholder: "e.g., $497, $97/month, $29",
        type: "text",
      },
      {
        id: "key-benefits",
        label: "Top 3 benefits?",
        placeholder: "e.g., Save 10 hours/week, Increase revenue by 50%, Gain clarity and confidence",
        type: "textarea",
      },
    ],
    promptTemplate: `Based on my expertise in {skills} and my passion for {passions}, I'm offering:

Product/Service: {offering-name}
Price: {price-point}
Key Benefits: {key-benefits}
Target Customer: {target-audience}

Create:
1. A compelling headline (10 words max)
2. A subheadline that expands on the promise (20 words)
3. A detailed description (150 words) that speaks to pain points and transformation
4. A bullet list of 5 specific outcomes/features
5. A strong call-to-action`,
  },
  "email-sequence": {
    title: "Email Welcome Sequence",
    description: "Build a nurturing email sequence for new subscribers",
    fields: [
      {
        id: "lead-magnet",
        label: "What free resource are they getting?",
        placeholder: "e.g., Business Idea Starter Kit, Free Training Video, Checklist",
        type: "text",
      },
      {
        id: "main-offer",
        label: "What's your main paid offer?",
        placeholder: "e.g., Coaching program, Online course, Membership",
        type: "text",
      },
    ],
    promptTemplate: `I need a 5-email welcome sequence for new subscribers who downloaded: {lead-magnet}

My business:
- I help: {target-audience}
- With: {problems}
- Using my expertise in: {skills}
- Main offer: {main-offer}

Create 5 emails:
Email 1 (Day 0): Deliver the lead magnet + introduce myself
Email 2 (Day 2): Share my story and why I'm passionate about this
Email 3 (Day 4): Provide valuable tip/insight related to their problem
Email 4 (Day 6): Case study or success story
Email 5 (Day 8): Introduce my main offer with special bonus

For each email provide:
- Subject line
- Preview text
- Email body (200-300 words)
- Call-to-action`,
  },
  "video-scripts": {
    title: "Video Scripts",
    description: "Create engaging scripts for short-form and long-form video content",
    fields: [
      {
        id: "video-type",
        label: "What type of video?",
        placeholder: "e.g., TikTok/Reel (30-60 sec), YouTube (5-10 min)",
        type: "text",
      },
      {
        id: "video-topic",
        label: "Video topic/angle?",
        placeholder: "e.g., 3 mistakes beginners make, My story of starting, How to get your first client",
        type: "text",
      },
    ],
    promptTemplate: `Create a {video-type} script about: {video-topic}

My business context:
- I teach/help with: {problems}
- My expertise: {skills}
- Target audience: {target-audience}

Provide:
1. Hook (first 3 seconds to grab attention)
2. Full script with timing markers
3. Key points to emphasize
4. Call-to-action at the end
5. Suggested text overlays or captions
6. Video description for the platform`,
  },
  "lead-magnet": {
    title: "Lead Magnet Ideas & Outline",
    description: "Generate ideas for free resources that attract your ideal customers",
    fields: [
      {
        id: "customer-struggle",
        label: "What's your customer's biggest struggle?",
        placeholder: "e.g., Don't know where to start, Overwhelmed by options, Lack of confidence",
        type: "text",
      },
      {
        id: "quick-win",
        label: "What quick win can you provide?",
        placeholder: "e.g., A simple framework, A checklist, A template they can use immediately",
        type: "text",
      },
    ],
    promptTemplate: `Based on my business helping {target-audience} with {problems}:

Their biggest struggle: {customer-struggle}
Quick win I can provide: {quick-win}

Generate:
1. 5 lead magnet ideas (with titles) that would attract my ideal customer
2. For the best idea, create a detailed outline including:
   - Title and subtitle
   - Introduction (what they'll learn)
   - Main sections/chapters
   - Key takeaways
   - Call-to-action to work with me further
3. Landing page headline and description to promote this lead magnet`,
  },
}

const assetNav = [
  { id: "brand-voice", title: "Brand Voice", icon: MessageSquare },
  { id: "social-content", title: "Social Media", icon: Globe },
  { id: "product-copy", title: "Product Copy", icon: FileText },
  { id: "email-sequence", title: "Email Sequence", icon: Mail },
  { id: "video-scripts", title: "Video Scripts", icon: Video },
  { id: "lead-magnet", title: "Lead Magnet", icon: Gift },
]

export default function AssetCreatorPage({ params }: { params: { assetId: string } }) {
  const asset = assets[params.assetId as keyof typeof assets]

  if (!asset) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <div className="container mx-auto px-4 py-8 max-w-5xl">
        <Card className="p-3 mb-8 bg-white/80 backdrop-blur">
          <div className="grid grid-cols-2 md:grid-cols-6 gap-2">
            {assetNav.map((item) => {
              const Icon = item.icon
              const isActive = item.id === params.assetId
              const isCompleted = false // TODO: Track completion status

              return (
                <Link key={item.id} href={`/business-lab/${item.id}`}>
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
                        className={`w-5 h-5 ${
                          isActive ? "text-purple-600" : isCompleted ? "text-green-600" : "text-gray-400"
                        }`}
                      />
                      {isCompleted && (
                        <Check className="w-3 h-3 text-green-600 absolute -top-1 -right-1 bg-white rounded-full" />
                      )}
                    </div>
                    <span
                      className={`text-xs font-medium text-center leading-tight ${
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

        <AssetCreator asset={asset} assetId={params.assetId} />
      </div>
    </div>
  )
}
