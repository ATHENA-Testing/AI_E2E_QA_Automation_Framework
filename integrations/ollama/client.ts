/**
 * Ollama LLM Client
 * Provides integration with Ollama for local LLM inference
 */

import axios, { AxiosInstance } from "axios";

export interface OllamaConfig {
  baseUrl: string;
  model: string;
  temperature?: number;
  topK?: number;
  topP?: number;
  numPredict?: number;
  timeout?: number;
}

export interface OllamaMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

export interface OllamaGenerateRequest {
  model: string;
  prompt: string;
  stream?: boolean;
  temperature?: number;
  top_k?: number;
  top_p?: number;
  num_predict?: number;
}

export interface OllamaGenerateResponse {
  model: string;
  created_at: string;
  response: string;
  done: boolean;
  context?: number[];
  total_duration?: number;
  load_duration?: number;
  prompt_eval_count?: number;
  prompt_eval_duration?: number;
  eval_count?: number;
  eval_duration?: number;
}

export interface OllamaChatRequest {
  model: string;
  messages: OllamaMessage[];
  stream?: boolean;
  temperature?: number;
  top_k?: number;
  top_p?: number;
}

export interface OllamaChatResponse {
  model: string;
  created_at: string;
  message: OllamaMessage;
  done: boolean;
  total_duration?: number;
  load_duration?: number;
  prompt_eval_count?: number;
  prompt_eval_duration?: number;
  eval_count?: number;
  eval_duration?: number;
}

export class OllamaClient {
  private client: AxiosInstance;
  private config: OllamaConfig;

  constructor(config: OllamaConfig) {
    this.config = {
      temperature: 0.7,
      topK: 40,
      topP: 0.9,
      numPredict: 128,
      timeout: 30000,
      ...config,
    };

    this.client = axios.create({
      baseURL: this.config.baseUrl,
      timeout: this.config.timeout,
    });
  }

  /**
   * Generate text completion using Ollama
   */
  async generate(prompt: string, options?: Partial<OllamaGenerateRequest>): Promise<string> {
    try {
      const request: OllamaGenerateRequest = {
        model: this.config.model,
        prompt,
        stream: false,
        temperature: this.config.temperature,
        top_k: this.config.topK,
        top_p: this.config.topP,
        num_predict: this.config.numPredict,
        ...options,
      };

      const response = await this.client.post<OllamaGenerateResponse>(
        "/api/generate",
        request
      );

      return response.data.response;
    } catch (error) {
      throw new Error(`Ollama generation failed: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  /**
   * Chat completion using Ollama
   */
  async chat(messages: OllamaMessage[], options?: Partial<OllamaChatRequest>): Promise<string> {
    try {
      const request: OllamaChatRequest = {
        model: this.config.model,
        messages,
        stream: false,
        temperature: this.config.temperature,
        top_k: this.config.topK,
        top_p: this.config.topP,
        ...options,
      };

      const response = await this.client.post<OllamaChatResponse>(
        "/api/chat",
        request
      );

      return response.data.message.content;
    } catch (error) {
      throw new Error(`Ollama chat failed: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  /**
   * List available models
   */
  async listModels(): Promise<string[]> {
    try {
      const response = await this.client.get<{ models: Array<{ name: string }> }>(
        "/api/tags"
      );
      return response.data.models.map((m) => m.name);
    } catch (error) {
      throw new Error(`Failed to list Ollama models: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  /**
   * Pull a model from Ollama registry
   */
  async pullModel(modelName: string): Promise<void> {
    try {
      await this.client.post("/api/pull", { name: modelName });
    } catch (error) {
      throw new Error(`Failed to pull Ollama model: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  /**
   * Check if Ollama is running and accessible
   */
  async healthCheck(): Promise<boolean> {
    try {
      await this.client.get("/api/tags");
      return true;
    } catch {
      return false;
    }
  }
}

export default OllamaClient;
