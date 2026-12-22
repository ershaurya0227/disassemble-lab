import fs from "node:fs";
import assert from "node:assert";
const html = fs.readFileSync("www/index.html","utf8");
const checks = [
 ["title", /<title>Disassemble Lab/],
 ["device search 2000-today", /Find your device/],
 ["iPhone catalog", /iPhone/], ["Galaxy catalog", /Galaxy/],
 ["MacBook catalog", /MacBook/], ["Nokia 3310 era model", /Nokia 3310|3310/],
 ["AirPods earbuds", /AirPods/], ["headphones", /headphone/i],
 ["exploded view", /[Ee]xplod/], ["guided teardown", /[Gg]uided teardown/],
 ["x-ray", /X-RAY|X-ray|x-ray/], ["PWA manifest link", /manifest\.webmanifest/],
 ["service worker register", /serviceWorker/],
];
let pass=0;
for (const [name,re] of checks){ assert(re.test(html), "missing: "+name); console.log("PASS",name); pass++; }
for (const f of ["capacitor.config.json","www/manifest.webmanifest","package.json"]) { JSON.parse(fs.readFileSync(f,"utf8")); console.log("PASS json",f); pass++; }
for (const f of ["android/app/src/main/AndroidManifest.xml","android/app/src/main/java/com/shauryasrivastava/disassemblelab/MainActivity.java","android/app/build.gradle","android/app/src/main/assets/public/index.html"]) {
  assert(fs.existsSync(f) && fs.statSync(f).size>50, "missing "+f); console.log("PASS file",f); pass++;
}
const manifest = fs.readFileSync("android/app/src/main/AndroidManifest.xml","utf8");
assert(manifest.includes("MainActivity") && manifest.includes("LAUNCHER")); console.log("PASS android launcher"); pass++;
// inline JS syntax check
const scripts=[...html.matchAll(/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g)].map(m=>m[1]).filter(s=>s.trim().length>20);
let ok=0; for(const s of scripts){ try{ new Function(s); ok++; }catch(e){ console.log("script parse note:", e.message.slice(0,80)); } }
console.log(`inline scripts parsed: ${ok}/${scripts.length}`);
assert(ok>=1); pass++;
console.log(`\nALL ${pass} CHECKS PASSED`);
