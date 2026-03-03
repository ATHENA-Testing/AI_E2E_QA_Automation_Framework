/**
 * GitLab Integration Client
 * Provides integration with GitLab for repository management and MR operations
 */

import axios, { AxiosInstance } from "axios";

export interface GitLabConfig {
  baseUrl: string;
  token: string;
  timeout?: number;
}

export interface GitLabProject {
  id: number;
  name: string;
  name_with_namespace: string;
  description: string;
  web_url: string;
  ssh_url_to_repo: string;
  http_url_to_repo: string;
  default_branch: string;
}

export interface GitLabMergeRequest {
  id: number;
  iid: number;
  title: string;
  description: string;
  state: string;
  created_at: string;
  updated_at: string;
  author: { name: string; username: string };
  source_branch: string;
  target_branch: string;
  web_url: string;
}

export interface GitLabCommit {
  id: string;
  message: string;
  author_name: string;
  author_email: string;
  created_at: string;
  web_url: string;
}

export interface GitLabBranch {
  name: string;
  commit: { id: string; message: string };
  protected: boolean;
}

export class GitLabClient {
  private client: AxiosInstance;
  private baseUrl: string;

  constructor(config: GitLabConfig) {
    if (!config.token) {
      throw new Error("GitLab token is required");
    }

    this.baseUrl = config.baseUrl;
    this.client = axios.create({
      baseURL: `${config.baseUrl}/api/v4`,
      headers: {
        "PRIVATE-TOKEN": config.token,
      },
      timeout: config.timeout || 30000,
    });
  }

  /**
   * Get user's projects
   */
  async getProjects(): Promise<GitLabProject[]> {
    try {
      const response = await this.client.get<GitLabProject[]>("/projects");
      return response.data;
    } catch (error) {
      throw new Error(`Failed to get projects: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  /**
   * Get a specific project
   */
  async getProject(projectId: number | string): Promise<GitLabProject> {
    try {
      const response = await this.client.get<GitLabProject>(`/projects/${projectId}`);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to get project: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  /**
   * Get merge requests
   */
  async getMergeRequests(
    projectId: number | string,
    state: string = "opened"
  ): Promise<GitLabMergeRequest[]> {
    try {
      const response = await this.client.get<GitLabMergeRequest[]>(
        `/projects/${projectId}/merge_requests`,
        { params: { state } }
      );
      return response.data;
    } catch (error) {
      throw new Error(`Failed to get merge requests: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  /**
   * Get a specific merge request
   */
  async getMergeRequest(projectId: number | string, mrIid: number): Promise<GitLabMergeRequest> {
    try {
      const response = await this.client.get<GitLabMergeRequest>(
        `/projects/${projectId}/merge_requests/${mrIid}`
      );
      return response.data;
    } catch (error) {
      throw new Error(`Failed to get merge request: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  /**
   * Create a merge request
   */
  async createMergeRequest(
    projectId: number | string,
    title: string,
    sourceBranch: string,
    targetBranch: string,
    description?: string
  ): Promise<GitLabMergeRequest> {
    try {
      const response = await this.client.post<GitLabMergeRequest>(
        `/projects/${projectId}/merge_requests`,
        {
          title,
          source_branch: sourceBranch,
          target_branch: targetBranch,
          description,
        }
      );
      return response.data;
    } catch (error) {
      throw new Error(`Failed to create merge request: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  /**
   * Get commits
   */
  async getCommits(projectId: number | string, branch?: string): Promise<GitLabCommit[]> {
    try {
      const response = await this.client.get<GitLabCommit[]>(
        `/projects/${projectId}/repository/commits`,
        { params: { ref_name: branch } }
      );
      return response.data;
    } catch (error) {
      throw new Error(`Failed to get commits: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  /**
   * Get branches
   */
  async getBranches(projectId: number | string): Promise<GitLabBranch[]> {
    try {
      const response = await this.client.get<GitLabBranch[]>(
        `/projects/${projectId}/repository/branches`
      );
      return response.data;
    } catch (error) {
      throw new Error(`Failed to get branches: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  /**
   * Add a comment to a merge request
   */
  async addMergeRequestComment(
    projectId: number | string,
    mrIid: number,
    comment: string
  ): Promise<void> {
    try {
      await this.client.post(`/projects/${projectId}/merge_requests/${mrIid}/notes`, {
        body: comment,
      });
    } catch (error) {
      throw new Error(`Failed to add comment: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  /**
   * Create a webhook
   */
  async createWebhook(
    projectId: number | string,
    url: string,
    events: string[] = ["push_events", "merge_requests_events"]
  ): Promise<{ id: number }> {
    try {
      const response = await this.client.post<{ id: number }>(
        `/projects/${projectId}/hooks`,
        {
          url,
          push_events: events.includes("push_events"),
          merge_requests_events: events.includes("merge_requests_events"),
          wiki_page_events: events.includes("wiki_page_events"),
          deployment_events: events.includes("deployment_events"),
          job_events: events.includes("job_events"),
          pipeline_events: events.includes("pipeline_events"),
          issues_events: events.includes("issues_events"),
        }
      );
      return response.data;
    } catch (error) {
      throw new Error(`Failed to create webhook: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  /**
   * Check if GitLab is accessible
   */
  async healthCheck(): Promise<boolean> {
    try {
      await this.getProjects();
      return true;
    } catch {
      return false;
    }
  }
}

export default GitLabClient;
