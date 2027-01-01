// turn a buffer into a thing transformers likes, must have ffmpeg installed

import { spawn } from "child_process";

export async function decodeAudio(buffer: Buffer): Promise<Float32Array> {
  return new Promise((resolve, reject) => {
    const ffmpeg = spawn("ffmpeg", [
      '-hide_banner',
      '-loglevel', 'error',
      '-i', 'pipe:0',
      '-ac', '1',
      '-ar', '16000',
      '-f', 'f32le',
      'pipe:1',
    ]);

    const out: Buffer[] = [];
    let err = "";

    ffmpeg.stdout.on("data", (c: Buffer) => out.push(c));
    ffmpeg.stderr.on("data", (c: Buffer) => (err += c));

    ffmpeg.on("error", reject); // e.g. ffmpeg not installed
    ffmpeg.stdin.on("error", () => {}); // EPIPE if ffmpeg quits early; "close" reports it

    ffmpeg.on("close", (code) => {
      if (code !== 0) return reject(new Error(`ffmpeg failed: ${err.trim()}`));

      const pcm = Buffer.concat(out);
      const samples = new Float32Array(pcm.length / 4);
      for (let i = 0; i < samples.length; i++) {
        samples[i] = pcm.readFloatLE(i * 4);
      }

      resolve(samples);
    });

    ffmpeg.stdin.end(buffer);
  });
}
