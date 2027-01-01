import { pipeline } from "@huggingface/transformers";
import { decodeAudio } from "./decode.js";

export async function songToText(buffer: Buffer): Promise<{text: string, timestamp: [number, number]}[]> {
  const decoded = await decodeAudio(buffer);
  const model = await pipeline(
    "automatic-speech-recognition",
    "Xenova/whisper-small.en",
    {
      progress_callback: (status) => {
        console.log((status))
      }
    }
  );

  const res = await model(decoded, {
    return_timestamps: "word",
    chunk_length_s: 30,
    stride_length_s: 5
  });

  return res.chunks ?? [];
}