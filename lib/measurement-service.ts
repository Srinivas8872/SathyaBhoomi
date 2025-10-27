import { db, auth } from "./firebase"
import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  getDocs,
  query,
  where,
  Timestamp,
  getDoc,
} from "firebase/firestore"

export interface MeasurementData {
  name: string
  area: number
  unit: string
  coordinates: Array<{ lat: number; lng: number; accuracy?: number; timestamp?: number }>
  date: string
  mode: "gps" | "map"
  userId: string
  createdAt: Timestamp
  updatedAt: Timestamp
}

// Save measurement to Firestore
export async function saveMeasurement(
  measurementData: Omit<MeasurementData, "userId" | "createdAt" | "updatedAt">,
): Promise<string> {
  try {
    const user = auth.currentUser
    if (!user) throw new Error("User not authenticated")

    const docRef = await addDoc(collection(db, "measurements"), {
      ...measurementData,
      userId: user.uid,
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
    })

    const userRef = doc(db, "users", user.uid)
    const userDoc = await getDoc(userRef)

    if (userDoc.exists()) {
      const existingMeasurements = userDoc.data().measurements || []
      await updateDoc(userRef, {
        measurements: [
          ...existingMeasurements,
          {
            id: docRef.id,
            name: measurementData.name,
            area: measurementData.area,
            unit: measurementData.unit,
            date: measurementData.date,
            mode: measurementData.mode,
          },
        ],
      })
    }

    return docRef.id
  } catch (error) {
    console.error("[v0] Error saving measurement:", error)
    throw error
  }
}

// Get all measurements for current user
export async function getUserMeasurements(): Promise<MeasurementData[]> {
  try {
    const user = auth.currentUser
    if (!user) throw new Error("User not authenticated")

    const q = query(collection(db, "measurements"), where("userId", "==", user.uid))
    const querySnapshot = await getDocs(q)

    return querySnapshot.docs.map((doc) => ({
      ...doc.data(),
      id: doc.id,
    })) as MeasurementData[]
  } catch (error) {
    console.error("[v0] Error fetching measurements:", error)
    throw error
  }
}

// Get single measurement
export async function getMeasurement(measurementId: string): Promise<MeasurementData | null> {
  try {
    const docRef = doc(db, "measurements", measurementId)
    const docSnap = await getDoc(docRef)

    if (!docSnap.exists()) return null

    return { ...docSnap.data(), id: docSnap.id } as MeasurementData
  } catch (error) {
    console.error("[v0] Error fetching measurement:", error)
    throw error
  }
}

// Update measurement
export async function updateMeasurement(measurementId: string, updates: Partial<MeasurementData>): Promise<void> {
  try {
    const user = auth.currentUser
    if (!user) throw new Error("User not authenticated")

    const docRef = doc(db, "measurements", measurementId)
    await updateDoc(docRef, {
      ...updates,
      updatedAt: Timestamp.now(),
    })
  } catch (error) {
    console.error("[v0] Error updating measurement:", error)
    throw error
  }
}

// Delete measurement
export async function deleteMeasurement(measurementId: string): Promise<void> {
  try {
    const user = auth.currentUser
    if (!user) throw new Error("User not authenticated")

    const docRef = doc(db, "measurements", measurementId)
    await deleteDoc(docRef)

    const userRef = doc(db, "users", user.uid)
    const userDoc = await getDoc(userRef)
    if (userDoc.exists()) {
      const measurements = userDoc.data().measurements || []
      await updateDoc(userRef, {
        measurements: measurements.filter((m: any) => m.id !== measurementId),
      })
    }
  } catch (error) {
    console.error("[v0] Error deleting measurement:", error)
    throw error
  }
}
