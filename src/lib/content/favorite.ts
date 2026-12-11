import { z } from 'astro/zod';

/** A number places a post under "Highlights" on the home page; blank means it isn't a favorite. */
export const favorite = z.preprocess((v) => (v === null || v === '' ? undefined : v), z.coerce.number().optional());
