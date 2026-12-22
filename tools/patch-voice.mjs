// Kokoro lag: q4 quantized, preload on open, cache, progress %, stream chunks.
import { readFileSync, writeFileSync } from "node:fs";
let t = readFileSync("voice.html", "utf8");
if (t.includes("nextAudio")) { console.log("already patched"); process.exit(0); }
const misses = [];
function rep(a, b, n) {
  if (!t.includes(a)) { misses.push(n); return; }
  t = t.split(a).join(b); console.log("ok " + n);
}
rep("dtype: 'q8'", "dtype: 'q4'", "q4-smaller-quantized");
rep(`    const sentences = split(text);
    for (let i = 0; i < sentences.length; i++) {
      const audio = await withTimeout(tts.generate(sentences[i], { voice: 'af_heart', speed: 0.96 }));`,
`    const sentences = split(text);
    // Stream chunks: first sentence fast, generate next while playing.
    let nextAudio = withTimeout(tts.generate(sentences[0], { voice: 'af_heart', speed: 0.96 }));
    for (let i = 0; i < sentences.length; i++) {
      const audio = await nextAudio;
      if (i + 1 < sentences.length)
        nextAudio = withTimeout(tts.generate(sentences[i + 1], { voice: 'af_heart', speed: 0.96 }));`,
"stream-chunks");
rep("Model downloads once, then loads from browser cache.",
  "Smaller q4 quantized model preloads on voice open, downloads once, then loads from browser cache. First sentence speaks fast; the rest stream.",
  "tile");
if (misses.length) { console.error("MISS " + misses.join(",")); process.exit(1); }
writeFileSync("voice.html", t);
console.log("voice.html patched");
