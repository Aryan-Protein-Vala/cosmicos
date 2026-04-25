import { openrouter } from '@/lib/openrouter';
import { generateObject } from 'ai';
import { getAdminAuth, getAdminDb } from '@/lib/firebase-admin';
import { headers } from 'next/headers';
import { z } from 'zod';

export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
    try {
        const { date } = await req.json();

        // Auth check
        const headersList = await headers();
        const idToken = headersList.get('Authorization')?.split('Bearer ')[1];
        if (!idToken) return new Response('Unauthorized', { status: 401 });

        const decodedToken = await getAdminAuth().verifyIdToken(idToken);
        const uid = decodedToken.uid;
        const db = getAdminDb();

        // Fetch user profile for context
        const profileSnap = await db.collection('users').doc(uid).get();
        const userProfile = profileSnap.data();

        // Fetch recent logs for pattern matching
        const logsSnap = await db.collection('users').doc(uid).collection('dailyLogs')
            .orderBy('date', 'desc')
            .limit(7)
            .get();
        const recentLogs = logsSnap.docs.map(doc => doc.data());

        // Generate Simulation
        const { object } = await generateObject({
            model: openrouter('google/gemini-flash-1.5'),
            schema: z.object({
                predictedEnergy: z.number().min(0).max(100),
                predictedMood: z.number().min(0).max(100),
                likelyEvents: z.array(z.object({
                    time: z.string(),
                    event: z.string(),
                    probability: z.number()
                })),
                advice: z.string()
            }),
            prompt: `Simulate the user's state for ${date} based on:
      Profile: ${JSON.stringify(userProfile)}
      Recent History: ${JSON.stringify(recentLogs)}
      
      Predict energy, mood, and likely events.`,
        });

        return new Response(JSON.stringify({ success: true, data: object }), { status: 200 });

    } catch (error) {
        console.error('Simulation Error:', error);
        return new Response(JSON.stringify({ error: 'Internal Server Error' }), { status: 500 });
    }
}
