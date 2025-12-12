import { env } from '$env/dynamic/private';

export interface Adjective {
  word: string;
  count: number;
}

// Cached parsed adjectives
let cachedAdjectives: Adjective[] | null = null;

function loadAdjectives(): Adjective[] {
  if (cachedAdjectives) {
    return cachedAdjectives;
  }

  const data = env.ADJECTIVES_DATA;
  if (!data) {
    console.warn('ADJECTIVES_DATA not found in environment variables');
    return [];
  }

  try {
    const json = Buffer.from(data, 'base64').toString('utf-8');
    cachedAdjectives = JSON.parse(json);
    return cachedAdjectives!;
  } catch (err) {
    console.error('Failed to parse ADJECTIVES_DATA:', err);
    return [];
  }
}

export function getTopAdjectives(limit: number = 30): Adjective[] {
  const adjectives = loadAdjectives();
  return adjectives.slice(0, limit);
}
