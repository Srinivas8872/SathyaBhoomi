import { db } from "@/lib/firebase"
import { collection, getDocs, query, limit } from "firebase/firestore"

export async function GET() {
  try {
    const q = query(collection(db, "measurements"), limit(1))
    await getDocs(q)

    return Response.json(
      {
        status: "healthy",
        firebase: "connected",
        timestamp: new Date().toISOString(),
      },
      { status: 200 },
    )
  } catch (error: any) {
    console.error("[v0] Health check error:", error)
    return Response.json(
      {
        status: "unhealthy",
        firebase: "disconnected",
        error: error.message,
        timestamp: new Date().toISOString(),
      },
      { status: 503 },
    )
  }
}
