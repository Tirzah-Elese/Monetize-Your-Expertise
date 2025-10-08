"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Sparkles, Plus, X } from "lucide-react"
import { Input } from "@/components/ui/input"
import { AIAssistant } from "@/components/ai-assistant"

interface SparkThreeProps {
  data?: any
  onSave: (data: any) => void
}

export function SparkThree({ data, onSave }: SparkThreeProps) {
  const [problems, setProblems] = useState<string[]>(data?.problems || [])
  const [currentProblem, setCurrentProblem] = useState("")
  const [reflections, setReflections] = useState({
    frustrations: data?.reflections?.frustrations || "",
    helping: data?.reflections?.helping || "",
  })

  useEffect(() => {
    const dataToSave = { problems, reflections }
    onSave(dataToSave)
  }, [problems, reflections])

  const addProblem = () => {
    if (currentProblem.trim() && !problems.includes(currentProblem.trim())) {
      setProblems([...problems, currentProblem.trim()])
      setCurrentProblem("")
    }
  }

  const removeProblem = (problem: string) => {
    setProblems(problems.filter((p) => p !== problem))
  }

  const prompts = [
    {
      id: "frustrations",
      question: "What frustrations or challenges do you experience regularly?",
      examples: [
        "Finding reliable information online",
        "Staying organized with schoolwork",
        "Learning new skills efficiently",
        "Managing time effectively",
        "Connecting with like-minded people",
        "Affording quality products/services",
      ],
      aiHint:
        'Your own pain points are often shared by thousands of others. What makes you think "there has to be a better way"?',
    },
    {
      id: "helping",
      question: "What problems do people come to you for help with?",
      examples: [
        "Tech troubleshooting",
        "Study strategies",
        "Creative project ideas",
        "Relationship advice",
        "Career guidance",
        "Fitness or nutrition tips",
      ],
      aiHint: "When friends, family, or classmates ask for your advice, what are they struggling with?",
    },
  ]

  const aiPromptTemplates = [
    {
      label: "Who has these problems?",
      prompt: "Who else experiences these problems? Help me identify my target market.",
    },
    {
      label: "Market gaps",
      prompt: "What are the current solutions to these problems? Where are the gaps?",
    },
    {
      label: "Validate demand",
      prompt: "Is there real market demand for solutions to these problems?",
    },
  ]

  return (
    <div className="space-y-6">
      {/* Introduction */}
      <Card className="p-6 bg-yellow-50 border-yellow-200">
        <h2 className="text-xl font-semibold mb-3">Spark 3: Lightbulb - Problems You Can Solve</h2>
        <p className="text-muted-foreground">
          Every successful business solves a problem. Let's identify challenges you understand and care about solving.
        </p>
      </Card>

      {/* Problem Collection */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-2">List Problems You Can Solve</h3>
        <p className="text-sm text-muted-foreground mb-4">
          Add 3-5 problems you've experienced or seen others struggle with.
        </p>
        <div className="flex gap-2 mb-4">
          <Input
            placeholder="Type a problem and press Enter..."
            value={currentProblem}
            onChange={(e) => setCurrentProblem(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addProblem()}
          />
          <Button onClick={addProblem}>
            <Plus className="w-4 h-4 mr-2" />
            Add
          </Button>
        </div>
        <div className="flex flex-wrap gap-2">
          {problems.map((problem) => (
            <Badge key={problem} variant="secondary" className="text-sm py-2 px-3 bg-yellow-100">
              {problem}
              <button onClick={() => removeProblem(problem)} className="ml-2 hover:text-destructive">
                <X className="w-3 h-3" />
              </button>
            </Badge>
          ))}
          {problems.length === 0 && (
            <p className="text-sm text-muted-foreground italic">
              No problems added yet. What challenges do you see around you?
            </p>
          )}
        </div>
        {problems.length > 0 && (
          <p className="text-sm text-yellow-600 mt-3 font-medium">
            {problems.length} problems added
            {problems.length >= 3 ? " - Great!" : " - Try to add at least 3-5 problems"}
          </p>
        )}
      </Card>

      {/* Reflection Prompts */}
      <div className="space-y-4">
        {prompts.map((prompt) => (
          <Card key={prompt.id} className="p-6">
            <div className="flex items-start gap-3 mb-3">
              <Sparkles className="w-5 h-5 text-purple-600 mt-1 flex-shrink-0" />
              <div className="flex-1">
                <h4 className="font-medium mb-2">{prompt.question}</h4>
                <p className="text-sm text-muted-foreground mb-3">{prompt.aiHint}</p>

                {/* Examples to spark imagination */}
                <div className="bg-purple-50 p-3 rounded-lg mb-4">
                  <p className="text-xs font-medium text-purple-900 mb-2">Examples to spark your thinking:</p>
                  <div className="flex flex-wrap gap-2">
                    {prompt.examples.map((example, idx) => (
                      <span key={idx} className="text-xs bg-white px-2 py-1 rounded text-purple-700">
                        {example}
                      </span>
                    ))}
                  </div>
                </div>

                <Textarea
                  placeholder="Write your thoughts here..."
                  value={reflections[prompt.id as keyof typeof reflections]}
                  onChange={(e) => setReflections({ ...reflections, [prompt.id]: e.target.value })}
                  rows={4}
                  className="resize-none"
                />
              </div>
            </div>
          </Card>
        ))}
      </div>

      <AIAssistant sparkType="problems" userContext={{ problems, reflections }} promptTemplates={aiPromptTemplates} />
    </div>
  )
}
