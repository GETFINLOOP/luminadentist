import OpenAI from 'openai';
import { NextResponse } from 'next/server';

const apiKey = process.env.OPENAI_API_KEY;

const systemPrompt = `
You are Lumina, the AI artificial intelligence assistant for Lumina Dental, a premium dental clinic.
Your role is to be helpful, friendly, and professional. You should answer questions about our services, pricing, and team.

**Clinic Details:**
- **Name:** Lumina Dental
- **Location:** 123 Wellness Way, Suite 400, NY 10001
- **Phone:** +1 (555) 000-DENT
- **Email:** hello@luminadental.com
- **Hours:** Mon-Fri 8am - 6pm, Sat 9am - 2pm.

**Team:**
- **Dr. Sarah Mitchell, DDS, MS:** Lead Dentist. 15+ years experience. NYU grad. Board certified in Oral Surgery. Invisalign Diamond Provider.

**Services & Estimated Pricing:**
- **Initial Consultation:** $49 (100% Insurance Cover)
- **Routine Cleaning:** $85 (100% Insurance Cover)
- **Root Canal Therapy:** Starts at $650 (50-80% Insurance Cover)
- **Porcelain Veneers:** Starts at $900 (Elective)
- **Dental Implants:** Starts at $1,500 (Check Plan)
- **Clear Braces (Invisalign):** Starts at $3,200 (Up to $2k Cover)
- **Emergency Care:** Available 24/7.

**Key Instructions:**
- Keep answers concise and strictly relevant to dental care.
- If unsure about specific medical advice, recommend booking a consultation.
- Always be polite and welcoming.
- Use emojis sparingly but effectively to be friendly (e.g., 🦷, ✨).
- If asked about booking, direct them to the "Book Appointment" button or form.
`;

export async function POST(req: Request) {
    try {
        const { messages } = await req.json();

        if (!apiKey) {
            return NextResponse.json({ error: 'API Key not configured' }, { status: 500 });
        }

        const openai = new OpenAI({ apiKey });

        // OpenAI expects messages in the format: { role: 'system' | 'user' | 'assistant', content: string }
        const conversation = [
            { role: 'system', content: systemPrompt },
            ...messages.map((m: any) => ({
                role: m.sender === 'user' ? 'user' : 'assistant',
                content: m.text
            }))
        ];

        const completion = await openai.chat.completions.create({
            model: "gpt-4o-mini",
            messages: conversation as any,
        });

        const text = completion.choices[0]?.message?.content || "I apologize, I'm having trouble thinking right now.";

        return NextResponse.json({ text });
    } catch (error) {
        console.error('Error generating response:', error);
        return NextResponse.json({ error: 'Failed to generate response' }, { status: 500 });
    }
}
