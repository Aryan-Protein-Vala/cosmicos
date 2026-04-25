"use client"

import { createContext, useContext, useEffect, useState, ReactNode } from "react"
import {
    User,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut as firebaseSignOut,
    onAuthStateChanged,
    GoogleAuthProvider,
    signInWithPopup,
} from "firebase/auth"
import { auth } from "@/lib/firebase"

interface AuthContextType {
    user: User | null
    loading: boolean
    signUp: (email: string, password: string) => Promise<{ success: boolean; error?: any; errorCode?: string }>
    signIn: (email: string, password: string) => Promise<{ success: boolean; error?: any; errorCode?: string }>
    signInWithGoogle: () => Promise<{ success: boolean; error?: any }>
    signOut: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null)
    const [loading, setLoading] = useState(true)
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        setMounted(true)

        // Monitor auth state changes
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            setUser(user)
            setLoading(false)
        })

        return () => unsubscribe()
    }, [])

    // Prevent hydration mismatch by showing loading on server
    // if (!mounted) {
    //     return <>{children}</>
    // }

    const signUp = async (email: string, password: string) => {
        try {
            await createUserWithEmailAndPassword(auth, email, password)
            return { success: true }
        } catch (error: any) {
            console.log("Sign up error:", error.code)
            return { success: false, error: error.message, errorCode: error.code }
        }
    }

    const signIn = async (email: string, password: string) => {
        try {
            await signInWithEmailAndPassword(auth, email, password)
            return { success: true }
        } catch (error: any) {
            console.log("Sign in error:", error.code)
            return { success: false, error: error.message, errorCode: error.code }
        }
    }

    const signInWithGoogle = async () => {
        try {
            const provider = new GoogleAuthProvider()
            await signInWithPopup(auth, provider)
            return { success: true }
        } catch (error: any) {
            console.error("Google sign in error:", error)
            return { success: false, error: error.message }
        }
    }

    const signOut = async () => {
        try {
            await firebaseSignOut(auth)
        } catch (error) {
            console.error("Sign out error:", error)
        }
    }

    const value = {
        user,
        loading,
        signUp,
        signIn,
        signInWithGoogle,
        signOut,
    }

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
    const context = useContext(AuthContext)

    // During SSR/static generation, return safe defaults instead of throwing
    if (context === undefined) {
        if (typeof window === "undefined") {
            // Server-side: return loading state
            return {
                user: null,
                loading: true,
                signUp: async () => ({ success: false, error: "Not initialized", errorCode: undefined }),
                signIn: async () => ({ success: false, error: "Not initialized", errorCode: undefined }),
                signInWithGoogle: async () => ({ success: false, error: "Not initialized" }),
                signOut: async () => { },
            }
        }
        // Client-side: this is actually an error
        throw new Error("useAuth must be used within an AuthProvider")
    }

    return context
}
