/**
 * Centralized Privy service
 * Handles all Privy SDK interactions and configurations
 */

/**
 * Get Privy app configuration from environment variables
 */
export const getPrivyConfig = () => {
  const appId = process.env.EXPO_PUBLIC_PRIVY_APP_ID;
  const clientId = process.env.EXPO_PUBLIC_PRIVY_CLIENT_ID;

  if (!appId) {
    throw new Error(
      "EXPO_PUBLIC_PRIVY_APP_ID is not set in environment variables"
    );
  }

  return {
    appId,
    clientId: clientId || undefined,
  };
};

/**
 * Privy service instance
 * Can be extended with additional methods for API calls, analytics, etc.
 */
export const privyService = {
  /**
   * Get Privy configuration
   */
  getConfig: getPrivyConfig,

  /**
   * Validate Privy configuration
   */
  validateConfig: () => {
    try {
      const config = getPrivyConfig();
      return {
        isValid: true,
        config,
      };
    } catch (error) {
      return {
        isValid: false,
        error: error instanceof Error ? error.message : "Unknown error",
      };
    }
  },
};
