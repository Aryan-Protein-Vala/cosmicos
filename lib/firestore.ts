import { db } from "./firebase"
import { doc, setDoc, getDoc, serverTimestamp, collection, query, orderBy, limit, getDocs } from "firebase/firestore"

export interface UserProfile {
    uid: string
    email: string
    name: string
    dateOfBirth: string
    timeOfBirth: string
    locationOfBirth: string
    intentions: string[]
    baseline: {
        energy: number
        focus: number
        emotional: number
        social: number
        sleep: number
    }
    permissions: {
        healthData: boolean
        calendar: boolean
        notifications: boolean
        location: boolean
        activity: boolean
    }
    createdAt: any
    updatedAt: any
}

export async function createUserProfile(uid: string, data: Omit<UserProfile, "uid" | "createdAt" | "updatedAt">) {
    try {
        const userRef = doc(db, "users", uid)
        const profile: UserProfile = {
            uid,
            ...data,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
        }
        await setDoc(userRef, profile)
        return { success: true, data: profile }
    } catch (error) {
        console.error("Error creating user profile:", error)
        return { success: false, error }
    }
}

export async function getUserProfile(uid: string): Promise<UserProfile | null> {
    try {
        const userRef = doc(db, "users", uid)
        const userSnap = await getDoc(userRef)

        if (userSnap.exists()) {
            return userSnap.data() as UserProfile
        }
        return null
    } catch (error) {
        console.error("Error getting user profile:", error)
        return null
    }
}

export async function updateUserProfile(uid: string, data: Partial<UserProfile>) {
    try {
        const userRef = doc(db, "users", uid)
        const updateData = {
            ...data,
            updatedAt: serverTimestamp(),
        }
        await setDoc(userRef, updateData, { merge: true })
        return { success: true }
    } catch (error) {
        console.error("Error updating user profile:", error)
        return { success: false, error }
    }
}

export interface DailyLog {
    id: string
    date: any
    energyLevel: number
    moodScore: number
    clarityScore: number
    tags: string[]
    summary: string
    transcript?: string
}

export async function getRecentDailyLogs(uid: string, limitCount: number = 3): Promise<DailyLog[]> {
    try {
        const logsRef = collection(db, "users", uid, "dailyLogs")
        const q = query(logsRef, orderBy("date", "desc"), limit(limitCount))
        const querySnapshot = await getDocs(q)

        return querySnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        } as DailyLog))
    } catch (error) {
        console.error("Error getting daily logs:", error)
        return []
    }
}
