"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Rocket, Download, CheckCircle2, FileText } from "lucide-react"
import { loadAllAssets, loadAllSparkData } from "@/lib/storage"

export default function LaunchKitPage() {
  const [assets, setAssets] = useState<Record<string, string>>({})
  const [sparkData, setSparkData] = useState<Record<number, any>>({})

  useEffect(() => {
    setAssets(loadAllAssets())
    setSparkData(loadAllSparkData())
  }, [])

  const assetTitles: Record<string, string> = {
    "brand-voice": "Brand Voice & Messaging",
    "social-content": "Social Media Content Calendar",
    "product-copy": "Product/Service Descriptions",
    "email-sequence": "Email Welcome Sequence",
    "video-scripts": "Video Scripts",
    "lead-magnet": "Lead Magnet Ideas",
  }

  const handleDownloadAll = () => {
    let content = "=".repeat(60) + "\n"
    content += "YOUR BUSINESS LAUNCH KIT\n"
    content += "YourExpertise Map - Monetize You\n"
    content += "=".repeat(60) + "\n\n"

    // Add Spark Summary
    content += "\n" + "=".repeat(60) + "\n"
    content += "YOUR BUSINESS SPARK MAP\n"
    content += "=".repeat(60) + "\n\n"

    const sparkTitles = {
      1: "Spark 1: Skills (Planting)",
      2: "Spark 2: Passions (Fire)",
      3: "Spark 3: Problems (Lightbulb)",
      4: "Spark 4: Monetization (Coin)",
    }

    Object.entries(sparkData).forEach(([key, value]) => {
      const sparkNum = Number.parseInt(key)
      content += `${sparkTitles[sparkNum as keyof typeof sparkTitles]}\n`
      content += "-".repeat(60) + "\n"
      content += JSON.stringify(value, null, 2) + "\n\n"
    })

    // Add all business assets
    Object.entries(assets).forEach(([key, value]) => {
      content += "\n" + "=".repeat(60) + "\n"
      content += assetTitles[key].toUpperCase() + "\n"
      content += "=".repeat(60) + "\n\n"
      content += value + "\n\n"
    })

    // Create and download file
    const blob = new Blob([content], { type: "text/plain" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "business-launch-kit.txt"
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const completedAssets = Object.keys(assets).length
  const totalAssets = 6

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="mb-8">
          <Link href="/business-lab">
            <Button variant="ghost">← Back to Business Lab</Button>
          </Link>
        </div>

        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 mb-4">
            <Rocket className="w-8 h-8 text-purple-600" />
            <h1 className="text-4xl font-bold">Your Launch Kit</h1>
          </div>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
            Everything you've created, organized and ready to launch your business
          </p>
        </div>

        <Card className="p-6 mb-8 bg-gradient-to-br from-green-50 to-teal-50 border-2 border-green-300">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold">Progress</h3>
              <p className="text-sm text-muted-foreground">
                {completedAssets} of {totalAssets} assets created
              </p>
            </div>
            <div className="text-3xl font-bold text-green-600">
              {Math.round((completedAssets / totalAssets) * 100)}%
            </div>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="bg-gradient-to-r from-green-500 to-teal-500 h-3 rounded-full transition-all"
              style={{ width: `${(completedAssets / totalAssets) * 100}%` }}
            />
          </div>
        </Card>

        <div className="space-y-4 mb-8">
          <h2 className="text-2xl font-semibold">Your Business Spark Map</h2>
          <Card className="p-6 bg-white/80 backdrop-blur">
            <div className="grid md:grid-cols-2 gap-4">
              {Object.entries(sparkData).map(([key, value]) => {
                const sparkTitles = {
                  1: "Skills (Planting)",
                  2: "Passions (Fire)",
                  3: "Problems (Lightbulb)",
                  4: "Monetization (Coin)",
                }
                return (
                  <div key={key} className="p-4 bg-gray-50 rounded-lg">
                    <h4 className="font-semibold mb-2 text-sm text-purple-600">
                      {sparkTitles[Number.parseInt(key) as keyof typeof sparkTitles]}
                    </h4>
                    <p className="text-sm text-muted-foreground line-clamp-3">{value || "Not completed yet"}</p>
                  </div>
                )
              })}
            </div>
          </Card>
        </div>

        <div className="space-y-4 mb-8">
          <h2 className="text-2xl font-semibold">Your Business Assets</h2>
          {Object.entries(assetTitles).map(([key, title]) => {
            const isCompleted = assets[key]
            return (
              <Card key={key} className={`p-4 ${isCompleted ? "bg-white/80" : "bg-gray-50"}`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {isCompleted ? (
                      <CheckCircle2 className="w-5 h-5 text-green-600" />
                    ) : (
                      <div className="w-5 h-5 rounded-full border-2 border-gray-300" />
                    )}
                    <div>
                      <h3 className="font-semibold">{title}</h3>
                      <p className="text-sm text-muted-foreground">{isCompleted ? "Completed" : "Not created yet"}</p>
                    </div>
                  </div>
                  {!isCompleted && (
                    <Link href={`/business-lab/${key}`}>
                      <Button variant="outline" size="sm">
                        Create Now
                      </Button>
                    </Link>
                  )}
                </div>
              </Card>
            )
          })}
        </div>

        <Card className="p-6 bg-gradient-to-br from-purple-50 to-blue-50 border-2 border-purple-300">
          <div className="text-center">
            <FileText className="w-12 h-12 text-purple-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Download Your Complete Launch Kit</h3>
            <p className="text-muted-foreground mb-6">
              Get all your business assets and spark map in one organized document
            </p>
            <Button
              size="lg"
              onClick={handleDownloadAll}
              disabled={completedAssets === 0}
              className="bg-gradient-to-r from-purple-600 to-blue-600"
            >
              <Download className="w-4 h-4 mr-2" />
              Download Complete Launch Kit
            </Button>
            {completedAssets === 0 && (
              <p className="text-sm text-muted-foreground mt-4">
                Create at least one asset to download your launch kit
              </p>
            )}
          </div>
        </Card>

        {completedAssets === totalAssets && (
          <Card className="p-6 mt-8 bg-gradient-to-br from-green-50 to-teal-50 border-2 border-green-300 text-center">
            <h3 className="text-2xl font-bold mb-2">Congratulations!</h3>
            <p className="text-muted-foreground mb-4">
              You've completed your entire business launch kit. You now have everything you need to start your business!
            </p>
            <div className="space-y-2 text-left max-w-md mx-auto">
              <p className="text-sm font-semibold">Next Steps:</p>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>1. Review and personalize all your content</li>
                <li>2. Set up your social media profiles</li>
                <li>3. Start posting your content calendar</li>
                <li>4. Launch your lead magnet</li>
                <li>5. Begin reaching out to potential customers</li>
              </ul>
            </div>
          </Card>
        )}
      </div>
    </div>
  )
}
