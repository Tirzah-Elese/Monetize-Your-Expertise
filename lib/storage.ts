// Centralized data persistence utility for YourExpertise Map

export type SparkData = {
  skills?: string[]
  reflections?: Record<string, string>
  passions?: string[]
  problems?: string[]
  monetization?: Record<string, string>
}

export type UserSession = {
  id: string
  sparkData: Record<number, SparkData>
  assets: Record<string, string>
  lastUpdated: string
}

const STORAGE_KEY = "yourexpertise-session"

// Generate or retrieve session ID
export function getSessionId(): string {
  if (typeof window === "undefined") return ""

  let sessionId = localStorage.getItem("yourexpertise-session-id")
  if (!sessionId) {
    sessionId = `session-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
    localStorage.setItem("yourexpertise-session-id", sessionId)
  }
  return sessionId
}

// Save complete session data
export function saveSession(data: Partial<UserSession>): void {
  if (typeof window === "undefined") return

  const sessionId = getSessionId()
  const existing = loadSession()

  const updated: UserSession = {
    ...existing,
    ...data,
    id: sessionId,
    lastUpdated: new Date().toISOString(),
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
  console.log("[v0] Session saved:", updated)
}

// Load complete session data
export function loadSession(): UserSession {
  if (typeof window === "undefined") {
    return {
      id: "",
      sparkData: {},
      assets: {},
      lastUpdated: new Date().toISOString(),
    }
  }

  const stored = localStorage.getItem(STORAGE_KEY)
  if (stored) {
    try {
      return JSON.parse(stored)
    } catch (error) {
      console.error("[v0] Failed to parse session data:", error)
    }
  }

  return {
    id: getSessionId(),
    sparkData: {},
    assets: {},
    lastUpdated: new Date().toISOString(),
  }
}

// Save spark data for a specific step
export function saveSparkData(step: number, data: SparkData): void {
  const session = loadSession()
  session.sparkData[step] = data
  saveSession(session)
}

// Load spark data for a specific step
export function loadSparkData(step: number): SparkData | undefined {
  const session = loadSession()
  return session.sparkData[step]
}

// Save a business asset
export function saveAsset(assetId: string, content: string): void {
  const session = loadSession()
  session.assets[assetId] = content
  saveSession(session)
}

// Load a business asset
export function loadAsset(assetId: string): string | undefined {
  const session = loadSession()
  return session.assets[assetId]
}

// Get all assets
export function loadAllAssets(): Record<string, string> {
  const session = loadSession()
  return session.assets || {}
}

// Get all spark data
export function loadAllSparkData(): Record<number, SparkData> {
  const session = loadSession()
  return session.sparkData || {}
}

// Clear all session data (for testing or reset)
export function clearSession(): void {
  if (typeof window === "undefined") return
  localStorage.removeItem(STORAGE_KEY)
  localStorage.removeItem("yourexpertise-session-id")
  console.log("[v0] Session cleared")
}

// Export session data as JSON (for backup/download)
export function exportSession(): string {
  const session = loadSession()
  return JSON.stringify(session, null, 2)
}

// Import session data from JSON
export function importSession(jsonData: string): boolean {
  try {
    const data = JSON.parse(jsonData)
    saveSession(data)
    return true
  } catch (error) {
    console.error("[v0] Failed to import session:", error)
    return false
  }
}
