// Lock the Character, Lock the Look — entry point. Running this file writes the entry text to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry: string = "CHARACTER LOCK:\n1 REF: front/side/back+3 expressions. Mio: round face, amber eyes, black bob+red ribbon, teal hoodie, cream skirt, white sneakers; teal/cream/red; head:body 1:5.5. No redesign.\n2 PROMPT: [ref sheet] \"Mio, same face/hair/outfit/palette, [action/emotion], [MCU, eye-level, 35mm, slow push-in], warm window light, 2D anime, sharp lineart.\" Negative: new face/hair/outfit, extra fingers, morphing, text, watermark, blur.\n3 CONTINUITY: same model/seed/steps/CFG; character+style refs every shot (LoRA/IP-Adapter .7–.9 if supported); lock wardrobe/props/set; last frame=next first; cut on action; reject drift.\n4 SOUND: fixed voice (bright female, 150wpm); dialogue first, cut to lines, lip-sync phonemes; room tone −35dB, music −18dB ducked, SFX on beats.\n5 QC/FINISH: check face/hands/outfit; inpaint, deflicker, 12→24fps, upscale 2×; 1080×1920 H.264 CRF18, AAC192k.\nFIX: drift→↑ref weight, ↓CFG; outfit→repeat anchors/negative; flicker→fixed seed/deflicker; lips→re-time audio first.";

// Gate: entry.txt must be 1-1000 characters; fail loudly instead of shipping invalid text.
if (entry.length < 1 || entry.length > 1000) throw new Error(`entry is ${entry.length} chars, gate allows 1-1000`);

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), entry, "utf8");
console.log(entry);
