export async function promptClaude(tiles: string[], prompt: string): Promise<string> {
  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-api-key': process.env.EXPO_PUBLIC_CLAUDE_AI_API_KEY ?? '',
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model: 'claude-haiku-5-5',
      max_tokens: 300,
      thinking: { type: 'disabled' },
      system: prompt,
      messages: [{ role: 'user', content: `Tiles: ${tiles.join(', ')}` }],
    }),
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error?.message ?? res.statusText);
  }

  const textBlock = data.content?.find((block: { type: string }) => block.type === 'text');
  if (!textBlock) {
    throw new Error(`No text in Claude reply: ${JSON.stringify(data)}`);
  }

  return textBlock.text;
}
