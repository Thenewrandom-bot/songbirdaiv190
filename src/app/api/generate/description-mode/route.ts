import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const mockResponse = {
      id: "suno_desc_" + Date.now(),
      status: "submitted",
      clips: [
        {
          id: "clip_desc_" + Date.now(),
          audio_url: "https://media-upload.net/uploads/gTKMVftE8oCu.mp3",
          image_url: "https://picsum.photos/seed/" + Date.now() + "/400/400",
          title: "Description Track",
          model_name: body.mv || "chirp-v3-0",
          metadata: {
            gpt_description_prompt: body.gpt_description_prompt || "",
            make_instrumental: body.make_instrumental || false,
          }
        }
      ]
    };
    return NextResponse.json(mockResponse);
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed" }, { status: 500 });
  }
}
