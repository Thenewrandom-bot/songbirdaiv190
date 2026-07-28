export interface SunoCustomParams {
  prompt: string;
  mv?: string;
  title: string;
  tags: string;
  negative_tags?: string;
  continue_at?: number | null;
  continue_clip_id?: string | null;
}

export interface SunoDescriptionParams {
  gpt_description_prompt: string;
  make_instrumental?: boolean;
  mv?: string;
  prompt?: string;
}

export const BASE_SUNO_URL = process.env.BASE_URL || "https://studio-api.suno.ai";

export async function generateSunoMusic(params: SunoCustomParams | SunoDescriptionParams, token?: string) {
  const isCustom = "title" in params;
  const endpoint = isCustom ? "/generate" : "/generate/description-mode";
  
  try {
    const res = await fetch(`/api${endpoint}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(params),
    });
    return await res.json();
  } catch (err) {
    console.error("Suno generation error:", err);
    throw err;
  }
}

export async function fetchSunoFeed(ids: string) {
  try {
    const res = await fetch(`/api/feed/${ids}`);
    return await res.json();
  } catch (err) {
    console.error("Feed error:", err);
    throw err;
  }
}

export async function generateSunoLyrics(prompt: string) {
  try {
    const res = await fetch(`/api/generate/lyrics`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt }),
    });
    return await res.json();
  } catch (err) {
    console.error("Lyrics error:", err);
    throw err;
  }
}

export async function getSunoCredits() {
  try {
    const res = await fetch(`/api/get_credits`);
    return await res.json();
  } catch (err) {
    console.error("Credits error:", err);
    throw err;
  }
}
