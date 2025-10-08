"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Sparkles, Plus, X } from "lucide-react"
import { Input } from "@/components/ui/input"
import { AIAssistant } from "@/components/ai-assistant"

interface SparkOneProps {
  data?: any
  onSave: (data: any) => void
}

export function SparkOne({ data, onSave }: SparkOneProps) {
  const [skills, setSkills] = useState<string[]>(data?.skills || [])
  const [currentSkill, setCurrentSkill] = useState("")
  const [reflections, setReflections] = useState({
    natural: data?.reflections?.natural || "",
    combine: data?.reflections?.combine || "",
  })

  useEffect(() => {
    const dataToSave = { skills, reflections }
    onSave(dataToSave)
  }, [skills, reflections])

  const addSkill = () => {
    if (currentSkill.trim() && !skills.includes(currentSkill.trim())) {
      setSkills([...skills, currentSkill.trim()])
      setCurrentSkill("")
    }
  }

  const removeSkill = (skill: string) => {
    setSkills(skills.filter((s) => s !== skill))
  }

  const prompts = [
    {
      id: "natural",
      question: "What comes naturally to you that others find difficult?",
      examples: [
        "Explaining complex topics simply",
        "Creating beautiful designs",
        "Organizing events or projects",
        "Connecting with people easily",
        "Solving technical problems",
        "Writing compelling stories",
      ],
      aiHint: 'Think about tasks where people often say "you make that look easy" or ask for your help',
    },
    {
      id: "combine",
      question: "How could you combine 2-3 of your skills in a unique way?",
      examples: [
        "Design + Coding = Beautiful web apps",
        "Teaching + Gaming = Educational game design",
        "Writing + Marketing = Content strategy",
        "Fitness + Tech = Workout app development",
      ],
      aiHint: "Unique combinations create competitive advantages that set you apart from others",
    },
  ]

  const aiPromptTemplates = [
    {
      label: "Identify my superpowers",
      prompt: "Based on my skills, what are my unique superpowers that could be valuable in business?",
    },
    {
      label: "Who needs my skills?",
      prompt: "Who would be looking for someone with my specific combination of skills?",
    },
    {
      label: "Skill combinations",
      prompt: "How could I combine my skills in a unique way that creates competitive advantage?",
    },
  ]

  return (
    <div className="space-y-6">
      {/* Introduction */}
      <Card className="p-6 bg-green-50 border-green-200">
        <h2 className="text-xl font-semibold mb-3">Spark 1: Planting - Skills You're Growing</h2>
        <p className="text-muted-foreground">
          Your skills are the foundation of your business. Let's identify what you're naturally good at and how you can
          combine them uniquely.
        </p>
      </Card>

      {/* Skill Collection */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-2">List Your Skills</h3>
        <p className="text-sm text-muted-foreground mb-4">
          Add at least 5-7 skills. Include technical abilities, creative talents, people skills, and knowledge areas.
        </p>
        <div className="flex gap-2 mb-4">
          <Input
            placeholder="Type a skill and press Enter..."
            value={currentSkill}
            onChange={(e) => setCurrentSkill(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addSkill()}
          />
          <Button onClick={addSkill}>
            <Plus className="w-4 h-4 mr-2" />
            Add
          </Button>
        </div>
        <div className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <Badge key={skill} variant="secondary" className="text-sm py-2 px-3">
              {skill}
              <button onClick={() => removeSkill(skill)} className="ml-2 hover:text-destructive">
                <X className="w-3 h-3" />
              </button>
            </Badge>
          ))}
          {skills.length === 0 && (
            <p className="text-sm text-muted-foreground italic">No skills added yet. Start adding your skills above.</p>
          )}
        </div>
        {skills.length > 0 && (
          <p className="text-sm text-green-600 mt-3 font-medium">
            {skills.length} skills added
            {skills.length >= 5 ? " - Great work!" : " - Try to add at least 5-7 skills"}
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

      <AIAssistant sparkType="skills" userContext={{ skills, reflections }} promptTemplates={aiPromptTemplates} />
    </div>
  )
}
