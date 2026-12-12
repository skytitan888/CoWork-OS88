/**
 * Local model voice backend (sherpa-onnx / whisper.cpp / Piper).
 *
 * This file defines the interface and a stub implementation that will be
 * replaced when the actual sherpa-onnx-node native module is integrated.
 *
 * The stub throws descriptive errors so the UI can show "model not downloaded yet".
 */

import type { VoiceBackend, VoiceCallOptions, TtsResult, SttResult } from "./voice-backend";
import { createLogger } from "../utils/logger";

const logger = createLogger("LocalModelVoice");

/**
 * Configuration for the local model backend.
 * Model files are downloaded on first use and stored in the user data directory.
 */
export interface LocalModelConfig {
  /** Directory where model files are stored (default: userData/models/voice). */
  modelDir?: string;
  /** ASR model identifier (e.g. "sherpa-onnx-zh-en-2019-12-13"). */
  asrModel?: string;
  /** TTS model identifier (e.g. "piper-zh_CN-huayan-medium"). */
  ttsModel?: string;
}

/**
 * Stub local model backend.
 *
 * When `sherpa-onnx-node` is not installed, this backend reports itself as
 * unavailable and all calls throw a descriptive error.
 *
 * Once the native module is integrated, replace the method bodies with
 * actual inference calls.
 */
export class LocalModelBackend implements VoiceBackend {
  readonly name = "local-model";
  readonly isLocal = true;
  readonly requiresApiKey = false;

  private config: LocalModelConfig;
  private available = false;

  constructor(config?: LocalModelConfig) {
    this.config = config ?? {};
    // TODO: When sherpa-onnx-node is installed, load the model here.
    // For now, the backend is not available.
    logger.info("LocalModelBackend initialized (stub — sherpa-onnx not yet integrated)");
  }

  isAvailable(): boolean {
    return this.available;
  }

  /**
   * Check if model files exist and load the runtime.
   * Called during `initialize()` before the first TTS/STT call.
   */
  async load(): Promise<void> {
    // TODO: Implement model loading with sherpa-onnx-node.
    // 1. Check if model files exist in modelDir
    // 2. Download if missing (with progress callback)
    // 3. Load ASR + TTS models into memory
    // 4. Set this.available = true
    logger.debug("LocalModelBackend.load() called — no-op in stub");
    throw new Error(
      "Local voice model is not installed. " +
        "sherpa-onnx integration is pending. " +
        "Use a cloud provider (OpenAI/ElevenLabs) or system voice instead.",
    );
  }

  async synthesize(text: string, _options?: VoiceCallOptions): Promise<TtsResult> {
    if (!this.available) {
      throw new Error("Local TTS model not loaded. Call load() first or use a cloud provider.");
    }
    // TODO: Use sherpa-onnx TTS (Piper/vITS) to synthesize text.
    throw new Error("Local TTS not yet implemented.");
  }

  async transcribe(audio: Buffer, _options?: VoiceCallOptions): Promise<SttResult> {
    if (!this.available) {
      throw new Error("Local ASR model not loaded. Call load() first or use a cloud provider.");
    }
    // TODO: Use sherpa-onnx ASR (Whisper/Paraformer) to transcribe audio.
    throw new Error("Local ASR not yet implemented.");
  }

  stop(): void {
    // No-op in stub.
  }

  dispose(): void {
    this.available = false;
    // TODO: Free native model memory.
  }
}
