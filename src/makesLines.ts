export async function makeLines(song: { text: string, timestamp: [number, number] }[], lyrics: string) {
  const lyricsByLine = lyrics.split("\n");
  const words = song.map((w) => w.text);
  const wordsByLine: string[] = [];

  for (const line of lyricsByLine) {
    if (line === "" || line === " ") continue;
    const wordCount = line.split(" ").length;
    wordsByLine.push(words.splice(0, wordCount).join(" "));
  }
  return wordsByLine;
}