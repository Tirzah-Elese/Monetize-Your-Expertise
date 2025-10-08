"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { CheckCircle2, Lightbulb, AlertCircle, Sparkles } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

type ContentBlock = {
  type: "intro" | "principle" | "example" | "key-insight" | "practice"
  text?: string
  title?: string
  points?: string[]
  bad?: string
  good?: string
  explanation?: string
  prompt?: string
  context?: string
}

type AIMasteryLessonProps = {
  title: string
  content: ContentBlock[]
  nextLesson: number | null
}

export function AIMasteryLesson({ title, content, nextLesson }: AIMasteryLessonProps) {
  const [practiceNotes, setPracticeNotes] = useState("")

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold mb-2">{title}</h1>
      </div>

      {content.map((block, index) => {
        if (block.type === "intro") {
          return (
            <Card key={index} className="p-6 bg-white/80 backdrop-blur">
              <p className="text-lg leading-relaxed">{block.text}</p>
            </Card>
          )
        }

        if (block.type === "principle") {
          return (
            <Card key={index} className="p-6 bg-blue-50 border-2 border-blue-200">
              <div className="flex items-start gap-3 mb-4">
                <CheckCircle2 className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                <h3 className="text-xl font-semibold">{block.title}</h3>
              </div>
              <ul className="space-y-2 ml-9">
                {block.points?.map((point, i) => (
                  <li key={i} className="text-muted-foreground">
                    • {point}
                  </li>
                ))}
              </ul>
            </Card>
          )
        }

        if (block.type === "example") {
          return (
            <Card key={index} className="p-6 bg-purple-50 border-2 border-purple-200">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-purple-600" />
                Example: Good vs. Bad Prompts
              </h3>
              <div className="space-y-4">
                <div className="p-4 bg-red-50 border-2 border-red-200 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <AlertCircle className="w-4 h-4 text-red-600" />
                    <span className="font-semibold text-red-900">Bad Prompt:</span>
                  </div>
                  <p className="text-sm text-muted-foreground italic">{block.bad}</p>
                </div>
                <div className="p-4 bg-green-50 border-2 border-green-200 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600" />
                    <span className="font-semibold text-green-900">Good Prompt:</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{block.good}</p>
                </div>
                <div className="p-4 bg-blue-50 rounded-lg">
                  <p className="text-sm">
                    <span className="font-semibold">Why this works:</span> {block.explanation}
                  </p>
                </div>
              </div>
            </Card>
          )
        }

        if (block.type === "key-insight") {
          return (
            <Card key={index} className="p-6 bg-gradient-to-br from-yellow-50 to-orange-50 border-2 border-yellow-300">
              <div className="flex items-start gap-3">
                <Lightbulb className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold mb-2">Key Insight</h3>
                  <p className="text-muted-foreground">{block.text}</p>
                </div>
              </div>
            </Card>
          )
        }

        if (block.type === "practice") {
          return (
            <Card key={index} className="p-6 bg-gradient-to-br from-green-50 to-teal-50 border-2 border-green-300">
              <h3 className="text-lg font-semibold mb-3">Practice Exercise</h3>
              <p className="text-sm text-muted-foreground mb-4">{block.context}</p>
              <div className="p-4 bg-white rounded-lg border-2 border-green-200 mb-4">
                <p className="text-sm font-mono">{block.prompt}</p>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Try it yourself and record your insights:</label>
                <Textarea
                  placeholder="What did you learn? What worked well? What will you do differently?"
                  value={practiceNotes}
                  onChange={(e) => setPracticeNotes(e.target.value)}
                  rows={4}
                />
              </div>
            </Card>
          )
        }

        return null
      })}

      <div className="flex justify-center pt-8">
        {nextLesson ? (
          <Link href={`/ai-mastery/lesson/${nextLesson}`}>
            <Button size="lg">Continue to Next Lesson</Button>
          </Link>
        ) : (
          <Link href="/business-lab">
            <Button size="lg" className="bg-gradient-to-r from-purple-600 to-blue-600">
              Start Building Your Business Assets
            </Button>
          </Link>
        )}
      </div>
    </div>
  )
}
