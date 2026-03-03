/**
 * OpenAI LLM Client
 * Provides integration with OpenAI API for advanced LLM capabilities
 */

import axios, { AxiosInstance } from "axios";

export interface OpenAIConfig {
  apiKey: string;
  model?: string;
  baseUrl?: string;
  temperature?: number;
  maxTokens?: number;
  topP?: number;
  timeout?: number;
}

export interface OpenAIMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

export interface OpenAIChatRequest {
  model: string;
  messages: OpenAIMessage[];
  temperature?: number;
  max_tokens?: number;
  top_p?: number;
  frequency_penalty?: number;
  presence_penalty?: number;
}

export interface OpenAIChatResponse {
  id: string;
  object: string;
  created: number;
  model: string;
  choices: Array<{
    index: number;
    message: OpenAIMessage;
    finish_reason: string;
  }>;
  usage: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
  };
}

export class OpenAIClient {
  private client: AxiosInstance;
  private config: Required<OpenAIConfig>;

  constructor(config: OpenAIConfig) {
    if (!config.apiKey) {
      throw new Error("OpenAI API key is required");
    }

    this.config = {
      model: "gpt-4",
      baseUrl: "https://api.openai.com/v1",
      temperature: 0.7,
      maxTokens: 2048,
      topP: 1,
      timeout: 30000,
      ...config,
    };

    this.client = axios.create({
      baseURL: this.config.baseUrl,
      headers: {
        "Authorization": `Bearer ${this.config.apiKey}`,
        "Content-Type": "application/json",
      },
      timeout: this.config.timeout,
    });
  }

  /**
   * Chat completion using OpenAI
   */
  async chat(messages: OpenAIMessage[], options?: Partial<OpenAIChatRequest>): Promise<string> {
    try {
      const request: OpenAIChatRequest = {
        model: this.config.model,
        messages,
        temperature: this.config.temperature,
        max_tokens: this.config.maxTokens,
        top_p: this.config.topP,
        ...options,
      };

      const response = await this.client.post<OpenAIChatResponse>(
        "/chat/completions",
        request
      );

      const content = response.data.choices[0]?.message.content;
      if (!content) {
        throw new Error("No response content received from OpenAI");
      }

      return content;
    } catch (error) {
      throw new Error(`OpenAI chat failed: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  /**
   * Generate text completion
   */
  async complete(prompt: string, options?: Partial<OpenAIChatRequest>): Promise<string> {
    return this.chat([{ role: "user", content: prompt }], options);
  }

  /**
   * Generate with system context
   */
  async generateWithContext(
    systemPrompt: string,
    userPrompt: string,
    options?: Partial<OpenAIChatRequest>
  ): Promise<string> {
    return this.chat(
      [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      options
    );
  }

  /**
   * List available models
   */
  async listModels(): Promise<string[]> {
    try {
      const response = await this.client.get<{ data: Array<{ id: string }> }>(
        "/models"
      );
      return response.data.data.map((m) => m.id);
    } catch (error) {
      throw new Error(`Failed to list OpenAI models: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  /**
   * Check if API is accessible
   */
  async healthCheck(): Promise<boolean> {
    try {
      await this.listModels();
      return true;
    } catch {
      return false;
    }
  }
}

export default OpenAIClient;
