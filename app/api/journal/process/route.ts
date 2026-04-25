import { OpenAI } from 'openai';
import { openrouter } from '@/lib/openrouter';
import { generateObject } from 'ai';
import { getAdminAuth, getAdminDb } from '@/lib/firebase-admin';
import { headers } from 'next/headers';
import { z } from 'zod';

export const maxDuration = 60;
export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
    try {
        const formData = await req.formData();
        const file = formData.get('file') as Blob;

        if (!file) {
            return new Response('No file uploaded', { status: 400 });
        }

        // Auth check
        const headersList = await headers();
        const idToken = headersList.get('Authorization')?.split('Bearer ')[1];
        if (!idToken) return new Response('Unauthorized', { status: 401 });

        const decodedToken = await getAdminAuth().verifyIdToken(idToken);
        const uid = decodedToken.uid;

        // 1. Transcribe with OpenAI Whisper
        // Note: Requires OPENAI_API_KEY in env
        if (!process.env.OPENAI_API_KEY) {
            throw new Error('OPENAI_API_KEY is not defined');
        }

        const openai = new OpenAI({
            apiKey: process.env.OPENAI_API_KEY,
        });

        // Convert Blob to File object (Next.js polyfills File)
        const fileObj = new File([await file.arrayBuffer()], 'audio.webm', { type: 'audio/webm' });

        const transcription = await openai.audio.transcriptions.create({
            file: fileObj,
            model: 'whisper-1',
        });

        const transcriptText = transcription.text;

        // Analyze with AI
        const { object } = await generateObject({
            model: openrouter('google/gemini-flash-1.5'),
            schema: z.object({
                energyLevel: z.number().min(0).max(100),
                moodScore: z.number().min(0).max(100),
                clarityScore: z.number().min(0).max(100),
                tags: z.array(z.string()),
                summary: z.string(),
            }),
            prompt: `Analyze this journal entry for biometric and astrological markers: "${transcriptText}"`,
        });

        // 3. Save to Firestore
        const db = getAdminDb();
        await db.collection('users').doc(uid).collection('dailyLogs').add({
            ...object,
            transcript: transcriptText,
            date: new Date(),
            createdAt: new Date(),
        });

        return new Response(JSON.stringify({ success: true, data: object }), { status: 200 });

    } catch (error) {
        console.error('Journal Error:', error);
        return new Response(JSON.stringify({ error: 'Internal Server Error' }), { status: 500 });
    }
}
