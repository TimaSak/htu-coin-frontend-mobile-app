// src/services/auth/WalletLinkingService.ts

import { ENDPOINTS } from '../../../shared/endpoints';
import api from '../../../shared/auth/api-client';
import { TokenStorage } from '../../../shared/auth/token-storage';
import { MobileSecureStorage } from '../../utils/secure-storage';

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
    try {
      const response = await api.post(ENDPOINTS.AUTH.BIND_DEVICE, payload, {
        headers: {
          Authorization: `Bearer ${setupToken}`
        }
      });
      
      const responseData = response.data;
      
      // Assuming the response includes the tokens upon success
      if (responseData.data && responseData.data.accessToken) {
         await TokenStorage.saveAuthData(
           responseData.data.accessToken,
           responseData.data.refreshToken,
           { did: responseData.data.did, universityId: payload.universityId },
           MobileSecureStorage
         );
      }
      
      return responseData;
    } catch (error: any) {
      console.error('[WalletLinkingService] Bind device failed:', error?.response?.data || error.message);
      return {
        status: 'error',
        message: error?.response?.data?.message || 'Failed to bind hardware device.'
      };
    }
  }
};
