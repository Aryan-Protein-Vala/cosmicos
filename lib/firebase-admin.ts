import { getApps, initializeApp, cert, applicationDefault, App } from 'firebase-admin/app'
import { getAuth } from 'firebase-admin/auth'
import { getFirestore } from 'firebase-admin/firestore'

function getFirebaseAdminApp(): App {
    const apps = getApps()
    if (apps.length > 0) {
        return apps[0]
    }

    try {
        if (process.env.COSMIC_ADMIN_PRIVATE_KEY) {
            const serviceAccount = {
                projectId: process.env.COSMIC_ADMIN_PROJECT_ID,
                clientEmail: process.env.COSMIC_ADMIN_CLIENT_EMAIL,
                privateKey: process.env.COSMIC_ADMIN_PRIVATE_KEY.replace(/\\n/g, '\n'),
            }
            return initializeApp({
                credential: cert(serviceAccount),
                projectId: process.env.COSMIC_ADMIN_PROJECT_ID
            })
        } else {
            return initializeApp({
                credential: applicationDefault(),
                projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "cosmic-os-42055"
            })
        }
    } catch (error) {
        console.error("Firebase Admin Init Error:", error)
        throw error
    }
}

const app = getFirebaseAdminApp()
export const adminAuth = getAuth(app)
export const adminDb = getFirestore(app)

export function getAdminAuth() { return adminAuth }
export function getAdminDb() { return adminDb }

export default app
