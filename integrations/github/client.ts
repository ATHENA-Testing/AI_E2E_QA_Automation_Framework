/**
 * GitHub Integration Client
 * Provides integration with GitHub for repository management and PR operations
 */

import axios, { AxiosInstance } from "axios";

export interface GitHubConfig {
  token: string;
  baseUrl?: string;
  timeout?: number;
}

export interface GitHubRepository {
  id: number;
  name: string;
  full_name: string;
  description: string;
  url: string;
  html_url: string;
  private: boolean;
  default_branch: string;
}

export interface GitHubPullRequest {
  id: number;
  number: number;
  title: string;
  body: string;
  state: string;
  created_at: string;
  updated_at: string;
  user: { login: string };
  head: { ref: string; sha: string };
  base: { ref: string; sha: string };
  html_url: string;
}

export interface GitHubCommit {
  sha: string;
  message: string;
  author: { name: string; email: string };
  committer: { name: string; email: string };
  url: string;
}

export interface GitHubBranch {
  name: string;
  commit: { sha: string; url: string };
  protected: boolean;
}

export class GitHubClient {
  private client: AxiosInstance;

  constructor(config: GitHubConfig) {
    if (!config.token) {
      throw new Error("GitHub token is required");
    }

    this.client = axios.create({
      baseURL: config.baseUrl || "https://api.github.com",
      headers: {
        "Authorization": `token ${config.token}`,
        "Accept": "application/vnd.github.v3+json",
      },
      timeout: config.timeout || 30000,
    });
  }

  /**
   * Get user's repositories
   */
  async getRepositories(): Promise<GitHubRepository[]> {
    try {
      const response = await this.client.get<GitHubRepository[]>("/user/repos");
      return response.data;
    } catch (error) {
      throw new Error(`Failed to get repositories: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  /**
   * Get a specific repository
   */
  async getRepository(owner: string, repo: string): Promise<GitHubRepository> {
    try {
      const response = await this.client.get<GitHubRepository>(`/repos/${owner}/${repo}`);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to get repository: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  /**
   * Get pull requests
   */
  async getPullRequests(owner: string, repo: string, state: string = "open"): Promise<GitHubPullRequest[]> {
    try {
      const response = await this.client.get<GitHubPullRequest[]>(
        `/repos/${owner}/${repo}/pulls`,
        { params: { state } }
      );
      return response.data;
    } catch (error) {
      throw new Error(`Failed to get pull requests: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  /**
   * Get a specific pull request
   */
  async getPullRequest(owner: string, repo: string, prNumber: number): Promise<GitHubPullRequest> {
    try {
      const response = await this.client.get<GitHubPullRequest>(
        `/repos/${owner}/${repo}/pulls/${prNumber}`
      );
      return response.data;
    } catch (error) {
      throw new Error(`Failed to get pull request: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  /**
   * Create a pull request
   */
  async createPullRequest(
    owner: string,
    repo: string,
    title: string,
    head: string,
    base: string,
    body?: string
  ): Promise<GitHubPullRequest> {
    try {
      const response = await this.client.post<GitHubPullRequest>(
        `/repos/${owner}/${repo}/pulls`,
        { title, head, base, body }
      );
      return response.data;
    } catch (error) {
      throw new Error(`Failed to create pull request: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  /**
   * Get commits
   */
  async getCommits(owner: string, repo: string, branch?: string): Promise<GitHubCommit[]> {
    try {
      const response = await this.client.get<Array<{ commit: GitHubCommit; sha: string }>>(
        `/repos/${owner}/${repo}/commits`,
        { params: { sha: branch } }
      );
      return response.data.map((c) => ({ ...c.commit, sha: c.sha }));
    } catch (error) {
      throw new Error(`Failed to get commits: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  /**
   * Get branches
   */
  async getBranches(owner: string, repo: string): Promise<GitHubBranch[]> {
    try {
      const response = await this.client.get<GitHubBranch[]>(
        `/repos/${owner}/${repo}/branches`
      );
      return response.data;
    } catch (error) {
      throw new Error(`Failed to get branches: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  /**
   * Create a webhook
   */
  async createWebhook(
    owner: string,
    repo: string,
    url: string,
    events: string[] = ["push", "pull_request"]
  ): Promise<{ id: number }> {
    try {
      const response = await this.client.post<{ id: number }>(
        `/repos/${owner}/${repo}/hooks`,
        {
          name: "web",
          active: true,
          events,
          config: { url, content_type: "json" },
        }
      );
      return response.data;
    } catch (error) {
      throw new Error(`Failed to create webhook: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  /**
   * Check if GitHub is accessible
   */
  async healthCheck(): Promise<boolean> {
    try {
      await this.getRepositories();
      return true;
    } catch {
      return false;
    }
  }
}

export default GitHubClient;
