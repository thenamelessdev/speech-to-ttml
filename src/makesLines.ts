import { diffArrays } from "diff";

type Word = { text: string; timestamp: [number, number] };
export type LyricWord = { text: string; timestamp: [number, number] | null };
export type LyricLine = { text: string; words: LyricWord[] };

function normalize(text: string): string {
  return text.normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
}

export function makeLines(song: Word[], lyrics: string): LyricLine[] {
  const lines: LyricLine[] = lyrics.split(/\r?\n/).map((text) => ({
    text,
    words: text.trim() ? text.trim().split(/\s+/).map((word) => ({ text: word, timestamp: null })) : [],
  }));
  const words = lines.flatMap((line) => line.words);
  const lyricTokens = words.map((word, index) => ({ token: normalize(word.text), index })).filter(({ token }) => token);
  const songTokens = song.map((word, index) => ({ token: normalize(word.text), index })).filter(({ token }) => token);
  const changes = diffArrays(lyricTokens, songTokens, { comparator: (a, b) => a.token === b.token });
  let lyricIndex = 0;
  let songIndex = 0;
  for (const change of changes) {
    if (change.removed) lyricIndex += change.value.length;
    else if (change.added) songIndex += change.value.length;
    else for (let i = 0; i < change.value.length; i++) {
      const lyric = lyricTokens[lyricIndex++];
      const recognized = songTokens[songIndex++];
      if (lyric && recognized) words[lyric.index]!.timestamp = song[recognized.index]!.timestamp;
    }
  }
  return lines;
}
