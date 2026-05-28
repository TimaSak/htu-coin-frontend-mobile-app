// src/services/auth/GuardianRecoveryService.ts

import { ENDPOINTS } from '../../../shared/endpoints';
import api from '../../../shared/auth/api-client';

export interface InitiateRecoveryPayload {
  universityId: string;
  newDevicePublicKey: string;
  compromisedStudentId?: string;
  proposedNewPublicKey?: string;
}

export interface InitiateRecoveryResponse {
  status: string;
  data: {
    recoveryTrackingId: string;
    compromisedStudentId: string;
    challengeStatus: string;
    expirationWindowTimestamp: string;
  };
}

export interface RecoveryStatusResponse {
  status: string;
  data: {
    recoveryTrackingId: string;
    compromisedStudentId: string;
    proposedNewPublicKey: string;
    currentApprovalCount: number;
    requiredApprovalsCount: number;
    currentChallengeLifecycleState: string;
  };
}

export interface GuardianRegistrationResponse {
  status: string;
  data: {
    walletOwnerId: string;
    registeredGuardianId: string;
    totalActiveGuardians: number;
    requiredSignaturesQuorum: number;
  };
}

export interface ActiveDutyItemRow {
  recoveryTrackingId: string;
  compromisedStudentId: string;
  proposedNewPublicKey: string;
  timestampInitiated: string;
}

export interface GuardianDutyQueueResponse {
  status: string;
  data: {
    content: ActiveDutyItemRow[];
    page: number;
    totalPages: number;
    totalElements: number;
  };
}

/**
 * Service to handle the 3-of-4 Social Recovery (Guardian Protocol) flow.
 */
export const GuardianRecoveryService = {
  /**
   * Initiates a key rotation request when a device is lost.
   */
  initiateRecovery: async (payload: InitiateRecoveryPayload): Promise<InitiateRecoveryResponse> => {
    try {
      const response = await api.post(ENDPOINTS.RECOVERY.INITIATE, payload);
      return response.data;
    } catch (error: any) {
      console.error('[GuardianRecoveryService] Initiate recovery failed:', error?.response?.data || error.message);
      throw error;
    }
  },

  /**
   * Checks the status of an ongoing recovery request.
   */
  checkRecoveryStatus: async (recoveryId: string): Promise<RecoveryStatusResponse> => {
    try {
      const response = await api.get(ENDPOINTS.RECOVERY.STATUS(recoveryId));
      return response.data;
    } catch (error: any) {
      console.error('[GuardianRecoveryService] Check recovery status failed:', error?.response?.data || error.message);
      throw error;
    }
  },

  /**
   * Registers a new guardian for the student's identity.
   */
  addGuardian: async (guardianUniversityId: string, relationshipType: string): Promise<GuardianRegistrationResponse> => {
    try {
      const response = await api.post(ENDPOINTS.RECOVERY.GUARDIANS, {
        guardianUniversityId,
        relationshipType
      });
      return response.data;
    } catch (error: any) {
      console.error('[GuardianRecoveryService] Add guardian failed:', error?.response?.data || error.message);
      throw error;
    }
  },

  /**
   * Removes a guardian from the student's identity.
   */
  removeGuardian: async (guardianId: string): Promise<{ status: string }> => {
    try {
      const response = await api.delete(ENDPOINTS.RECOVERY.REMOVE_GUARDIAN(guardianId));
      return response.data;
    } catch (error: any) {
      console.error('[GuardianRecoveryService] Remove guardian failed:', error?.response?.data || error.message);
      throw error;
    }
  },

  /**
   * (Employee Role) Fetches pending recovery requests where the current user is a guardian.
   */
  fetchGuardianDuties: async (): Promise<GuardianDutyQueueResponse> => {
    try {
      const response = await api.get(ENDPOINTS.RECOVERY.EMPLOYEE_DUTIES);
      return response.data;
    } catch (error: any) {
      console.error('[GuardianRecoveryService] Fetch guardian duties failed:', error?.response?.data || error.message);
      throw error;
    }
  },

  /**
   * (Employee Role) Approves a recovery request for a peer/student.
   */
  approveRecovery: async (recoveryId: string, guardianDid: string): Promise<{ status: string }> => {
    try {
      const response = await api.post(ENDPOINTS.RECOVERY.APPROVE_RECOVERY(recoveryId), {
        guardianDid
      });
      return response.data;
    } catch (error: any) {
      console.error('[GuardianRecoveryService] Approve recovery failed:', error?.response?.data || error.message);
      throw error;
    }
  }
};
