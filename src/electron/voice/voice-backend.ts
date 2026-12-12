/**
 * Voice backend strategy interface.
 *
 * Each backend provides TTS (synthesize) and STT (transcribe) capabilities.
 * VoiceService selects a backend based on settings + availability:
 * - CloudVoiceBackend: ElevenLabs / OpenAI / Azure (requires API key)
 * - SystemVoiceBackend: OS-level SAPI/AVSpeech (free, limited quality)
 * - LocalModelBackend: sherpa-onnx / whisper.cpp (offline, high quality)
 */

/** Options passed to TTS/STT calls. */
export interface VoiceCallOptions {
  /** BCP-47 language code, e.g. "en-US" or "zh-CN". */
  language?: string;
  /** Speech rate multiplier (0.5 = half speed, 1.0 = normal, 2.0 = double). */
  speechRate?: number;
  /** Vocabulary hint for STT (names, jargon). */
  vocabularyHint?: string;
  /** If true, the backend should use a quieter/more conservative voice. */
  quiet?: boolean;
}

/** Result of a TTS call. */
export interface TtsResult {
  /** Audio data (format varies by backend: mp3/wav/raw). */
  audio: ArrayBuffer | Buffer;
  /** MIME type of the audio. */
  mimeType: string;
  /** Whether the audio was generated locally (no network). */
  isLocal: boolean;
}

/** Result of an STT call. */
export interface SttResult {
  /** Transcribed text. */
  transcript: string;
  /** Whether the transcription was done locally (no network). */
  isLocal: boolean;
}

/**
 * A voice backend that can synthesize speech and/or transcribe audio.
 *
 * Implementations:
 * - `CloudVoiceBackend` — ElevenLabs TTS + OpenAI/Azure Whisper STT
 * - `SystemVoiceBackend` — OS native TTS/STT (Windows SAPI, macOS AVSpeech)
 * - `LocalModelBackend` — sherpa-onnx ASR + Piper/vITS TTS (offline)
 */
export interface VoiceBackend {
  /** Human-readable name, e.g. "ElevenLabs", "System", "sherpa-onnx". */
  readonly name: string;
  /** True when this backend works without internet. */
  readonly isLocal: boolean;
  /** True when this backend requires a paid API key. */
  readonly requiresApiKey: boolean;

  /**
   * Check if this backend is currently usable (key configured, model loaded, etc.).
   * Called before attempting TTS/STT.
   */
  isAvailable(): boolean;

  /**
   * Synthesize text to speech.
   * @throws if the backend is not available or synthesis fails.
   */
  synthesize(text: string, options?: VoiceCallOptions): Promise<TtsResult>;

  /**
   * Transcribe audio to text.
   * @throws if the backend is not available or transcription fails.
   */
  transcribe(audio: Buffer, options?: VoiceCallOptions): Promise<SttResult>;

  /**
   * Stop any in-progress synthesis.
   */
  stop(): void;

  /**
   * Release resources (called on dispose).
   */
  dispose(): void;
}
