// src/services/auth/WalletLinkingService.ts

import { ENDPOINTS } from '../../../shared/endpoints';

export interface WalletBindingPayload {
  universityId: string;
  hardwareEnclavePublicKey: string;
  hardwareAttestation: string;
  signature: string;
}

export interface WalletBindingResponse {
  status: 'success' | 'error';
  message: string;
  data?: {
    accessToken: string;
    refreshToken: string;
    did: string;
  };
}

/**
 * Service to handle linking the mobile device's secure enclave (wallet) to the user's university identity.
 */
export const WalletLinkingService = {
  /**
   * Links the generated public DID and hardware attestation to the user's profile.
   * This is typically called after traditional university authentication during onboarding.
   * 
   * @param setupToken The short-lived token obtained from university login.
   * @param payload The cryptographic data from the device's secure enclave.
   */
  bindDevice: async (setupToken: string, payload: WalletBindingPayload): Promise<WalletBindingResponse> => {
    // TODO: replace with real API call
    // Method & Path: POST ${ENDPOINTS.AUTH.BIND_DEVICE}
    // Headers: Authorization: Bearer <setupToken>
    
    console.log(`[WalletLinkingService] Binding device for ${payload.universityId} with setupToken: ${setupToken.substring(0, 10)}... at ${ENDPOINTS.AUTH.BIND_DEVICE}`);
    
    return new Promise((resolve) => {
      setTimeout(() => {
        // Mocking the success response as documented in docs/htu Coin Endpoits Mapping.md
        resolve({
          status: 'success',
          message: 'Hardware key securely bound to identity.',
          data: {
            accessToken: 'eyJhbGciOiJIUzI1NiIsInR5c...',
            refreshToken: 'def456abc123...',
            did: `did:ethr:${payload.hardwareEnclavePublicKey.substring(0, 10)}...`
          }
        });
      }, 1500);
    });
  }
};
