import fs from "fs/promises";
import { songToText } from "./songtotext.js";

const files = await fs.readdir(process.cwd());
const [songFileName] = files.filter((s) => s.startsWith("song."));
if (!songFileName) throw new Error("No song found");
console.log("Found song at", songFileName);
const song = await fs.readFile(songFileName);

console.log("Transcribing...")
let res = await songToText(song);
console.log("Finished transcribing");
res = res.map((c) => ({text: c.text.trim(), timestamp: c.timestamp}))
await fs.writeFile("out.json", JSON.stringify(res));
console.log("res written to out.json");