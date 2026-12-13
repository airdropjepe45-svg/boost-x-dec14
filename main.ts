// Boost X entry for make.fun: four quotes from @OxmeCrypto, each written
// for the make.fun post it answers — a cozy warehouse game that made
// $49,523 in two weeks, a six-character post with 346k views, a boring
// Apple Card export button at $500 MRR, and a coaches-only checkout with
// $3.1K of Stripe-verified revenue. The posts live on X; this program only
// hands their addresses over, byte for byte, and refuses a list that is
// not one to four plain X status addresses from that one account.

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const source = join(botDir, 'POSTS.json');

const parsed: unknown = JSON.parse(readFileSync(source, 'utf8'));
const posts =
  parsed !== null && typeof parsed === 'object' && 'posts' in parsed
    ? (parsed as { posts: unknown }).posts
    : null;

const statusAddress = /^https:\/\/x\.com\/OxmeCrypto\/status\/\d+$/;
if (
  !Array.isArray(posts) ||
  posts.length < 1 ||
  posts.length > 4 ||
  posts.some((post) => typeof post !== 'string' || !statusAddress.test(post)) ||
  new Set(posts).size !== posts.length
) {
  console.error('POSTS.json must name one to four different @OxmeCrypto status addresses');
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, join(outputDir, 'POSTS.json'));
