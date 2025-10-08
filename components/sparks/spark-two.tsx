"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Sparkles, Plus, X } from "lucide-react"
import { Input } from "@/components/ui/input"
import { AIAssistant } from "@/components/ai-assistant"

interface SparkTwoProps {
  data?: any
  onSave: (data: any) => void
}

export function SparkTwo({ data, onSave }: SparkTwoProps) {
  const [passions, setPassions] = useState<string[]>(data?.passions || [])
  const [currentPassion, setCurrentPassion] = useState("")
  const [reflections, setReflections] = useState({
    loseTrack: data?.reflections?.loseTrack || "",
    values: data?.reflections?.values || "",
  })

  useEffect(() => {
    const dataToSave = { passions, reflections }
    onSave(dataToSave)
  }, [passions, reflections])

  const addPassion = () => {
    if (currentPassion.trim() && !passions.includes(currentPassion.trim())) {
      setPassions([...passions, currentPassion.trim()])
      setCurrentPassion("")
    }
  }

  const removePassion = (passion: string) => {
    setPassions(passions.filter((p) => p !== passion))
  }

  const prompts = [
    {
      id: "loseTrack",
      question: "What activities make you lose track of time?",
      examples: [
        "Creating art or designs",
        "Helping others solve problems",
        "Learning new technologies",
        "Playing or creating games",
        "Writing or storytelling",
        "Building or fixing things",
      ],
      aiHint: 'When you\'re in "flow state," hours feel like minutes. What puts you in that zone?',
    },
    {
      id: "values",
      question: "What change do you want to see in the world?",
      examples: [
        "Make education more accessible",
        "Help people live healthier lives",
        "Reduce environmental impact",
        "Empower young entrepreneurs",
        "Make technology easier to use",
        "Build stronger communities",
      ],
      aiHint: "Your business can be a vehicle for creating the impact you care about most",
    },
  ]

  const aiPromptTemplates = [
    {
      label: "Business opportunities",
      prompt: "Based on my passions, what business opportunities could I explore?",
    },
    {
      label: "Target audience",
      prompt: "Who shares my passions and would be interested in what I create?",
    },
    {
      label: "Monetize passion",
      prompt: "How can I turn my passions into sustainable income?",
    },
  ]

  return (
    <div className="space-y-6">
      {/* Introduction */}
      <Card className="p-6 bg-orange-50 border-orange-200">
        <h2 className="text-xl font-semibold mb-3">Spark 2: Fire - Passions That Energize You</h2>
        <p className="text-muted-foreground">
          Your passions fuel your business journey. When you love what you do, challenges become exciting opportunities.
        </p>
      </Card>

      {/* Passion Collection */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-2">List Your Passions</h3>
        <p className="text-sm text-muted-foreground mb-4">
          Add 3-5 things that truly energize you and make you come alive.
        </p>
        <div className="flex gap-2 mb-4">
          <Input
            placeholder="Type a passion and press Enter..."
            value={currentPassion}
            onChange={(e) => setCurrentPassion(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addPassion()}
          />
          <Button onClick={addPassion}>
            <Plus className="w-4 h-4 mr-2" />
            Add
          </Button>
        </div>
        <div className="flex flex-wrap gap-2">
          {passions.map((passion) => (
            <Badge key={passion} variant="secondary" className="text-sm py-2 px-3 bg-orange-100">
              {passion}
              <button onClick={() => removePassion(passion)} className="ml-2 hover:text-destructive">
                <X className="w-3 h-3" />
              </button>
            </Badge>
          ))}
          {passions.length === 0 && (
            <p className="text-sm text-muted-foreground italic">No passions added yet. What lights your fire?</p>
          )}
        </div>
        {passions.length > 0 && (
          <p className="text-sm text-orange-600 mt-3 font-medium">
            {passions.length} passions added
            {passions.length >= 3 ? " - Excellent!" : " - Try to add at least 3-5 passions"}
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

      <AIAssistant sparkType="passions" userContext={{ passions, reflections }} promptTemplates={aiPromptTemplates} />
    </div>
  )
}
