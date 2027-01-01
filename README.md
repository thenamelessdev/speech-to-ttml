# speech-to-ttml

Put an audio file named `song.*` and a `lyrics.txt` file in the working directory, then run `pnpm dev`. FFmpeg must be installed and available on PATH.

The program writes the original lyric lines to `out.txt` and word-level results to `out.json`. In the JSON, each line has its original text and words; a word's timestamp is `[start, end]` in seconds, or `null` when it could not be matched.

Matching ignores case and punctuation, but uses exact words. Whisper may split or misrecognize words, and repeated sections can align to the wrong occurrence. Review all timestamps and unmatched words before using them. This does not yet generate TTML.

Run `pnpm test` for alignment tests and `pnpm build` to compile.
