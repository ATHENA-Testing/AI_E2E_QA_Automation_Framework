/**
 * JIRA Integration Client
 * Provides integration with JIRA for requirement and issue management
 */

import axios, { AxiosInstance } from "axios";

export interface JiraConfig {
  baseUrl: string;
  username: string;
  apiToken: string;
  timeout?: number;
}

export interface JiraIssue {
  key: string;
  id: string;
  fields: {
    summary: string;
    description: string;
    issuetype: { name: string };
    status: { name: string };
    priority: { name: string };
    assignee: { name: string } | null;
    created: string;
    updated: string;
    labels: string[];
    components: Array<{ name: string }>;
    [key: string]: unknown;
  };
}

export interface JiraProject {
  key: string;
  id: string;
  name: string;
  description: string;
}

export interface JiraSearchResult {
  issues: JiraIssue[];
  total: number;
  maxResults: number;
  startAt: number;
}

export class JiraClient {
  private client: AxiosInstance;
  private baseUrl: string;

  constructor(config: JiraConfig) {
    this.baseUrl = config.baseUrl;
    const auth = Buffer.from(`${config.username}:${config.apiToken}`).toString("base64");

    this.client = axios.create({
      baseURL: `${config.baseUrl}/rest/api/3`,
      headers: {
        "Authorization": `Basic ${auth}`,
        "Content-Type": "application/json",
      },
      timeout: config.timeout || 30000,
    });
  }

  /**
   * Get a specific issue by key
   */
  async getIssue(issueKey: string): Promise<JiraIssue> {
    try {
      const response = await this.client.get<JiraIssue>(`/issue/${issueKey}`);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to get JIRA issue ${issueKey}: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  /**
   * Search for issues using JQL
   */
  async searchIssues(jql: string, maxResults: number = 50): Promise<JiraSearchResult> {
    try {
      const response = await this.client.get<JiraSearchResult>("/search", {
        params: {
          jql,
          maxResults,
          expand: "changelog",
        },
      });
      return response.data;
    } catch (error) {
      throw new Error(`Failed to search JIRA issues: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  /**
   * Get all issues in a project
   */
  async getProjectIssues(projectKey: string, maxResults: number = 100): Promise<JiraIssue[]> {
    try {
      const result = await this.searchIssues(`project = ${projectKey}`, maxResults);
      return result.issues;
    } catch (error) {
      throw new Error(`Failed to get project issues: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  /**
   * Get all user stories in a project
   */
  async getUserStories(projectKey: string): Promise<JiraIssue[]> {
    try {
      const result = await this.searchIssues(
        `project = ${projectKey} AND type = Story`,
        100
      );
      return result.issues;
    } catch (error) {
      throw new Error(`Failed to get user stories: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  /**
   * Get all epics in a project
   */
  async getEpics(projectKey: string): Promise<JiraIssue[]> {
    try {
      const result = await this.searchIssues(
        `project = ${projectKey} AND type = Epic`,
        100
      );
      return result.issues;
    } catch (error) {
      throw new Error(`Failed to get epics: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  /**
   * Create a new issue
   */
  async createIssue(projectKey: string, issueType: string, summary: string, description: string): Promise<string> {
    try {
      const response = await this.client.post<{ id: string; key: string }>("/issue", {
        fields: {
          project: { key: projectKey },
          issuetype: { name: issueType },
          summary,
          description,
        },
      });
      return response.data.key;
    } catch (error) {
      throw new Error(`Failed to create JIRA issue: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  /**
   * Update an issue
   */
  async updateIssue(issueKey: string, fields: Record<string, unknown>): Promise<void> {
    try {
      await this.client.put(`/issue/${issueKey}`, { fields });
    } catch (error) {
      throw new Error(`Failed to update JIRA issue: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  /**
   * Add a comment to an issue
   */
  async addComment(issueKey: string, comment: string): Promise<void> {
    try {
      await this.client.post(`/issue/${issueKey}/comments`, {
        body: { content: [{ content: [{ text: comment, type: "text" }], type: "paragraph" }] },
      });
    } catch (error) {
      throw new Error(`Failed to add comment: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  /**
   * Get all projects
   */
  async getProjects(): Promise<JiraProject[]> {
    try {
      const response = await this.client.get<JiraProject[]>("/project");
      return response.data;
    } catch (error) {
      throw new Error(`Failed to get JIRA projects: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  /**
   * Check if JIRA is accessible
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

export default JiraClient;
