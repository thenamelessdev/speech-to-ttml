import fs from "fs/promises";
import { songToText } from "./songtotext.js";
import { makeLines } from "./makesLines.js";

const files = await fs.readdir(process.cwd());
const [songFileName] = files.filter((s) => s.startsWith("song."));
if (!songFileName) throw new Error("No song found");
console.log("Found song at", songFileName);
const song = await fs.readFile(songFileName);

console.log("Transcribing...")
let res = await songToText(song);
console.log("Finished transcribing");
res = res.map((c) => ({text: c.text.trim(), timestamp: c.timestamp}))
const wordsByLine = await makeLines(res, await fs.readFile("lyrics.txt", { encoding: "utf8" }));
await fs.writeFile("out.txt", wordsByLine.join("\n"));
console.log("things written to out.txt");