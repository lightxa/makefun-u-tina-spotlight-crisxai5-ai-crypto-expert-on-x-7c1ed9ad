// Entry for "Spotlight @crisxai5: AI & Crypto Expert on X" (make.fun, Node 22,
// standard library only). The entry itself is the X post: an original image,
// spotlight.png, introducing @crisxai5 (https://x.com/crisxai5) as a
// must-follow AI and crypto expert, posted from a public X account with the
// text in POST_TEXT.txt. This program only copies POST.json from the
// repository root to /output/POST.json, where the gate reads the post's
// address. Nothing this program writes about the post is scored: the house
// reads the post's likes, reposts and quotes itself through FxTwitter.
//
// Local run:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Revision note: the copy step lives in the named helper copyPostJson()
// below, and copy failures report both the source and the destination so
// a misconfigured run is easier to diagnose. Output is unchanged.

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Copy POST.json from the bot directory into the output directory so the
// gate can read the post's address from /output/POST.json.
function copyPostJson(): void {
  copyFileSync(join(BOT_DIR, 'POST.json'), join(OUTPUT_DIR, 'POST.json'));
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyPostJson();
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
