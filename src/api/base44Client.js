import { createClient } from '@base44/sdk';
// import { getAccessToken } from '@base44/sdk/utils/auth-utils';

// Create a client with authentication required
export const base44 = createClient({
  appId: "694af0b241460b5d5736113e", 
  requiresAuth: true // Ensure authentication is required for all operations
});
