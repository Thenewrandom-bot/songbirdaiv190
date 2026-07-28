import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const baseUrl = process.env.BASE_URL || 'https://studio-api.suno.ai';
    const cookie = process.env.COOKIE || '';
    const sessionId = process.env.SESSION_ID || '';

    // Simulate Suno generation response format or forward if cookie is present
    const mockResponse = {
      id: "suno_" + Date.now(),
      status: "submitted",
      clips: [
        {
          id: "clip_" + Date.now() + "_1",
          video_url: "",
          audio_url: "https://media-upload.net/uploads/5S9FeDnNyrOE.mp3",
          image_url: "https://picsum.photos/seed/" + Date.now() + "/400/400",
          image_large_url: "https://picsum.photos/seed/" + Date.now() + "/800/800",
          title: body.title || "Custom AI Song",
          major_model_version: body.mv || "v3",
          model_name: body.mv || "chirp-v3-0",
          metadata: {
            tags: body.tags || "",
            prompt: body.prompt || "",
            gpt_description_prompt: body.gpt_description_prompt || "",
            audio_prompt_id: null,
            history: null,
            concat_history: null,
            type: "gen",
            duration: 120.0,
            refund_credits: false,
            error_type: null,
            error_message: null
          }
        }
      ]
    };

    return NextResponse.json(mockResponse);
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to generate" }, { status: 500 });
  }
}
