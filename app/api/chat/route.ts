import { getAdminAuth, getAdminDb } from '@/lib/firebase-admin';
import { headers } from 'next/headers';
import OpenAI from 'openai';

export const maxDuration = 30;
export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
    try {
        const { messages } = await req.json();
        console.log("Chat API received messages count:", messages?.length);

        // Get user ID from auth token
        const headersList = await headers();
        const idToken = headersList.get('Authorization')?.split('Bearer ')[1];
        let userProfile = null;
        let recentLogs: any[] = [];

        if (idToken) {
            try {
                const decodedToken = await getAdminAuth().verifyIdToken(idToken);
                const uid = decodedToken.uid;
                const db = getAdminDb();

                // Fetch user profile
                const profileSnap = await db.collection('users').doc(uid).get();
                if (profileSnap.exists) {
                    userProfile = profileSnap.data();
                }

                // Fetch recent logs
                const logsSnap = await db.collection('users').doc(uid).collection('dailyLogs')
                    .orderBy('date', 'desc')
                    .limit(3)
                    .get();

                recentLogs = logsSnap.docs.map(doc => doc.data());
            } catch (error) {
                console.error('Error fetching user context:', error);
            }
        }

        const systemPrompt = `You are COSMIC OS. Analytical, predictive, concise. You analyze the user's astrological transits alongside their biometric data.
    
    User Context:
    ${userProfile ? JSON.stringify(userProfile, null, 2) : 'No profile data available.'}
    
    Recent Daily Logs:
    ${recentLogs.length > 0 ? JSON.stringify(recentLogs, null, 2) : 'No recent logs available.'}
    
    Provide insights based on this data. Be mysterious but helpful.`;

        // Initialize OpenAI client for OpenRouter
        const openai = new OpenAI({
            baseURL: 'https://openrouter.ai/api/v1',
            apiKey: process.env.OPENROUTER_API_KEY,
            defaultHeaders: {
                'HTTP-Referer': 'https://cosmic-os.app', // Optional
                'X-Title': 'Cosmic OS', // Optional
            },
        });

        // Prepare messages
        const apiMessages = [
            { role: 'system', content: systemPrompt },
            ...messages.slice(-10).map((m: any) => ({
                role: m.role,
                content: m.content
            }))
        ];

        console.log("Sending to OpenRouter:", JSON.stringify(apiMessages, null, 2));

        const stream = await openai.chat.completions.create({
            model: 'openai/gpt-4o-mini',
            messages: apiMessages as any,
            stream: true,
        });

        // Convert OpenAI stream to web ReadableStream
        const encoder = new TextEncoder();
        const readableStream = new ReadableStream({
            async start(controller) {
                for await (const chunk of stream) {
                    const content = chunk.choices[0]?.delta?.content || '';
                    if (content) {
                        controller.enqueue(encoder.encode(content));
                    }
                }
                controller.close();
            },
        });

        return new Response(readableStream, {
            headers: {
                'Content-Type': 'text/event-stream',
                'Cache-Control': 'no-cache',
                'Connection': 'keep-alive',
            },
        });

    } catch (error: any) {
        console.error('Chat API Error:', error);
        return new Response(JSON.stringify({ error: error.message || 'Internal Server Error' }), { status: 500 });
    }
}
