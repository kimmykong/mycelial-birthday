import type { PageServerLoad } from './$types';
import { getTopAdjectives } from '$lib/db';

export const load: PageServerLoad = async () => {
  const adjectives = getTopAdjectives(30);

  return {
    adjectives
  };
};
