/**
 * Ollama Models Configuration
 * Supported models and their configurations for different tasks
 */

export interface ModelConfig {
  name: string;
  displayName: string;
  description: string;
  parameters: number;
  contextWindow: number;
  recommendedFor: string[];
  temperature: number;
  topK: number;
  topP: number;
}

export const supportedModels: Record<string, ModelConfig> = {
  "mistral": {
    name: "mistral",
    displayName: "Mistral 7B",
    description: "Fast and efficient model for general-purpose tasks",
    parameters: 7,
    contextWindow: 8192,
    recommendedFor: ["test-generation", "code-review", "quick-analysis"],
    temperature: 0.7,
    topK: 40,
    topP: 0.9,
  },
  "neural-chat": {
    name: "neural-chat",
    displayName: "Neural Chat 7B",
    description: "Optimized for conversational tasks and detailed responses",
    parameters: 7,
    contextWindow: 4096,
    recommendedFor: ["chat", "explanation", "documentation"],
    temperature: 0.8,
    topK: 50,
    topP: 0.95,
  },
  "llama2": {
    name: "llama2",
    displayName: "Llama 2 7B",
    description: "Versatile model for various NLP tasks",
    parameters: 7,
    contextWindow: 4096,
    recommendedFor: ["test-generation", "analysis", "general-purpose"],
    temperature: 0.7,
    topK: 40,
    topP: 0.9,
  },
  "codellama": {
    name: "codellama",
    displayName: "Code Llama 7B",
    description: "Specialized for code generation and analysis",
    parameters: 7,
    contextWindow: 16384,
    recommendedFor: ["code-generation", "code-review", "script-generation"],
    temperature: 0.5,
    topK: 30,
    topP: 0.85,
  },
  "dolphin-mixtral": {
    name: "dolphin-mixtral",
    displayName: "Dolphin Mixtral",
    description: "High-performance model for complex tasks",
    parameters: 46,
    contextWindow: 32768,
    recommendedFor: ["complex-analysis", "detailed-generation", "advanced-tasks"],
    temperature: 0.7,
    topK: 40,
    topP: 0.9,
  },
  "openchat": {
    name: "openchat",
    displayName: "OpenChat 3.5",
    description: "Optimized for instruction-following and chat",
    parameters: 7,
    contextWindow: 8192,
    recommendedFor: ["chat", "instruction-following", "task-execution"],
    temperature: 0.8,
    topK: 50,
    topP: 0.95,
  },
};

export function getModelForTask(task: string): ModelConfig {
  const taskMap: Record<string, string> = {
    "test-generation": "codellama",
    "code-review": "codellama",
    "code-generation": "codellama",
    "script-generation": "codellama",
    "chat": "neural-chat",
    "explanation": "neural-chat",
    "analysis": "mistral",
    "quick-analysis": "mistral",
    "general-purpose": "mistral",
    "complex-analysis": "dolphin-mixtral",
    "detailed-generation": "dolphin-mixtral",
  };

  const modelName = taskMap[task] || "mistral";
  return supportedModels[modelName] || supportedModels["mistral"];
}

export function getAvailableModels(): ModelConfig[] {
  return Object.values(supportedModels);
}

export function isModelAvailable(modelName: string): boolean {
  return modelName in supportedModels;
}
