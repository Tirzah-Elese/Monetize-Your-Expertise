"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import Link from "next/link"
import { Loader2, Copy, Check, Sparkles } from "lucide-react"
import { generateBusinessAsset } from "@/app/actions/ai-actions"
import { loadAllSparkData, saveAsset, loadAsset } from "@/lib/storage"

type Field = {
  id: string
  label: string
  placeholder: string
  type: "text" | "textarea"
}

type Asset = {
  title: string
  description: string
  fields: Field[]
  promptTemplate: string
}

type AssetCreatorProps = {
  asset: Asset
  assetId: string
}

export function AssetCreator({ asset, assetId }: AssetCreatorProps) {
  const [formData, setFormData] = useState<Record<string, string>>({})
  const [generatedContent, setGeneratedContent] = useState(loadAsset(assetId) || "")
  const [isGenerating, setIsGenerating] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleGenerate = async () => {
    setIsGenerating(true)
    try {
      const allSparkData = loadAllSparkData()
      const sparkData = {
        skills: JSON.stringify(allSparkData[1] || {}),
        passions: JSON.stringify(allSparkData[2] || {}),
        problems: JSON.stringify(allSparkData[3] || {}),
        monetization: JSON.stringify(allSparkData[4] || {}),
      }

      // Replace template variables
      let prompt = asset.promptTemplate
      Object.entries(sparkData).forEach(([key, value]) => {
        prompt = prompt.replace(`{${key}}`, value)
      })
      Object.entries(formData).forEach(([key, value]) => {
        prompt = prompt.replace(`{${key}}`, value)
      })

      const result = await generateBusinessAsset(prompt)
      setGeneratedContent(result)

      saveAsset(assetId, result)
    } catch (error) {
      console.error("Error generating content:", error)
      setGeneratedContent("Sorry, there was an error generating your content. Please try again.")
    } finally {
      setIsGenerating(false)
    }
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedContent)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="mb-8">
          <Link href="/business-lab">
            <Button variant="ghost">← Back to Business Lab</Button>
          </Link>
        </div>

        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">{asset.title}</h1>
          <p className="text-muted-foreground">{asset.description}</p>
        </div>

        <Card className="p-6 mb-6 bg-white/80 backdrop-blur">
          <div className="space-y-6">
            {asset.fields.map((field) => (
              <div key={field.id} className="space-y-2">
                <Label htmlFor={field.id}>{field.label}</Label>
                {field.type === "text" ? (
                  <Input
                    id={field.id}
                    placeholder={field.placeholder}
                    value={formData[field.id] || ""}
                    onChange={(e) => setFormData({ ...formData, [field.id]: e.target.value })}
                  />
                ) : (
                  <Textarea
                    id={field.id}
                    placeholder={field.placeholder}
                    value={formData[field.id] || ""}
                    onChange={(e) => setFormData({ ...formData, [field.id]: e.target.value })}
                    rows={3}
                  />
                )}
              </div>
            ))}

            <Button onClick={handleGenerate} disabled={isGenerating} className="w-full" size="lg">
              {isGenerating ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Generating Your Content...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 mr-2" />
                  Generate with AI
                </>
              )}
            </Button>
          </div>
        </Card>

        {generatedContent && (
          <Card className="p-6 bg-white/80 backdrop-blur">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Your Generated Content</h3>
              <Button variant="outline" size="sm" onClick={handleCopy}>
                {copied ? (
                  <>
                    <Check className="w-4 h-4 mr-2" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 mr-2" />
                    Copy All
                  </>
                )}
              </Button>
            </div>
            <div className="prose max-w-none">
              <pre className="whitespace-pre-wrap text-sm bg-gray-50 p-4 rounded-lg">{generatedContent}</pre>
            </div>
          </Card>
        )}
      </div>
    </div>
  )
}
