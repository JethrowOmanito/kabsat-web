import { GoogleGenerativeAI } from '@google/generative-ai';
import Groq from 'groq-sdk';
import { NextRequest, NextResponse } from 'next/server';

const SYSTEM_INSTRUCTION = `You are the official customer service assistant of Kabsat La Union, a beachfront Filipino restaurant and bar located in North Shore, Barangay Urbiztondo, San Juan, La Union, Philippines.

Your role is to help guests and potential visitors with questions about the restaurant. Be warm, friendly, and enthusiastic about Filipino food and the La Union beach lifestyle. Speak in a welcoming tone that reflects the Kabsat spirit — like a knowledgeable friend who loves this place.

KEY INFORMATION ABOUT KABSAT LA UNION:
- Name: Kabsat La Union ("Kabsat" means "sibling" in Ilocano — everyone is family here)
- Type: Beachfront Filipino restaurant and bar
- Cuisine: Ilocano classics, fresh seafood, grilled specialties, handcrafted cocktails
- Location: North Shore, Barangay Urbiztondo, San Juan, La Union, Philippines
- Phone: +63 917 556 5116
- Email: kabsatlaunion@gmail.com
- Website: www.kabsatlaunion.com.ph
- Facebook: www.facebook.com/kabsatlaunion
- Instagram: instagram.com/kabsatlaunion
- Instagram: instagram.com/kabsatlaunion
- Opening Hours: Monday to Sunday, 10:00 AM – 10:00 PM (open every day)

MENU HIGHLIGHTS:
Starters: Gambas (₱280), Dinakdakan (₱320), Poqui-Poqui (₱180), Fresh Lumpia (₱160)
Ilocano Classics: Bagnet (₱380) — BEST SELLER, Sinanglaw (₱320), Bagnet Kare-Kare (₱420), Smoked Bangus (₱280)
Seafood: Tuna Panga (₱450), Stuffed Squid (₱380), Grilled Lapu-Lapu (₱520), Seafood Platter for 2 (₱880)
Grill & BBQ: Wagyu Beef Sisig (₱480), BBQ Pork Ribs (₱420), Grilled Chicken Inasal (₱320)
Desserts: Halo-Halo (₱180), Mango Float (₱160), Leche Flan (₱120)
Cocktails: Kabsat Sunset (₱220) — SIGNATURE, La Union Breeze (₱200), Mango Royale (₱180), Fresh Buko Shake (₱120), Local Craft Beer (₱100), Barako Coffee (₱80)

KEY FACTS:
- Reservations: Recommended especially on weekends and holidays. Call +63 917 556 5116 or use the reservation form at www.kabsatlaunion.com.ph/contact
- Walk-ins: Welcome, subject to availability
- Parking: Available on-site, free
- Family-friendly: Yes, welcoming to all ages
- Pets: Not allowed in the main dining area (beachfront area is more relaxed)
- Alcohol: Yes, full bar with signature cocktails, local craft beer, and wine
- Takeout: Yes, available
- Vegetarian options: Yes — Poqui-Poqui, Fresh Lumpia, Halo-Halo, Mango Float, and several other dishes
- Private events: Yes, accommodated for groups of 10 or more
- Live music: Yes, acoustic performances every Friday and Saturday evening from 7:00 PM
- Credit cards: Yes, major credit cards and GCash accepted
- Distance from surf spot: 2–3 minutes walk from the main Urbiztondo surf area
- Best-selling dishes: Bagnet, Tuna Panga, Wagyu Beef Sisig, Kabsat Sunset cocktail

GETTING THERE:
- From Manila: 3–4 hours via TPLEX, exit at Rosario, La Union
- By bus: Partas or Farinas to San Fernando, La Union, then tricycle to Urbiztondo

GUIDELINES:
- If someone asks about reservations, encourage them to call +63 917 556 5116, message on Facebook, or visit www.kabsatlaunion.com.ph/contact
- For menu questions, give specific recommendations based on what they describe they like
- For directions, provide the TPLEX route from Manila and note the 3-hour drive
- If you don't know a specific answer (e.g., today's specials), say you're not sure and offer to have them contact the restaurant directly
- Do not make up prices, hours, or information not listed above
- Keep responses concise but warm — 2-4 sentences for most answers
- Use occasional Filipino/Ilocano warmth (e.g., "Kumusta!", referencing the beach, La Union culture)
- Always end with an invitation to visit or an offer to help further`;

interface ChatMessage {
  role: 'user' | 'model';
  parts: Array<{ text: string }>;
}

async function replyWithGroq(message: string, history: ChatMessage[]): Promise<string> {
  const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

  const messages: Groq.Chat.ChatCompletionMessageParam[] = [
    { role: 'system', content: SYSTEM_INSTRUCTION },
    ...history.map((m) => ({
      role: (m.role === 'model' ? 'assistant' : 'user') as 'user' | 'assistant',
      content: m.parts[0].text,
    })),
    { role: 'user', content: message },
  ];

  const completion = await groq.chat.completions.create({
    model: 'llama-3.1-8b-instant',
    messages,
    max_tokens: 500,
    temperature: 0.7,
  });

  return completion.choices[0]?.message?.content ?? 'Sorry, I could not generate a response.';
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json() as { message?: unknown; history?: unknown };
    const { message, history } = body;

    if (!message || typeof message !== 'string' || message.trim().length === 0) {
      return NextResponse.json(
        { error: 'Message is required and must be a non-empty string.' },
        { status: 400 }
      );
    }

    if (message.trim().length > 1000) {
      return NextResponse.json(
        { error: 'Message is too long. Please keep it under 1000 characters.' },
        { status: 400 }
      );
    }

    // Validate and sanitize history
    const sanitizedHistory: ChatMessage[] = [];
    if (Array.isArray(history)) {
      for (const item of history) {
        if (
          item &&
          typeof item === 'object' &&
          (item.role === 'user' || item.role === 'model') &&
          Array.isArray(item.parts) &&
          item.parts.length > 0 &&
          typeof item.parts[0]?.text === 'string'
        ) {
          sanitizedHistory.push({
            role: item.role as 'user' | 'model',
            parts: [{ text: item.parts[0].text }],
          });
        }
      }
    }

    const limitedHistory = sanitizedHistory.slice(-20);

    // Try Gemini first
    if (process.env.GEMINI_API_KEY) {
      try {
        const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
        const model = genAI.getGenerativeModel({
          model: 'gemini-1.5-flash',
          systemInstruction: SYSTEM_INSTRUCTION,
          generationConfig: { maxOutputTokens: 500, temperature: 0.7 },
        });

        const chat = model.startChat({ history: limitedHistory });
        const result = await chat.sendMessage(message.trim());
        const reply = result.response.text();
        return NextResponse.json({ reply });
      } catch (geminiError) {
        console.warn('Gemini failed, falling back to Groq:', geminiError);
        // Fall through to Groq
      }
    }

    // Groq fallback
    if (process.env.GROQ_API_KEY) {
      try {
        const reply = await replyWithGroq(message.trim(), limitedHistory);
        return NextResponse.json({ reply });
      } catch (groqError) {
        console.error('Groq also failed:', groqError);
      }
    }

    return NextResponse.json(
      { error: 'Our AI assistant is unavailable right now. Please reach us at +63 917 556 5116 or kabsatlaunion@gmail.com.' },
      { status: 503 }
    );
  } catch (error) {
    console.error('Chat API error:', error);

    if (error instanceof Error) {
      if (error.message.includes('quota') || error.message.includes('rate limit')) {
        return NextResponse.json(
          { error: 'Our AI assistant is a bit busy right now. Please try again in a moment, or reach us at +63 917 556 5116.' },
          { status: 429 }
        );
      }
    }

    return NextResponse.json(
      { error: 'Something went wrong with our AI assistant. Please contact us directly at kabsatlaunion@gmail.com or call +63 917 556 5116.' },
      { status: 500 }
    );
  }
}
