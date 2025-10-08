"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Sparkles, Plus, X } from "lucide-react"
import { Input } from "@/components/ui/input"
import { AIAssistant } from "@/components/ai-assistant"

interface SparkFourProps {
  data?: any
  onSave: (data: any) => void
}

export function SparkFour({ data, onSave }: SparkFourProps) {
  const [monetization, setMonetization] = useState<string[]>(data?.monetization || [])
  const [currentIdea, setCurrentIdea] = useState("")
  const [reflections, setReflections] = useState({
    paying: data?.reflections?.paying || "",
    start: data?.reflections?.start || "",
  })

  useEffect(() => {
    const dataToSave = { monetization, reflections }
    onSave(dataToSave)
  }, [monetization, reflections])

  const addIdea = () => {
    if (currentIdea.trim() && !monetization.includes(currentIdea.trim())) {
      setMonetization([...monetization, currentIdea.trim()])
      setCurrentIdea("")
    }
  }

  const removeIdea = (idea: string) => {
    setMonetization(monetization.filter((i) => i !== idea))
  }

  const prompts = [
    {
      id: "paying",
      question: "Who would benefit most from your solution? Who would pay for it?",
      examples: [
        "Busy parents saving time",
        "Students preparing for exams",
        "Small business owners",
        "Fitness enthusiasts",
        "Creative professionals",
        "Young entrepreneurs",
      ],
      aiHint: "Be specific about your target customer. The more focused, the easier to reach them.",
    },
    {
      id: "start",
      question: "How could you start small and test your idea with minimal investment?",
      examples: [
        "Offer service to 5 people first",
        "Create a simple landing page",
        "Start with free content, then premium",
        "Build a minimum viable product",
        "Test with friends and family",
        "Launch a pilot program",
      ],
      aiHint: "You don't need perfection. What's the simplest version you could launch to get feedback?",
    },
  ]

  const aiPromptTemplates = [
    {
      label: "Business models",
      prompt: "What business models would work best for my specific situation?",
    },
    {
      label: "Pricing strategy",
      prompt: "How should I price my offering? What are market rates?",
    },
    {
      label: "Target customers",
      prompt: "Who are my ideal customers willing to pay for this solution?",
    },
  ]

  return (
    <div className="space-y-6">
      {/* Introduction */}
      <Card className="p-6 bg-blue-50 border-blue-200">
        <h2 className="text-xl font-semibold mb-3">Spark 4: Coin - Things People Will Pay For</h2>
        <p className="text-muted-foreground">
          A hobby becomes a business when people pay for the value you create. Let's explore how to monetize your
          expertise.
        </p>
      </Card>

      {/* Monetization Ideas Collection */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-2">List Monetization Ideas</h3>
        <p className="text-sm text-muted-foreground mb-4">
          Add 2-3 ways you could get paid for solving problems with your skills and passions.
        </p>
        <div className="flex gap-2 mb-4">
          <Input
            placeholder="Type a monetization idea and press Enter..."
            value={currentIdea}
            onChange={(e) => setCurrentIdea(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addIdea()}
          />
          <Button onClick={addIdea}>
            <Plus className="w-4 h-4 mr-2" />
            Add
          </Button>
        </div>
        <div className="flex flex-wrap gap-2">
          {monetization.map((idea) => (
            <Badge key={idea} variant="secondary" className="text-sm py-2 px-3 bg-blue-100">
              {idea}
              <button onClick={() => removeIdea(idea)} className="ml-2 hover:text-destructive">
                <X className="w-3 h-3" />
              </button>
            </Badge>
          ))}
          {monetization.length === 0 && (
            <p className="text-sm text-muted-foreground italic">
              No monetization ideas yet. How could you get paid for your value?
            </p>
          )}
        </div>
        {monetization.length > 0 && (
          <p className="text-sm text-blue-600 mt-3 font-medium">
            {monetization.length} ideas added
            {monetization.length >= 2 ? " - Excellent!" : " - Try to add at least 2-3 ideas"}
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

      <AIAssistant
        sparkType="monetization"
        userContext={{ monetization, reflections }}
        promptTemplates={aiPromptTemplates}
      />
    </div>
  )
}
