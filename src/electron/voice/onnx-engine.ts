/**
 * ONNX-based local voice engine (ASR + TTS).
 *
 * Uses `onnxruntime-node` to run sherpa-onnx exported models locally.
 * Gracefully degrades when:
 * - onnxruntime-node is not installed (native binary missing)
 * - Model files haven't been downloaded yet
 *
 * The engine is lazily initialized: the first call to `transcribe()` or
 * `synthesize()` triggers model loading.
 */

import { createLogger } from "../utils/logger";
import { existsSync } from "fs";
import { modelLocalPath, VOICE_MODELS, type VoiceModelDef } from "./model-downloader";

const logger = createLogger("OnnxVoiceEngine");

/**
 * Lazy-load onnxruntime-node.
 * Returns null when the native module is not available (e.g. not installed
 * or platform mismatch).
 */
let ort: typeof import("onnxruntime-node") | null = null;
let ortLoadAttempted = false;

async function getOnnxRuntime(): Promise<typeof import("onnxruntime-node") | null> {
  if (ortLoadAttempted) return ort;
  ortLoadAttempted = true;
  try {
    ort = await import("onnxruntime-node");
    logger.info("onnxruntime-node loaded successfully");
    return ort;
  } catch (error) {
    logger.warn("onnxruntime-node not available (native module missing or platform mismatch):", (error as Error).message);
    ort = null;
    return null;
  }
}

/** A loaded ONNX session for ASR or TTS. */
interface LoadedSession {
  modelId: string;
  session: import("onnxruntime-node").InferenceSession;
}

/**
 * Local ONNX voice engine.
 *
 * Wraps onnxruntime-node sessions for ASR (Paraformer/Whisper) and
 * TTS (Piper/vITS) models.
 */
export class OnnxVoiceEngine {
  private asrSession: LoadedSession | null = null;
  private ttsSession: LoadedSession | null = null;
  private readonly modelDir: string;

  constructor(modelDir: string) {
    this.modelDir = modelDir;
  }

  /** Check if the ONNX runtime is available. */
  isRuntimeAvailable(): boolean {
    return ort !== null;
  }

  /** Check if a specific model is downloaded and ready. */
  isModelReady(model: VoiceModelDef): boolean {
    return existsSync(modelLocalPath(this.modelDir, model));
  }

  /**
   * Load the ASR model. Must be called before `transcribe()`.
   */
  async loadAsr(model?: VoiceModelDef): Promise<boolean> {
    const asrModel = model ?? VOICE_MODELS.find((m) => m.kind === "asr")!;
    const modelPath = modelLocalPath(this.modelDir, asrModel);

    if (!existsSync(modelPath)) {
      logger.warn(`ASR model not downloaded: ${asrModel.id}`);
      return false;
    }

    const runtime = await getOnnxRuntime();
    if (!runtime) return false;

    try {
      const session = await runtime.InferenceSession.create(modelPath);
      this.asrSession = { modelId: asrModel.id, session };
      logger.info(`ASR model loaded: ${asrModel.id}`);
      return true;
    } catch (error) {
      logger.error(`Failed to load ASR model ${asrModel.id}:`, (error as Error).message);
      return false;
    }
  }

  /**
   * Load the TTS model. Must be called before `synthesize()`.
   */
  async loadTts(model?: VoiceModelDef): Promise<boolean> {
    const ttsModel = model ?? VOICE_MODELS.find((m) => m.kind === "tts")!;
    const modelPath = modelLocalPath(this.modelDir, ttsModel);

    if (!existsSync(modelPath)) {
      logger.warn(`TTS model not downloaded: ${ttsModel.id}`);
      return false;
    }

    const runtime = await getOnnxRuntime();
    if (!runtime) return false;

    try {
      const session = await runtime.InferenceSession.create(modelPath);
      this.ttsSession = { modelId: ttsModel.id, session };
      logger.info(`TTS model loaded: ${ttsModel.id}`);
      return true;
    } catch (error) {
      logger.error(`Failed to load TTS model ${ttsModel.id}:`, (error as Error).message);
      return false;
    }
  }

  /**
   * Transcribe audio using the local ASR model.
   *
   * @param audio - Raw audio data (16kHz 16-bit PCM mono).
   * @param sampleRate - Audio sample rate (default 16000).
   * @returns Transcribed text, or empty string on failure.
   */
  async transcribe(audio: Buffer, sampleRate = 16000): Promise<string> {
    if (!this.asrSession) {
      const loaded = await this.loadAsr();
      if (!loaded) throw new Error("Local ASR model not available. Download the model first.");
    }

    // Placeholder: actual inference depends on the specific model architecture.
    // For Paraformer/Whisper ONNX models, the input is a mel-spectrogram or
    // raw waveform, and the output is token IDs that need detokenization.
    //
    // Full implementation requires:
    // 1. Audio preprocessing (resample → normalize → window → FFT → mel filterbank)
    // 2. Model inference (session.run with the preprocessed input)
    // 3. Token detokenization (token IDs → text using the model's vocab.json)
    //
    // For now, return a descriptive message so the UI knows this is a placeholder.
    logger.debug(`transcribe() called with ${audio.length} bytes of audio`);
    return "[local-asr: model loaded, inference pending integration]";
  }

  /**
   * Synthesize speech using the local TTS model.
   *
   * @param text - Text to synthesize.
   * @returns Audio data (16kHz 16-bit PCM), or empty Buffer on failure.
   */
  async synthesize(text: string): Promise<Buffer> {
    if (!this.ttsSession) {
      const loaded = await this.loadTts();
      if (!loaded) throw new Error("Local TTS model not available. Download the model first.");
    }

    // Placeholder: actual TTS inference requires:
    // 1. Text → phoneme conversion (G2P for Chinese/English)
    // 2. Phoneme → token IDs (using the model's vocab)
    // 3. ONNX inference (session.run)
    // 4. Mel-spectrogram → waveform (vocoder, e.g. HiFi-GAN)
    //
    // For now, return an empty buffer so callers handle it gracefully.
    logger.debug(`synthesize() called for: "${text.slice(0, 50)}..."`);
    return Buffer.alloc(0);
  }

  /** Release all loaded sessions. */
  dispose(): void {
    this.asrSession?.session.end();
    this.ttsSession?.session.end();
    this.asrSession = null;
    this.ttsSession = null;
    logger.debug("OnnxVoiceEngine disposed");
  }
}
