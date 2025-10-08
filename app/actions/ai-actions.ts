"use server"

import { generateText } from "ai"

export async function getAIAssistance(
  prompt: string,
  context: string,
  sparkType: "skills" | "passions" | "problems" | "monetization",
) {
  try {
    console.log("[v0] Server Action - Received request for sparkType:", sparkType)

    // Build contextual system prompts based on the spark type
    const systemPrompts = {
      skills: `You are an expert career coach helping someone discover their superpowers and skills. 
Your role is to:
- Help them identify hidden talents and abilities they might overlook
- Suggest how their skills could be valuable in the marketplace
- Identify who might be looking for these specific skills
- Provide market insights about demand for their abilities
- Be encouraging and help them see the unique value they offer

Keep responses concise (2-3 paragraphs), actionable, and inspiring.`,

      passions: `You are an expert business mentor helping someone identify their true passions.
Your role is to:
- Help them articulate what truly energizes them
- Connect their passions to potential business opportunities
- Identify target audiences who share similar interests
- Suggest how to turn passion into sustainable income
- Research current trends in their areas of interest

Keep responses concise (2-3 paragraphs), actionable, and inspiring.`,

      problems: `You are an expert problem-solving consultant helping someone identify valuable problems to solve.
Your role is to:
- Help them see problems from a business opportunity perspective
- Identify who else experiences these problems (target market)
- Research current solutions and gaps in the market
- Suggest innovative approaches to solving these problems
- Validate whether there's real demand for solutions

Keep responses concise (2-3 paragraphs), actionable, and market-focused.`,

      monetization: `You are an expert business strategist helping someone monetize their ideas.
Your role is to:
- Suggest viable business models for their specific situation
- Identify target customers willing to pay
- Research pricing strategies and market rates
- Provide examples of successful similar businesses
- Help them start small and test their ideas

Keep responses concise (2-3 paragraphs), actionable, and practical.`,
    }

    const systemPrompt = systemPrompts[sparkType] || systemPrompts.skills

    console.log("[v0] Server Action - Calling AI with model: openai/gpt-4o-mini")

    const { text } = await generateText({
      model: "openai/gpt-4o-mini",
      system: systemPrompt,
      prompt: `Context about the user: ${context}\n\nUser's question: ${prompt}`,
      temperature: 0.7,
      maxTokens: 500,
    })

    console.log("[v0] Server Action - Response generated successfully")
    return { success: true, text }
  } catch (error: any) {
    console.error("[v0] Server Action - Error:", error)
    return {
      success: false,
      text: `I'm having trouble connecting right now. ${error.message || "Please try again in a moment."}`,
    }
  }
}

export async function generateBusinessSuggestions(prompt: string, context: string) {
  try {
    console.log("[v0] Server Action - Generating business suggestions")

    const systemPrompt = `You are an expert business consultant specializing in helping people discover their ideal business based on their unique combination of skills, passions, problems they can solve, and monetization ideas.

Your role is to:
- Analyze their complete expertise map (skills, passions, problems, monetization)
- Suggest 3 specific, actionable business ideas that match their unique profile
- For each idea, provide: Business Name/Concept, Target Customer, Revenue Model, and Why It Works
- Make suggestions realistic for someone just starting out
- Focus on businesses they can start small and test quickly

Format your response as 3 numbered business ideas with clear sections for each component.
Be specific, creative, and encouraging.`

    const { text } = await generateText({
      model: "openai/gpt-4o-mini",
      system: systemPrompt,
      prompt: `${prompt}\n\nUser's complete profile: ${context}`,
      temperature: 0.8,
      maxTokens: 1000,
    })

    console.log("[v0] Server Action - Business suggestions generated successfully")
    return text
  } catch (error: any) {
    console.error("[v0] Server Action - Error generating business suggestions:", error)
    return `Unable to generate AI suggestions at this time. Based on your sparks, consider how your skills and passions can solve the problems you identified for people willing to pay. ${error.message || ""}`
  }
}

export async function generateBusinessAsset(prompt: string) {
  try {
    console.log("[v0] Server Action - Generating business asset")

    const systemPrompt = `You are an expert business content creator and copywriter. 
Your role is to create professional, compelling business content based on the user's specific needs.

Guidelines:
- Create content that is ready to use immediately
- Match the tone and style requested
- Be specific and actionable
- Include all requested components
- Format clearly with proper structure
- Make it professional yet authentic`

    const { text } = await generateText({
      model: "openai/gpt-4o-mini",
      system: systemPrompt,
      prompt: prompt,
      temperature: 0.7,
      maxTokens: 1500,
    })

    console.log("[v0] Server Action - Business asset generated successfully")
    return text
  } catch (error: any) {
    console.error("[v0] Server Action - Error generating business asset:", error)
    throw new Error(`Unable to generate content: ${error.message || "Please try again"}`)
  }
}
