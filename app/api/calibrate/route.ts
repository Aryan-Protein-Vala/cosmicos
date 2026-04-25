import { getAdminAuth, getAdminDb } from '@/lib/firebase-admin';
import { headers } from 'next/headers';
import OpenAI from 'openai';
import { Timestamp } from 'firebase-admin/firestore';

export const maxDuration = 60; // Allow longer timeout for AI generation
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
    try {
        const { userId, profileData } = await req.json();
        console.log(`🔮 Calibrating for user: ${userId}`);

        // Verify auth token if provided (optional but recommended)
        const headersList = await headers();
        const idToken = headersList.get('Authorization')?.split('Bearer ')[1];

        if (idToken) {
            const decodedToken = await getAdminAuth().verifyIdToken(idToken);
            if (decodedToken.uid !== userId) {
                return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 });
            }
        }

        // Initialize OpenAI
        const openai = new OpenAI({
            baseURL: 'https://openrouter.ai/api/v1',
            apiKey: process.env.OPENROUTER_API_KEY,
            defaultHeaders: {
                'HTTP-Referer': 'https://cosmic-os.app',
                'X-Title': 'Cosmic OS',
            },
        });

        const systemPrompt = `You are the Cosmic OS Calibration Engine.
        Your task is to analyze a user's birth details and generate their initial "Cosmic Baseline" and Vedic Astrology (Kundli) chart positions.
        
        User Profile:
        Name: ${profileData.name}
        DOB: ${profileData.dateOfBirth}
        TOB: ${profileData.timeOfBirth}
        Location: ${profileData.locationOfBirth}
        Intentions: ${profileData.intentions?.join(', ')}
        
        Output JSON ONLY with this structure:
        {
            "kundli": {
                "ascendant_sign": "Sign Name",
                "sun_house": 1-12,
                "moon_house": 1-12,
                "mars_house": 1-12,
                "mercury_house": 1-12,
                "jupiter_house": 1-12,
                "venus_house": 1-12,
                "saturn_house": 1-12,
                "rahu_house": 1-12,
                "ketu_house": 1-12
            },
            "initial_stats": {
                "energyLevel": 0-100 (based on mars/sun),
                "clarityScore": 0-100 (based on mercury/moon),
                "moodScore": 0-100 (emotional state based on moon/venus),
                "mood": "Brief mood description",
                "summary": "A mystical, personalized welcome message and initial daily forecast based on their transits.",
                "baseline": {
                    "sleep": 6-9 (recommended hours based on chart),
                    "social": 0-100 (social battery level),
                    "focus": 0-100 (mental focus capacity),
                    "emotional": 0-100 (emotional stability)
                },
                "predictions": [
                    {
                        "time": "14:00",
                        "event": "Event description based on transits",
                        "type": "warning|positive|neutral",
                        "timeUntil": "2h 15m"
                    }
                ],
                "relationshipHarmony": 0-100 (overall relationship compatibility based on chart),
                "alerts": [
                    {
                        "icon": "sleep|energy|social|pattern",
                        "primary": "Alert title",
                        "consequence": "What this means for the user",
                        "severity": "low|medium|high|positive|info"
                    }
                ]
            }
        }`;

        const completion = await openai.chat.completions.create({
            model: 'openai/gpt-4o-mini',
            messages: [
                { role: 'system', content: systemPrompt },
                { role: 'user', content: "Generate calibration data." }
            ],
            response_format: { type: "json_object" }
        });

        const result = JSON.parse(completion.choices[0].message.content || '{}');
        console.log("✅ AI Calibration Result:", JSON.stringify(result, null, 2));

        const db = getAdminDb();
        const userRef = db.collection('users').doc(userId);

        // 1. Update User Profile with Kundli Data
        await userRef.set({
            kundli: result.kundli,
            isCalibrated: true,
            lastCalibration: Timestamp.now()
        }, { merge: true });

        // 2. Create Initial Daily Log
        const initialLog = {
            date: Timestamp.now(),
            energyLevel: result.initial_stats.energyLevel,
            clarityScore: result.initial_stats.clarityScore,
            moodScore: result.initial_stats.moodScore || 50,
            mood: result.initial_stats.mood,
            summary: result.initial_stats.summary,
            baseline: result.initial_stats.baseline || {
                sleep: 7,
                social: 50,
                focus: 50,
                emotional: 50
            },
            predictions: result.initial_stats.predictions || [],
            relationshipHarmony: result.initial_stats.relationshipHarmony || 75,
            alerts: result.initial_stats.alerts || [],
            type: 'initial_calibration'
        };

        await userRef.collection('dailyLogs').add(initialLog);

        return new Response(JSON.stringify({ success: true, data: result }), { status: 200 });

    } catch (error: any) {
        console.error('❌ Calibration Error:', error);
        console.error('Stack:', error.stack);

        // Check for common issues
        if (!process.env.OPENROUTER_API_KEY) {
            console.error('CRITICAL: OPENROUTER_API_KEY is missing');
        }

        return new Response(JSON.stringify({
            error: error.message,
            details: error.response?.data || "No additional details",
            stack: error.stack
        }), { status: 500 });
    }
}
