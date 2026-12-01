export async function makeSentence(tiles: string[]): Promise<string> {
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-api-key": process.env.EXPO_PUBLIC_CLAUDE_AI_API_KEY ?? "",
      "anthropic-version": "2023-06-01",
      "anthropic-dangerous-direct-browser-access": "true",
    },
    body: JSON.stringify({
      model: "claude-haiku-5-5",
      max_tokens: 200,
      system: "Turn these AAC tiles into a grammatically correct sentence. The tiles aren't guaranteed to be in the right order. Most tiles should be used. Only leave a tile out if that fixes the grammar or you believe the tile was used by mistake. Reply with the sentence only.",
      messages: [{ role: "user", content: `Tiles: ${tiles.join(", ")}` }],
    }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error.message);
  return data.content[0].text;
}
