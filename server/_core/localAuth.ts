/**
 * Local Authentication Helper for Development
 * 
 * This module provides a simple local authentication mechanism for development
 * when VITE_LOCAL_AUTH_ENABLED=true. In production, this should be disabled
 * and proper OAuth should be used.
 */

import { User } from "../../drizzle/schema";

export interface LocalAuthCredentials {
  username: string;
  password: string;
}

// Default test credentials for local development
const DEFAULT_TEST_CREDENTIALS: LocalAuthCredentials = {
  username: process.env.VITE_LOCAL_TEST_USERNAME || "Sridhar",
  password: process.env.VITE_LOCAL_TEST_PASSWORD || "Admin",
};

/**
 * Check if local authentication is enabled
 */
export function isLocalAuthEnabled(): boolean {
  return process.env.VITE_LOCAL_AUTH_ENABLED === "true";
}

/**
 * Validate local credentials
 */
export function validateLocalCredentials(
  username: string,
  password: string
): boolean {
  if (!isLocalAuthEnabled()) {
    return false;
  }

  return (
    username === DEFAULT_TEST_CREDENTIALS.username &&
    password === DEFAULT_TEST_CREDENTIALS.password
  );
}

/**
 * Create a mock user object for local authentication
 */
export function createLocalAuthUser(): Omit<User, "id" | "createdAt" | "updatedAt" | "lastSignedIn"> {
  return {
    openId: "local-dev-user",
    name: "Test User",
    email: "test@local.dev",
    loginMethod: "local",
    role: "admin",
  };
}

/**
 * Get test credentials for display purposes
 */
export function getTestCredentials(): LocalAuthCredentials {
  return DEFAULT_TEST_CREDENTIALS;
}
